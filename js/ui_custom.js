// Multi-User Isolated GitHub Private Sync (users/{userId}/) + Custom WebP Uploader + JSON Backup + Beginner Tutorial
window.DGT_UI_CUSTOM = (function () {
  let activeTab = 'sync'; // 'sync' | 'add' | 'backup' | 'guide'
  let pendingCompressed = null;

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderSyncTab(body) {
    const store = window.DGT_STORE;
    const cfg = store.getSyncConfig();
    const activeUid = store.getActiveUserId();
    const profiles = store.listProfiles();
    const st = window.DGT_SYNC.getStatus();
    const customCount = store.getState().customQuestions.length;

    body.innerHTML = `
      <!-- Multi-User Profile Isolation Bar -->
      <div class="card mb-16">
        <div class="card-header">
          <div>
            <h3 class="card-title">👤 多用户档案切换与分目录隔离（<code>users/${escapeHtml(activeUid)}/</code>）</h3>
            <p class="card-sub">不同备考人使用各自独立的本地存储与 GitHub 私有仓库子目录，互不串号、互不覆盖（非常适合家人/朋友共用同一套部署或同一台 iPad）</p>
          </div>
          <span class="badge badge-primary" style="font-size:13px">当前用户：${escapeHtml(activeUid)}</span>
        </div>

        <div class="flex-between">
          <div class="sim-pills" style="margin:0">
            ${profiles.map((uid) => `
              <button class="sim-pill ${uid === activeUid ? 'active' : ''}" data-switchuid="${escapeHtml(uid)}">👤 ${escapeHtml(uid)}</button>
            `).join('')}
          </div>
          <div class="flex-row">
            <input class="input" id="newProfileInput" style="width:190px" placeholder="新建档案ID(字母数字如 alice)" />
            <button class="btn btn-soft btn-sm" id="addProfileBtn">➕ 创建 / 切换档案</button>
          </div>
        </div>
        <div class="step-box mt-12" style="margin-bottom:0;font-size:12.5px">
          📂 当前云端隔离路径：<code>users/${escapeHtml(activeUid)}/dgt-progress.json</code> 与 <code>users/${escapeHtml(activeUid)}/images/*.webp</code>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">☁️ GitHub 私有仓库三端自动同步</h3>
          <p class="card-sub mb-12">在 iPhone、iPad、电脑填入相同的仓库、Token 和相同的<strong>用户档案 ID</strong>，该用户的进度与 WebP 错题截图将自动双向合并！</p>

          <div class="form-group">
            <label class="form-label">GitHub 用户名 (Owner)</label>
            <input class="input" id="syncOwner" placeholder="例如：yourname" value="${escapeHtml(cfg.owner)}" />
          </div>
          <div class="form-group">
            <label class="form-label">私有数据仓库名 (Private Repo)</label>
            <input class="input" id="syncRepo" placeholder="例如：dgt-my-sync-data" value="${escapeHtml(cfg.repo)}" />
          </div>
          <div class="grid-2" style="gap:10px">
            <div class="form-group">
              <label class="form-label">当前用户目录 ID (userId)</label>
              <input class="input" id="syncUserId" placeholder="例如：default / longlong" value="${escapeHtml(activeUid)}" />
            </div>
            <div class="form-group">
              <label class="form-label">分支名 (默认 main)</label>
              <input class="input" id="syncBranch" placeholder="main" value="${escapeHtml(cfg.branch || 'main')}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Fine-Grained Personal Access Token (PAT)</label>
            <input class="input" type="password" id="syncToken" placeholder="github_pat_..." value="${escapeHtml(cfg.token)}" />
            <small class="muted">🔒 安全保障：Token 仅保存在当前设备浏览器本地，绝不写入备份文件，也绝不会上传到公开代码库。</small>
          </div>
          <label class="toggle-inline mb-12">
            <input type="checkbox" id="syncAutoToggle" ${cfg.autoSync !== false ? 'checked' : ''} />
            <span>开启自动同步（启动拉取 + 做题/录题后自动推送 + 断网恢复自动补传）</span>
          </label>

          <div class="flex-row mt-12">
            <button class="btn btn-primary" id="saveSyncCfgBtn">💾 保存配置并测试</button>
            <button class="btn btn-soft" id="manualSyncNowBtn">🔄 立即双向同步（含图）</button>
          </div>
          <div id="syncFeedbackBox" class="mt-12"></div>
        </div>

        <div class="card">
          <h3 class="card-title">📡 当前档案同步状态</h3>
          <div class="step-box mt-12">
            <div class="flex-between">
              <strong>实时连接状态</strong>
              <span class="badge ${st.status === 'synced' ? 'badge-success' : st.status === 'error' ? 'badge-danger' : 'badge-primary'}">${escapeHtml(st.lastMessage)}</span>
            </div>
            <p class="muted mt-12" style="font-size:13px;margin-bottom:0">
              档案 <strong>[${escapeHtml(activeUid)}]</strong> 已保存：模拟考 <strong>${store.getState().mockHistory.length}</strong> 次 ·
              题库记录 <strong>${Object.keys(store.getState().progress).length}</strong> 题 ·
              自定义录题 <strong>${customCount}</strong> 题
            </p>
          </div>

          <div class="step-box">
            <strong>⚡ 多用户分目录隔离结构示例</strong>
            <pre style="margin:8px 0 0;font-size:12px;color:var(--text-muted);overflow-x:auto">dgt-my-data/ (私有仓库)
├── users/
│   ├── longlong/
│   │   ├── dgt-progress.json
│   │   └── images/img_xxx.webp
│   └── partner/
│       ├── dgt-progress.json
│       └── images/img_yyy.webp</pre>
          </div>

          <button class="btn btn-soft" id="jumpToGuideBtn" style="width:100%">🎓 第一次配置？点我看 3 分钟零基础保姆级步骤 →</button>
        </div>
      </div>
    `;

    // Profile switch & creation
    const doSwitch = (rawUid) => {
      const uid = store.switchProfile(rawUid);
      window.DGT_APP.onProfileSwitched(uid);
      renderSyncTab(body);
    };
    body.querySelectorAll('[data-switchuid]').forEach((b) => b.addEventListener('click', () => doSwitch(b.dataset.switchuid)));
    body.querySelector('#addProfileBtn').addEventListener('click', () => {
      const val = body.querySelector('#newProfileInput').value.trim();
      if (!val) { window.DGT_APP.toast('请输入新用户档案 ID（英文字母或数字，如 alice）'); return; }
      doSwitch(val);
    });

    body.querySelector('#jumpToGuideBtn').addEventListener('click', () => { activeTab = 'guide'; render(body.parentElement); });

    const readForm = () => {
      const uid = store.sanitizeUserId(body.querySelector('#syncUserId').value);
      if (uid !== store.getActiveUserId()) {
        store.switchProfile(uid);
      }
      return {
        owner: body.querySelector('#syncOwner').value.trim(),
        repo: body.querySelector('#syncRepo').value.trim(),
        branch: body.querySelector('#syncBranch').value.trim() || 'main',
        token: body.querySelector('#syncToken').value.trim(),
        userId: uid,
        autoSync: body.querySelector('#syncAutoToggle').checked
      };
    };

    body.querySelector('#saveSyncCfgBtn').addEventListener('click', async () => {
      const nextCfg = readForm();
      store.saveSyncConfig(nextCfg);
      const fb = body.querySelector('#syncFeedbackBox');
      fb.innerHTML = `<div class="step-box">⏳ 正在测试连接 GitHub 仓库...</div>`;
      try {
        const info = await window.DGT_SYNC.testConnection(nextCfg);
        fb.innerHTML = `<div class="explanation-box is-correct">✅ 连接成功！仓库：<strong>${escapeHtml(info.fullName)}</strong>（${info.isPrivate ? '🔒 私有仓库' : '⚠ 公开仓库，建议改为 Private'}）<br/>📂 同步隔离目录：<code>${escapeHtml(info.userDir)}/</code></div>`;
        if (info.defaultBranch && info.defaultBranch !== nextCfg.branch) {
          nextCfg.branch = info.defaultBranch;
          store.saveSyncConfig(nextCfg);
        }
        window.DGT_APP.toast(`正在同步 [${nextCfg.userId}] 档案...`);
        const res = await window.DGT_SYNC.syncNow();
        if (res.ok) {
          window.DGT_APP.refreshNavBadges();
          window.DGT_APP.toast(`🎉 档案 [${nextCfg.userId}] 三端同步成功！`);
        }
      } catch (err) {
        fb.innerHTML = `<div class="explanation-box is-wrong">❌ ${escapeHtml(err.message)}</div>`;
      }
    });

    body.querySelector('#manualSyncNowBtn').addEventListener('click', async () => {
      const nextCfg = readForm();
      store.saveSyncConfig(nextCfg);
      const fb = body.querySelector('#syncFeedbackBox');
      fb.innerHTML = `<div class="step-box">🔄 正在同步 <code>users/${escapeHtml(nextCfg.userId)}/</code>（含 WebP 图片）...</div>`;
      const res = await window.DGT_SYNC.syncNow();
      if (res.ok) {
        fb.innerHTML = `<div class="explanation-box is-correct">✅ 双向同步完成！路径：<code>${escapeHtml(res.progressPath)}</code> · 上传新图 ${res.uploadedImgs} 张，拉取远端图 ${res.downloadedImgs} 张。</div>`;
        window.DGT_APP.refreshNavBadges();
      } else {
        fb.innerHTML = `<div class="explanation-box is-wrong">❌ 同步未完成：${escapeHtml(res.error || res.reason)}</div>`;
      }
    });
  }

  function renderAddTab(body) {
    const cats = window.DGT_STORE.ERROR_CATEGORIES;
    const chapters = window.DGT_DATA.CHAPTERS;
    const customList = window.DGT_STORE.getState().customQuestions || [];

    body.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">📸 录入外部错题（自动压缩 WebP）</h3>
          <p class="card-sub mb-12">当前录入到用户档案 <strong>[${escapeHtml(window.DGT_STORE.getActiveUserId())}]</strong>。支持相册上传或电脑 <code>Ctrl+V</code> 粘贴截图，自动压缩为 WebP 并同步到 <code>users/${escapeHtml(window.DGT_STORE.getActiveUserId())}/images/</code>。</p>

          <div class="form-group">
            <label class="form-label">原题截图（可选，支持相册上传或电脑 Ctrl+V 粘贴）</label>
            <input class="input" type="file" id="custImgInput" accept="image/*" />
            <div id="custImgPreview" class="mt-12"></div>
          </div>

          <div class="grid-2" style="gap:10px">
            <div class="form-group">
              <label class="form-label">所属章节</label>
              <select class="select" id="custCh">
                ${chapters.map((c) => `<option value="${c.id}">Ch.${c.id} · ${c.zh}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">错因分类</label>
              <select class="select" id="custCat">
                ${Object.entries(cats).map(([k, m]) => `<option value="${k}">${m.icon} ${m.label}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">题目原文（英文或西语，必填）</label>
            <textarea class="textarea" id="custQEn" placeholder="例如：What is the maximum speed permitted on this road?"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">题目中文翻译（选填）</label>
            <input class="input" id="custQZh" placeholder="例如：这条路的最高限速是多少？" />
          </div>

          <div class="grid-3" style="gap:8px">
            <div class="form-group"><label class="form-label">选项 A</label><input class="input" id="custOptA" placeholder="Option A" /></div>
            <div class="form-group"><label class="form-label">选项 B</label><input class="input" id="custOptB" placeholder="Option B" /></div>
            <div class="form-group"><label class="form-label">选项 C</label><input class="input" id="custOptC" placeholder="Option C" /></div>
          </div>

          <div class="form-group">
            <label class="form-label">正确答案</label>
            <select class="select" id="custAns">
              <option value="0">A</option>
              <option value="1">B</option>
              <option value="2">C</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">中文解析 &amp; 记忆口诀</label>
            <textarea class="textarea" id="custExp" placeholder="写清楚为什么选这个、当时哪里掉坑了..."></textarea>
          </div>

          <button class="btn btn-primary" id="saveCustomQBtn" style="width:100%">✅ 保存错题（自动加入错题本并同步）</button>
        </div>

        <div class="card">
          <h3 class="card-title">🗂️ 当前用户已录入题目（${customList.length} 题）</h3>
          <p class="card-sub mb-12">所有自定义题目都会自动进入「章节刷题」「模拟考」与「SM-2 错题本」</p>
          ${customList.length === 0 ? '<p class="muted">还没有录入自定义题目，试试从左侧添加一道吧！</p>' : `
            <div style="display:flex;flex-direction:column;gap:10px;max-height:620px;overflow-y:auto">
              ${[...customList].reverse().map((q) => `
                <div class="step-box" style="margin:0">
                  <div class="flex-between">
                    <span class="badge badge-purple">Ch.${q.chapter} · ${cats[q.errorCategory]?.label || '规则'} ${q.imageId ? '· 📷 含WebP图' : ''}</span>
                    <button class="btn btn-sm btn-danger del-cust-btn" data-delid="${q.id}">删除</button>
                  </div>
                  <div style="font-weight:700;font-size:13.5px;margin-top:6px">${escapeHtml(q.q.en || q.q.es)}</div>
                  <div class="muted" style="font-size:12.5px;margin-top:3px">答案 ${['A', 'B', 'C'][q.answer]} · ${escapeHtml(q.explanation)}</div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    const handleImageFile = async (file) => {
      if (!file) return;
      const preview = body.querySelector('#custImgPreview');
      preview.innerHTML = `<span class="muted">⏳ 正在压缩为 WebP...</span>`;
      try {
        pendingCompressed = await window.DGT_IMG.compressFile(file);
        preview.innerHTML = `
          <div class="step-box" style="margin:0;text-align:center">
            <img src="${pendingCompressed.dataUrl}" class="quiz-custom-img" style="max-height:180px" alt="压缩预览" />
            <div class="badge badge-success mt-12">
              ✨ 已自动压缩为 ${pendingCompressed.ext.toUpperCase()}：${window.DGT_IMG.formatBytes(pendingCompressed.originalBytes)} → ${window.DGT_IMG.formatBytes(pendingCompressed.compressedBytes)}（省 ${pendingCompressed.savingsPct}%）
            </div>
          </div>
        `;
      } catch (e) {
        pendingCompressed = null;
        preview.innerHTML = `<span style="color:var(--danger)">图片处理失败：${escapeHtml(e.message)}</span>`;
      }
    };

    body.querySelector('#custImgInput').addEventListener('change', (e) => handleImageFile(e.target.files?.[0]));
    body.addEventListener('paste', (e) => {
      const items = e.clipboardData?.items || [];
      for (const it of items) {
        if (it.type.startsWith('image/')) { handleImageFile(it.getAsFile()); break; }
      }
    });

    body.querySelector('#saveCustomQBtn').addEventListener('click', async () => {
      const qEn = body.querySelector('#custQEn').value.trim();
      const optA = body.querySelector('#custOptA').value.trim();
      const optB = body.querySelector('#custOptB').value.trim();
      const optC = body.querySelector('#custOptC').value.trim();
      if (!qEn || !optA || !optB) { window.DGT_APP.toast('请至少填写题目原文和选项 A、B'); return; }
      const opts = [{ en: optA, es: optA, zh: '' }, { en: optB, es: optB, zh: '' }];
      if (optC) opts.push({ en: optC, es: optC, zh: '' });

      await window.DGT_STORE.addCustomQuestion({
        chapter: Number(body.querySelector('#custCh').value),
        errorCategory: body.querySelector('#custCat').value,
        q: { en: qEn, es: qEn, zh: body.querySelector('#custQZh').value.trim() },
        options: opts,
        answer: Math.min(Number(body.querySelector('#custAns').value), opts.length - 1),
        explanation: body.querySelector('#custExp').value.trim() || '自定义归档错题。',
        keyRule: ''
      }, pendingCompressed);

      pendingCompressed = null;
      window.DGT_APP.refreshNavBadges();
      window.DGT_APP.toast('🎉 错题与 WebP 截图已保存并加入同步队列！');
      renderAddTab(body);
    });

    body.querySelectorAll('.del-cust-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('确定删除这道自定义题目吗？（会同步删除）')) return;
        await window.DGT_STORE.removeCustomQuestion(btn.dataset.delid);
        window.DGT_APP.refreshNavBadges();
        renderAddTab(body);
      });
    });
  }

  function renderBackupTab(body) {
    const uid = window.DGT_STORE.getActiveUserId();
    body.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">💾 手动全量 JSON 备份（Google Drive 兜底）</h3>
          <p class="card-sub mb-12">导出当前用户档案 <strong>[${escapeHtml(uid)}]</strong> 含全部 WebP 截图与进度的单个 JSON 文件，直接存入 Google Drive 留底！</p>
          <div class="flex-row mb-16">
            <button class="btn btn-primary" id="exportBackupBtn">⬇️ 导出 [${escapeHtml(uid)}] 全量备份 (.json)</button>
            <label class="btn btn-soft" style="cursor:pointer">
              ⬆️ 从备份文件恢复到当前档案
              <input type="file" id="importBackupInput" accept="application/json,.json" style="display:none" />
            </label>
          </div>
          <div class="mnemonic-pill">🔒 提示：导出的 JSON 备份包含学习记录与 WebP 图片，但<strong>绝不包含你的 GitHub Token</strong>，可放心存 Google Drive！</div>
        </div>

        <div class="card">
          <h3 class="card-title">📦 批量导入外部 JSON 题库</h3>
          <p class="card-sub mb-12">软件已内置 <strong>1,527 道</strong>真题；如后续还想导入更多外部真题 JSON，可在此一键扩充。</p>
          <div class="flex-row mb-12">
            <button class="btn btn-sm" id="downloadTemplateBtn">📄 下载标准 JSON 模板</button>
            <label class="btn btn-primary btn-sm" style="cursor:pointer">
              📥 选择 JSON 题库导入
              <input type="file" id="bulkImportInput" accept="application/json,.json" style="display:none" />
            </label>
          </div>
          <pre style="background:var(--surface-2);padding:10px;border-radius:10px;font-size:11.5px;overflow-x:auto;border:1px solid var(--border)">[
  {
    "chapter": 5,
    "errorCategory": "number",
    "q": { "en": "Speed limit...", "es": "Velocidad...", "zh": "限速..." },
    "options": [
      { "en": "90 km/h", "es": "90 km/h", "zh": "90" },
      { "en": "100 km/h", "es": "100 km/h", "zh": "100" },
      { "en": "120 km/h", "es": "120 km/h", "zh": "120" }
    ],
    "answer": 2,
    "explanation": "解析文字..."
  }
]</pre>
        </div>
      </div>
    `;

    body.querySelector('#exportBackupBtn').addEventListener('click', async () => {
      const json = await window.DGT_STORE.exportFullBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dgt-master-${uid}-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      window.DGT_APP.toast(`已导出 [${uid}] 全量含图备份 JSON！`);
    });

    body.querySelector('#importBackupInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        await window.DGT_STORE.importFullBackupJson(await file.text());
        window.DGT_APP.refreshNavBadges();
        window.DGT_APP.toast('🎉 备份恢复成功（进度与图片均已合并）！');
      } catch (_) {
        window.DGT_APP.toast('恢复失败：JSON 格式无效');
      }
    });

    body.querySelector('#downloadTemplateBtn').addEventListener('click', () => {
      const sample = [{
        chapter: 5, errorCategory: 'rule',
        q: { en: 'Sample English question?', es: '¿Pregunta de ejemplo?', zh: '示例中文题干？' },
        options: [{ en: 'Option A', es: 'Opción A', zh: '选项 A' }, { en: 'Option B', es: 'Opción B', zh: '选项 B' }, { en: 'Option C', es: 'Opción C', zh: '选项 C' }],
        answer: 0, explanation: '中文解析', keyRule: '记忆口诀'
      }];
      const blob = new Blob([JSON.stringify(sample, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'dgt-question-template.json'; a.click();
      URL.revokeObjectURL(url);
    });

    body.querySelector('#bulkImportInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const arr = JSON.parse(await file.text());
        if (!Array.isArray(arr)) throw new Error('顶层必须是 JSON 数组');
        const added = window.DGT_STORE.bulkImportQuestions(arr);
        window.DGT_APP.refreshNavBadges();
        window.DGT_APP.toast(`🎉 成功批量导入 ${added} 道题目！`);
      } catch (err) {
        window.DGT_APP.toast(`导入失败：${err.message}`);
      }
    });
  }

  function renderGuideTab(body) {
    body.innerHTML = `
      <div class="card">
        <h2 class="card-title">🎓 零基础三端使用与多用户同步保姆级教程</h2>
        <p class="card-sub mb-16">等你体验完功能满意后，按下面 4 步点鼠标即可完成 GitHub Pages 免费上线与三端同步！</p>

        <div class="step-box">
          <div style="display:flex;align-items:center;margin-bottom:6px"><span class="step-num">1</span><strong>发布到 GitHub Pages（获得免费三端网址）</strong></div>
          <ol style="margin:6px 0 0;padding-left:20px;font-size:13.5px;color:var(--text-muted)">
            <li>登录 GitHub，新建公开仓库 <code>dgt-master</code>（勾选 Add a README file）。</li>
            <li>点 <strong>Add file → Upload files</strong>，拖入 <code>dgt-master-spain</code> 文件夹全部文件并 Commit。</li>
            <li>进 <strong>Settings → Pages</strong>，Source 选 <strong>GitHub Actions</strong>（或 main / root），等 1 分钟拿到 <code>https://用户名.github.io/dgt-master/</code>。</li>
          </ol>
        </div>

        <div class="step-box">
          <div style="display:flex;align-items:center;margin-bottom:6px"><span class="step-num">2</span><strong>iPhone / iPad 安装离线 PWA</strong></div>
          <p style="margin:6px 0 0;font-size:13.5px;color:var(--text-muted)">用 Safari 打开上述网址 → 点「分享 ⬆️」→「添加到主屏幕」，即可全屏离线使用。</p>
        </div>

        <div class="step-box">
          <div style="display:flex;align-items:center;margin-bottom:6px"><span class="step-num">3</span><strong>GitHub 私有仓库 + 多用户目录隔离同步（<code>users/{userId}/</code>）</strong></div>
          <ol style="margin:6px 0 0;padding-left:20px;font-size:13.5px;color:var(--text-muted)">
            <li>新建 <strong>Private（私有）</strong> 仓库 <code>dgt-my-data</code>。</li>
            <li>去 Settings → Developer settings → Fine-grained tokens 生成仅授权 <code>dgt-my-data</code> 且 <strong>Contents: Read and write</strong> 的 Token。</li>
            <li>每位备考人在软件里选自己的 <strong>用户档案 ID</strong>（如 <code>longlong</code>、<code>alice</code>），填入仓库名和 Token 即可自动同步到专属隔离目录 <code>users/{userId}/</code>，多人共用也互不干扰！</li>
          </ol>
        </div>
      </div>
    `;
  }

  function render(container) {
    container.innerHTML = `
      <div class="tabs">
        <button class="tab-btn ${activeTab === 'sync' ? 'active' : ''}" data-ct="sync">☁️ 多用户同步 (users/ID)</button>
        <button class="tab-btn ${activeTab === 'add' ? 'active' : ''}" data-ct="add">📸 录入错题 &amp; WebP 截图</button>
        <button class="tab-btn ${activeTab === 'backup' ? 'active' : ''}" data-ct="backup">💾 JSON 备份 / 批量导题</button>
        <button class="tab-btn ${activeTab === 'guide' ? 'active' : ''}" data-ct="guide">🎓 三端部署教程</button>
      </div>
      <div id="customBody"></div>
    `;
    container.querySelectorAll('[data-ct]').forEach((b) => b.addEventListener('click', () => { activeTab = b.dataset.ct; render(container); }));
    const body = container.querySelector('#customBody');
    if (activeTab === 'sync') renderSyncTab(body);
    else if (activeTab === 'add') renderAddTab(body);
    else if (activeTab === 'backup') renderBackupTab(body);
    else renderGuideTab(body);
  }

  return { render };
})();
