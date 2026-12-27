// Multi-User Isolated Local Persistence (localStorage + IndexedDB) + Conflict-Free Merge + JSON Backup
window.DGT_STORE = (function () {
  const LEGACY_LS_KEY = 'dgt_master_state_v2';
  const PROFILES_KEY = 'dgt_master_profiles_v1';
  const ACTIVE_USER_KEY = 'dgt_master_active_user_v1';
  const SYNC_CFG_KEY = 'dgt_master_github_cfg_v1';
  const IDB_NAME = 'dgt_master_media_v1';
  const IDB_STORE = 'images';

  const ERROR_CATEGORIES = {
    sign:    { label: '标志误读', color: '#d92d20', icon: '🚦' },
    english: { label: '英文理解', color: '#7c3aed', icon: '🔤' },
    rule:    { label: '规则混淆', color: '#0b5ed7', icon: '⚖️' },
    trap:    { label: '审题陷阱', color: '#d97706', icon: '⚠️' },
    order:   { label: '程序顺序', color: '#0891b2', icon: '🔢' },
    number:  { label: '数字记忆', color: '#15803d', icon: '💯' }
  };

  function sanitizeUserId(raw) {
    const cleaned = String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    return cleaned.slice(0, 32) || 'default';
  }

  function stateKeyFor(userId) {
    return `dgt_master_state_v2__${sanitizeUserId(userId)}`;
  }

  function listProfiles() {
    try {
      const arr = JSON.parse(localStorage.getItem(PROFILES_KEY) || '["default"]');
      const uniq = Array.from(new Set((Array.isArray(arr) ? arr : ['default']).map(sanitizeUserId)));
      return uniq.length ? uniq : ['default'];
    } catch (_) {
      return ['default'];
    }
  }

  function saveProfiles(arr) {
    const uniq = Array.from(new Set(arr.map(sanitizeUserId)));
    localStorage.setItem(PROFILES_KEY, JSON.stringify(uniq.length ? uniq : ['default']));
  }

  let activeUserId = sanitizeUserId(localStorage.getItem(ACTIVE_USER_KEY) || 'default');
  if (!listProfiles().includes(activeUserId)) {
    saveProfiles([...listProfiles(), activeUserId]);
  }

  // One-time seamless migration from legacy single-user key into default profile
  (function migrateLegacyIfNeeded() {
    try {
      const defKey = stateKeyFor('default');
      if (!localStorage.getItem(defKey) && localStorage.getItem(LEGACY_LS_KEY)) {
        localStorage.setItem(defKey, localStorage.getItem(LEGACY_LS_KEY));
      }
    } catch (_) {}
  })();

  function defaultState() {
    return {
      version: 2,
      userId: activeUserId,
      updatedAt: Date.now(),
      settings: {
        lang: 'en',          // 'en' | 'es' (no 'both')
        showZhStem: true,
        includeEsMegaInEn: false,
        theme: 'light'
      },
      progress: {},
      mockHistory: [],
      customQuestions: [],
      deletedCustomIds: {},
      dailyActivity: {}
    };
  }

  let state = loadState(activeUserId);
  let changeListeners = [];

  function loadState(uid) {
    try {
      const raw = localStorage.getItem(stateKeyFor(uid));
      if (!raw) return Object.assign(defaultState(), { userId: uid });
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultState(), parsed, { userId: uid });
      merged.settings = Object.assign(defaultState().settings, parsed.settings || {});
      // Coerce legacy 'both' to 'en'
      if (merged.settings.lang !== 'en' && merged.settings.lang !== 'es') {
        merged.settings.lang = 'en';
      }
      return merged;
    } catch (_) {
      return Object.assign(defaultState(), { userId: uid });
    }
  }

  function saveState(options = {}) {
    state.userId = activeUserId;
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(stateKeyFor(activeUserId), JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
    if (!options.silent) {
      changeListeners.forEach((fn) => { try { fn(state, options); } catch (_) {} });
    }
  }

  function getActiveUserId() { return activeUserId; }

  function switchProfile(rawUid) {
    const uid = sanitizeUserId(rawUid);
    const profiles = listProfiles();
    if (!profiles.includes(uid)) {
      saveProfiles([...profiles, uid]);
    }
    activeUserId = uid;
    localStorage.setItem(ACTIVE_USER_KEY, uid);
    state = loadState(uid);
    // Keep sync config userId aligned
    const cfg = getSyncConfig();
    cfg.userId = uid;
    saveSyncConfig(cfg);
    return uid;
  }

  function onChange(fn) { changeListeners.push(fn); }
  function getState() { return state; }

  // === IndexedDB Image Store (keyed cleanly with profile scope) ===
  let idbPromise = null;
  function openIDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return idbPromise;
  }

  async function saveImage(id, imgObj) {
    const db = await openIDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({
        id,
        userId: activeUserId,
        dataUrl: imgObj.dataUrl,
        mime: imgObj.mime || 'image/webp',
        ext: imgObj.ext || 'webp',
        updatedAt: Date.now()
      });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function getImage(id) {
    if (!id) return null;
    const db = await openIDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  }

  async function getAllImagesForCurrentUser() {
    const db = await openIDB();
    if (!db) return [];
    const userImgIds = new Set((state.customQuestions || []).map((q) => q.imageId).filter(Boolean));
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => {
        const all = req.result || [];
        resolve(all.filter((it) => userImgIds.has(it.id) || it.userId === activeUserId));
      };
      req.onerror = () => resolve([]);
    });
  }

  async function deleteImage(id) {
    const db = await openIDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  // === Question Bank Access ===
  function getAllQuestions(opts = {}) {
    const builtIn = (window.DGT_DATA && window.DGT_DATA.QUESTIONS) || [];
    const custom = (state.customQuestions || []).filter((q) => !state.deletedCustomIds[q.id]);
    const combined = [...builtIn, ...custom];
    if (opts.respectLangFilter) {
      const lang = state.settings.lang || 'en';
      if (lang === 'en' && !state.settings.includeEsMegaInEn) {
        return combined.filter((q) => !q.esOnly);
      }
    }
    return combined;
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function bumpActivity(count = 1) {
    const k = todayKey();
    state.dailyActivity[k] = (state.dailyActivity[k] || 0) + count;
  }

  function computeSM2(prev, quality, now = Date.now()) {
    let { interval = 0, ease = 2.5, reps = 0 } = prev || {};
    if (quality < 3) {
      reps = 0;
      interval = 0.007;
    } else {
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 3;
      else interval = Math.round(interval * ease);
      if (quality === 3) interval = Math.max(1, Math.round(interval * 0.7));
      if (quality === 5) interval = Math.max(2, Math.round(interval * 1.3));
      reps += 1;
    }
    ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    const dueAt = now + Math.round(interval * 86400 * 1000);
    return { interval, ease: Number(ease.toFixed(2)), reps, dueAt };
  }

  function recordAnswer(qId, isCorrect, opts = {}) {
    const now = Date.now();
    const rec = state.progress[qId] || {
      attempts: 0, wrongCount: 0, lastWrongAt: 0, guessedFlag: false,
      errorCategory: opts.defaultCategory || 'rule',
      sm2: { interval: 0, ease: 2.5, reps: 0, dueAt: 0 }, updatedAt: now
    };
    rec.attempts += 1;
    if (!isCorrect) {
      rec.wrongCount += 1;
      rec.lastWrongAt = now;
      if (opts.errorCategory) rec.errorCategory = opts.errorCategory;
      rec.sm2 = { interval: 1, ease: Math.max(1.3, (rec.sm2?.ease || 2.5) - 0.2), reps: 0, dueAt: now };
    } else if (rec.wrongCount > 0 || rec.guessedFlag) {
      rec.sm2 = computeSM2(rec.sm2, opts.guessedFlag ? 3 : 4, now);
    }
    if (typeof opts.guessedFlag === 'boolean') rec.guessedFlag = opts.guessedFlag;
    rec.updatedAt = now;
    state.progress[qId] = rec;
    bumpActivity(1);
    saveState();
  }

  function toggleGuessedFlag(qId, defaultCategory = 'rule') {
    const now = Date.now();
    const rec = state.progress[qId] || {
      attempts: 0, wrongCount: 0, lastWrongAt: 0, guessedFlag: false,
      errorCategory: defaultCategory, sm2: { interval: 1, ease: 2.5, reps: 0, dueAt: now }, updatedAt: now
    };
    rec.guessedFlag = !rec.guessedFlag;
    if (rec.guessedFlag && (!rec.sm2 || !rec.sm2.dueAt)) {
      rec.sm2 = { interval: 1, ease: 2.5, reps: 0, dueAt: now };
    }
    rec.updatedAt = now;
    state.progress[qId] = rec;
    saveState();
    return rec.guessedFlag;
  }

  function setErrorCategory(qId, cat) {
    const rec = state.progress[qId];
    if (!rec) return;
    rec.errorCategory = cat;
    rec.updatedAt = Date.now();
    saveState();
  }

  function reviewMistakeSM2(qId, quality) {
    const now = Date.now();
    const rec = state.progress[qId];
    if (!rec) return;
    rec.sm2 = computeSM2(rec.sm2, quality, now);
    if (quality >= 4 && rec.guessedFlag && rec.sm2.reps >= 2) rec.guessedFlag = false;
    rec.updatedAt = now;
    bumpActivity(1);
    saveState();
  }

  function getMistakeList() {
    const allQ = getAllQuestions();
    const qMap = new Map(allQ.map((q) => [q.id, q]));
    const list = [];
    for (const [qId, rec] of Object.entries(state.progress)) {
      if ((rec.wrongCount > 0 || rec.guessedFlag) && qMap.has(qId)) {
        list.push({ question: qMap.get(qId), record: rec });
      }
    }
    list.sort((a, b) => (a.record.sm2?.dueAt || 0) - (b.record.sm2?.dueAt || 0));
    return list;
  }

  function getDueReviewCount() {
    const now = Date.now();
    return getMistakeList().filter((m) => (m.record.sm2?.dueAt || 0) <= now).length;
  }

  function recordMockExam(entry) {
    const item = Object.assign({ id: `MOCK-${Date.now()}`, updatedAt: Date.now() }, entry);
    state.mockHistory.push(item);
    bumpActivity(entry.total || 30);
    saveState();
    return item;
  }

  function loadReferenceDemoHistory() {
    const demoErrors = [7, 4, 2, 7, 3, 2, 5, 3, 5, 7];
    const baseDate = Date.now() - 10 * 86400 * 1000;
    demoErrors.forEach((errs, idx) => {
      const id = `DEMO-REF-${idx + 1}`;
      if (!state.mockHistory.some((m) => m.id === id)) {
        state.mockHistory.push({
          id,
          date: new Date(baseDate + idx * 86400 * 1000).toISOString().slice(0, 10),
          errors: errs,
          total: 30,
          durationSec: 1080 + idx * 35,
          categoryBreakdown: { rule: Math.ceil(errs * 0.45), sign: Math.floor(errs * 0.25), english: Math.floor(errs * 0.15), trap: Math.max(0, errs - Math.ceil(errs * 0.45) - Math.floor(errs * 0.25) - Math.floor(errs * 0.15)), order: 0, number: 0 },
          wrongIds: [],
          isDemo: true,
          updatedAt: Date.now()
        });
      }
    });
    saveState();
  }

  function clearDemoHistory() {
    state.mockHistory = state.mockHistory.filter((m) => !m.isDemo);
    saveState();
  }

  async function addCustomQuestion(qObj, compressedImg) {
    const now = Date.now();
    const id = qObj.id || `CUST-${now}`;
    let imageId = null;
    let imageFile = null;
    if (compressedImg && compressedImg.dataUrl) {
      imageId = `img_${activeUserId}_${now}_${Math.random().toString(36).slice(2, 6)}`;
      const ext = compressedImg.ext || 'webp';
      imageFile = `images/${imageId}.${ext}`;
      await saveImage(imageId, compressedImg);
    }
    const finalQ = Object.assign({}, qObj, {
      id,
      source: 'custom',
      imageId,
      imagePath: imageFile, // Relative inside users/{userId}/
      updatedAt: now
    });
    state.customQuestions.push(finalQ);
    state.progress[id] = {
      attempts: 1, wrongCount: 1, lastWrongAt: now, guessedFlag: false,
      errorCategory: finalQ.errorCategory || 'rule',
      sm2: { interval: 1, ease: 2.5, reps: 0, dueAt: now }, updatedAt: now
    };
    bumpActivity(1);
    saveState();
    return finalQ;
  }

  async function removeCustomQuestion(id) {
    const q = state.customQuestions.find((x) => x.id === id);
    if (q && q.imageId) await deleteImage(q.imageId);
    state.customQuestions = state.customQuestions.filter((x) => x.id !== id);
    state.deletedCustomIds[id] = Date.now();
    delete state.progress[id];
    saveState();
  }

  function bulkImportQuestions(arr) {
    let added = 0;
    const existingIds = new Set(getAllQuestions().map((q) => q.id));
    const now = Date.now();
    arr.forEach((raw, idx) => {
      if (!raw || !raw.q || !Array.isArray(raw.options) || raw.options.length < 2) return;
      const id = raw.id && !existingIds.has(raw.id) ? raw.id : `IMP-${now}-${idx}`;
      existingIds.add(id);
      const qNorm = {
        id,
        chapter: Number(raw.chapter) || 1,
        source: 'custom',
        errorCategory: ERROR_CATEGORIES[raw.errorCategory] ? raw.errorCategory : 'rule',
        q: typeof raw.q === 'string' ? { en: raw.q, es: raw.q, zh: raw.q } : { en: raw.q.en || raw.q.es || raw.q.zh || '', es: raw.q.es || raw.q.en || '', zh: raw.q.zh || '' },
        options: raw.options.slice(0, 3).map((o) =>
          typeof o === 'string' ? { en: o, es: o, zh: '' } : { en: o.en || o.es || '', es: o.es || o.en || '', zh: o.zh || '' }
        ),
        answer: Math.min(Math.max(Number(raw.answer) || 0, 0), 2),
        explanation: raw.explanation || '已导入题目。',
        keyRule: raw.keyRule || '',
        trapHint: raw.trapHint || '',
        updatedAt: now
      };
      state.customQuestions.push(qNorm);
      added++;
    });
    if (added > 0) saveState();
    return added;
  }

  function mergeRemoteState(remote) {
    if (!remote || typeof remote !== 'object') return false;
    let changed = false;

    const rProg = remote.progress || {};
    for (const [qId, rRec] of Object.entries(rProg)) {
      const lRec = state.progress[qId];
      if (!lRec || (rRec.updatedAt || 0) > (lRec.updatedAt || 0)) {
        state.progress[qId] = rRec;
        changed = true;
      }
    }

    const mockMap = new Map(state.mockHistory.map((m) => [m.id, m]));
    (remote.mockHistory || []).forEach((rm) => {
      const lm = mockMap.get(rm.id);
      if (!lm || (rm.updatedAt || 0) > (lm.updatedAt || 0)) {
        mockMap.set(rm.id, rm);
        changed = true;
      }
    });
    state.mockHistory = Array.from(mockMap.values()).sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.updatedAt || 0) - (b.updatedAt || 0));

    const rDel = remote.deletedCustomIds || {};
    for (const [id, ts] of Object.entries(rDel)) {
      if (!state.deletedCustomIds[id] || ts > state.deletedCustomIds[id]) {
        state.deletedCustomIds[id] = ts;
        changed = true;
      }
    }

    const custMap = new Map(state.customQuestions.map((q) => [q.id, q]));
    (remote.customQuestions || []).forEach((rq) => {
      if (state.deletedCustomIds[rq.id]) return;
      const lq = custMap.get(rq.id);
      if (!lq || (rq.updatedAt || 0) > (lq.updatedAt || 0)) {
        custMap.set(rq.id, rq);
        changed = true;
      }
    });
    state.customQuestions = Array.from(custMap.values()).filter((q) => !state.deletedCustomIds[q.id]);

    const rAct = remote.dailyActivity || {};
    for (const [day, cnt] of Object.entries(rAct)) {
      if ((cnt || 0) > (state.dailyActivity[day] || 0)) {
        state.dailyActivity[day] = cnt;
        changed = true;
      }
    }

    if (changed) saveState({ silent: true });
    return changed;
  }

  async function exportFullBackupJson() {
    const imgs = await getAllImagesForCurrentUser();
    const imgMap = {};
    imgs.forEach((it) => { imgMap[it.id] = { dataUrl: it.dataUrl, mime: it.mime, ext: it.ext }; });
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      app: 'DGT-Master-Spain',
      userId: activeUserId,
      state,
      images: imgMap
    }, null, 2);
  }

  async function importFullBackupJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    const incomingState = parsed.state || parsed;
    mergeRemoteState(incomingState);
    if (parsed.images && typeof parsed.images === 'object') {
      for (const [id, imgObj] of Object.entries(parsed.images)) {
        if (imgObj && imgObj.dataUrl) await saveImage(id, imgObj);
      }
    }
    saveState();
    return true;
  }

  function getStudyStreak() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if ((state.dailyActivity[k] || 0) > 0) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function getSyncConfig() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SYNC_CFG_KEY) || 'null') || {};
      return {
        owner: parsed.owner || '',
        repo: parsed.repo || '',
        branch: parsed.branch || 'main',
        token: parsed.token || '',
        userId: sanitizeUserId(parsed.userId || activeUserId),
        autoSync: parsed.autoSync !== false
      };
    } catch (_) {
      return { owner: '', repo: '', branch: 'main', token: '', userId: activeUserId, autoSync: true };
    }
  }

  function saveSyncConfig(cfg) {
    const uid = sanitizeUserId(cfg.userId || activeUserId);
    localStorage.setItem(SYNC_CFG_KEY, JSON.stringify({
      owner: (cfg.owner || '').trim(),
      repo: (cfg.repo || '').trim(),
      branch: (cfg.branch || 'main').trim() || 'main',
      token: (cfg.token || '').trim(),
      userId: uid,
      autoSync: cfg.autoSync !== false
    }));
  }

  return {
    ERROR_CATEGORIES,
    sanitizeUserId,
    getActiveUserId,
    listProfiles,
    switchProfile,
    getState,
    saveState,
    onChange,
    getAllQuestions,
    recordAnswer,
    toggleGuessedFlag,
    setErrorCategory,
    reviewMistakeSM2,
    getMistakeList,
    getDueReviewCount,
    recordMockExam,
    loadReferenceDemoHistory,
    clearDemoHistory,
    addCustomQuestion,
    removeCustomQuestion,
    bulkImportQuestions,
    saveImage,
    getImage,
    getAllImagesForCurrentUser,
    deleteImage,
    mergeRemoteState,
    exportFullBackupJson,
    importFullBackupJson,
    getStudyStreak,
    getSyncConfig,
    saveSyncConfig
  };
})();
