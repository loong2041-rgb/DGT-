// GitHub Private Repository Full Bidirectional Sync with Multi-User Isolation: users/{userId}/
// Stores users/{userId}/dgt-progress.json + users/{userId}/images/{imageId}.webp
window.DGT_SYNC = (function () {
  let status = 'unconfigured'; // 'unconfigured' | 'synced' | 'syncing' | 'pending' | 'error'
  let lastSyncAt = null;
  let lastMessage = '未配置云同步';
  let syncTimer = null;
  let isRunning = false;
  let statusListeners = [];

  function setStatus(nextStatus, msg) {
    status = nextStatus;
    lastMessage = msg || lastMessage;
    statusListeners.forEach((fn) => { try { fn({ status, lastMessage, lastSyncAt }); } catch (_) {} });
  }

  function onStatus(fn) {
    statusListeners.push(fn);
    fn({ status, lastMessage, lastSyncAt });
  }

  function getStatus() { return { status, lastMessage, lastSyncAt }; }

  function getUserPrefix(cfg) {
    const uid = window.DGT_STORE.sanitizeUserId((cfg && cfg.userId) || window.DGT_STORE.getActiveUserId());
    return `users/${uid}`;
  }

  function getProgressPath(cfg) {
    return `${getUserPrefix(cfg)}/dgt-progress.json`;
  }

  function getImageRemotePath(cfg, relImagePath) {
    const clean = String(relImagePath || '').replace(/^\/+/, '');
    const prefix = getUserPrefix(cfg);
    if (clean.startsWith(`${prefix}/`)) return clean;
    if (clean.startsWith('users/')) return clean;
    return `${prefix}/${clean}`;
  }

  function isConfigured(cfg) {
    const c = cfg || window.DGT_STORE.getSyncConfig();
    return Boolean(c.owner && c.repo && c.token);
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
  }

  function base64ToUtf8(b64) {
    const clean = (b64 || '').replace(/\s+/g, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  async function ghRequest(cfg, path, options = {}) {
    const cleanOwner = String(cfg.owner || '').trim()
      .replace(/^https?:\/\/github\.com\//i, '')
      .replace(/^github\.com\//i, '')
      .replace(/\/.*$/, '');
    const cleanRepo = String(cfg.repo || '').trim()
      .replace(/^https?:\/\/github\.com\/[^/]+\//i, '')
      .replace(/^github\.com\/[^/]+\//i, '')
      .replace(/^[^/]+\//, '')
      .replace(/\.git$/i, '')
      .replace(/\/+$/, '');
    const suffix = path ? `/${String(path).replace(/^\/+/, '')}` : '';
    const url = `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}${suffix}`;
    const headers = Object.assign({
      Authorization: `Bearer ${String(cfg.token || '').trim()}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }, options.headers || {});
    return fetch(url, Object.assign({}, options, { headers, cache: 'no-store' }));
  }

  async function getFile(cfg, filePath) {
    const res = await ghRequest(cfg, `contents/${filePath}?ref=${encodeURIComponent(cfg.branch || 'main')}`);
    if (res.status === 404) return null;
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(`GitHub 读取失败 (${res.status}): ${err.message || filePath}`);
    }
    return res.json();
  }

  async function putFile(cfg, filePath, base64Content, message, sha) {
    const body = { message, content: base64Content, branch: cfg.branch || 'main' };
    if (sha) body.sha = sha;
    const res = await ghRequest(cfg, `contents/${filePath}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const e = new Error(`GitHub 写入失败 (${res.status}): ${err.message || filePath}`);
      e.status = res.status;
      throw e;
    }
    return res.json();
  }

  async function testConnection(customCfg) {
    const cfg = customCfg || window.DGT_STORE.getSyncConfig();
    if (!isConfigured(cfg)) throw new Error('请先填写 GitHub 用户名、私有仓库名和 Token');
    const res = await ghRequest(cfg, '');
    if (!res.ok) {
      if (res.status === 401) throw new Error('Token 无效或已过期，请检查 Fine-Grained PAT');
      if (res.status === 404) throw new Error('找不到该仓库，或 Token 未授权访问此私有仓库');
      throw new Error(`连接失败 (HTTP ${res.status})`);
    }
    const repo = await res.json();
    return {
      fullName: repo.full_name,
      isPrivate: repo.private,
      defaultBranch: repo.default_branch,
      userDir: getUserPrefix(cfg)
    };
  }

  async function syncNow(opts = {}) {
    const cfg = window.DGT_STORE.getSyncConfig();
    const uid = window.DGT_STORE.getActiveUserId();
    cfg.userId = uid;

    if (!isConfigured(cfg)) {
      setStatus('unconfigured', `[${uid}] 未配置云同步`);
      return { ok: false, reason: 'unconfigured' };
    }
    if (!navigator.onLine) {
      setStatus('pending', `[${uid}] 离线 · 联网自动同步`);
      return { ok: false, reason: 'offline' };
    }
    if (isRunning) return { ok: false, reason: 'busy' };

    isRunning = true;
    const progressPath = getProgressPath(cfg);
    setStatus('syncing', `[${uid}] 同步中...`);

    try {
      let remoteSha = null;
      let remoteState = null;

      // 1. Pull users/{userId}/dgt-progress.json
      const remoteFile = await getFile(cfg, progressPath);
      if (remoteFile && remoteFile.content) {
        remoteSha = remoteFile.sha;
        try {
          remoteState = JSON.parse(base64ToUtf8(remoteFile.content));
        } catch (_) {
          remoteState = null;
        }
      }

      // 2. Conflict-free merge remote -> local
      if (remoteState) {
        window.DGT_STORE.mergeRemoteState(remoteState);
      }

      const mergedState = window.DGT_STORE.getState();

      // 3. Bidirectional sync WebP images inside users/{userId}/images/
      let uploadedImgs = 0;
      let downloadedImgs = 0;
      const customWithImgs = (mergedState.customQuestions || []).filter((q) => q.imageId && q.imagePath);

      for (const q of customWithImgs) {
        const remoteImgPath = getImageRemotePath(cfg, q.imagePath);
        const localImg = await window.DGT_STORE.getImage(q.imageId);
        if (localImg && localImg.dataUrl) {
          const remoteImg = await getFile(cfg, remoteImgPath).catch(() => null);
          if (!remoteImg) {
            const b64 = localImg.dataUrl.split(',')[1] || '';
            if (b64) {
              await putFile(cfg, remoteImgPath, b64, `[${uid}] Upload screenshot ${q.id}`);
              uploadedImgs++;
            }
          }
        } else {
          const remoteImg = await getFile(cfg, remoteImgPath).catch(() => null);
          if (remoteImg && remoteImg.content) {
            const cleanB64 = remoteImg.content.replace(/\s+/g, '');
            const ext = remoteImgPath.endsWith('.jpg') ? 'jpg' : 'webp';
            const mime = ext === 'jpg' ? 'image/jpeg' : 'image/webp';
            await window.DGT_STORE.saveImage(q.imageId, {
              dataUrl: `data:${mime};base64,${cleanB64}`,
              mime,
              ext
            });
            downloadedImgs++;
          }
        }
      }

      // 4. Push merged users/{userId}/dgt-progress.json
      const b64Progress = utf8ToBase64(JSON.stringify(mergedState, null, 2));
      const commitMsg = `[${uid}] Sync DGT progress (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;

      try {
        await putFile(cfg, progressPath, b64Progress, commitMsg, remoteSha);
      } catch (err) {
        if (err.status === 409) {
          const latest = await getFile(cfg, progressPath);
          if (latest && latest.content) {
            window.DGT_STORE.mergeRemoteState(JSON.parse(base64ToUtf8(latest.content)));
            const retryB64 = utf8ToBase64(JSON.stringify(window.DGT_STORE.getState(), null, 2));
            await putFile(cfg, progressPath, retryB64, commitMsg, latest.sha);
          }
        } else {
          throw err;
        }
      }

      lastSyncAt = Date.now();
      const timeStr = new Date(lastSyncAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
      const extra = (uploadedImgs || downloadedImgs) ? ` 图↑${uploadedImgs}↓${downloadedImgs}` : '';
      setStatus('synced', `[${uid}] 已同步 ${timeStr}${extra}`);
      isRunning = false;

      if (opts.onComplete) opts.onComplete({ uploadedImgs, downloadedImgs, progressPath });
      return { ok: true, uploadedImgs, downloadedImgs, progressPath };
    } catch (err) {
      isRunning = false;
      setStatus('error', `[${uid}] 同步失败`);
      console.error('GitHub Sync Error:', err);
      return { ok: false, error: err.message };
    }
  }

  function scheduleAutoSync() {
    const cfg = window.DGT_STORE.getSyncConfig();
    const uid = window.DGT_STORE.getActiveUserId();
    if (!isConfigured(cfg) || !cfg.autoSync) return;
    if (!navigator.onLine) {
      setStatus('pending', `[${uid}] 离线待同步`);
      return;
    }
    setStatus('pending', `[${uid}] 待同步...`);
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => syncNow(), 2500);
  }

  function refreshStatus() {
    const cfg = window.DGT_STORE.getSyncConfig();
    const uid = window.DGT_STORE.getActiveUserId();
    if (!isConfigured(cfg)) {
      setStatus('unconfigured', `[${uid}] 未配置云同步`);
    } else if (!navigator.onLine) {
      setStatus('pending', `[${uid}] 离线模式`);
    } else {
      setStatus('pending', `[${uid}] 准备同步...`);
    }
  }

  function init() {
    refreshStatus();

    window.DGT_STORE.onChange(() => scheduleAutoSync());

    window.addEventListener('online', () => {
      if (isConfigured() && window.DGT_STORE.getSyncConfig().autoSync) syncNow();
    });
    window.addEventListener('offline', () => {
      if (isConfigured()) setStatus('pending', `[${window.DGT_STORE.getActiveUserId()}] 离线保存`);
    });

    const cfg = window.DGT_STORE.getSyncConfig();
    if (isConfigured(cfg) && cfg.autoSync && navigator.onLine) {
      setTimeout(() => syncNow(), 1200);
    }
  }

  return { init, refreshStatus, syncNow, testConnection, isConfigured, onStatus, getStatus, getUserPrefix, getProgressPath, scheduleAutoSync };
})();
