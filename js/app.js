// DGT Master Main App Bootstrap, Router, Theme/Lang Controls, Multi-User Profile Hook & PWA SW
window.DGT_APP = (function () {
  let currentView = 'dashboard';

  const VIEW_META = {
    dashboard: { title: '备考仪表盘', sub: '贝叶斯通过率预测 · 模拟考走势 · 6大错因诊断' },
    textbook:  { title: '17章教材 & 实验室', sub: '西班牙 DGT 官方 17 章完整可展开教材 + 限速/酒精/ITV 实验室' },
    signs:     { title: '路标图鉴 & 易混PK', sub: '官方 SVG 交通标志 + 10 组高频看反标志并排对比' },
    sprint:    { title: '章节刷题冲刺', sub: '1,893 道全量真题（EN 872 题 / ES 1,893 题）按 17 章冲刺 · 即时解析 + 记忆口诀' },
    mock:      { title: '30题全真模拟考', sub: '严格还原 DGT 30题 / 30分钟 / ≤3错 官方机考规则' },
    mistakes:  { title: '错题本 & 间隔复习', sub: '6 大错因分类 + SM-2 遗忘曲线 + 猜对需复习标星' },
    glossary:  { title: '三语词典 & 陷阱词', sub: 'EN / ES / ZH 高频交通术语 + 15 大审题假朋友词雷达' },
    data:      { title: '三端同步 / 录题 / 教程', sub: 'GitHub 私有库多用户目录隔离 (users/{userId}/) · WebP 压缩 · JSON 兜底' }
  };

  function toast(msg) {
    const box = document.getElementById('toastContainer');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; }, 2700);
    setTimeout(() => el.remove(), 3000);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ 浅色' : '🌙 深色';
  }

  function applyLangControls() {
    const st = window.DGT_STORE.getState().settings;
    if (st.lang !== 'en' && st.lang !== 'es') st.lang = 'en';
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === st.lang));
    const zhToggle = document.getElementById('showZhStemToggle');
    if (zhToggle) zhToggle.checked = st.showZhStem !== false;
  }

  function refreshNavBadges() {
    const activePool = window.DGT_STORE.getAllQuestions({ respectLangFilter: true });
    const due = window.DGT_STORE.getDueReviewCount();
    const errors = window.DGT_STORE.getState().mockHistory.map((m) => m.errors);
    const ev = window.DGT_STATS.evaluate(errors);

    const passEl = document.getElementById('navPassBadge');
    if (passEl) passEl.textContent = ev ? `${Math.round(ev.combined * 100)}%` : '--%';
    const bankEl = document.getElementById('navBankCount');
    if (bankEl) bankEl.textContent = `${activePool.length}题`;
    const dueEl = document.getElementById('navDueBadge');
    if (dueEl) dueEl.textContent = String(due);
  }

  function onProfileSwitched(uid) {
    applyTheme(window.DGT_STORE.getState().settings.theme || 'light');
    applyLangControls();
    refreshNavBadges();
    window.DGT_SYNC.refreshStatus();
    toast(`👤 已切换至用户档案 [${uid}]（隔离目录：users/${uid}/）`);
    if (window.DGT_SYNC.isConfigured() && window.DGT_STORE.getSyncConfig().autoSync && navigator.onLine) {
      window.DGT_SYNC.syncNow().then((res) => {
        if (res.ok) refreshNavBadges();
      });
    }
  }

  function closeMobileDrawer() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('drawerBackdrop')?.classList.add('hidden');
  }

  function navigate(view) {
    if (!VIEW_META[view]) view = 'dashboard';
    currentView = view;
    closeMobileDrawer();

    document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
    document.querySelectorAll('.mtab').forEach((b) => b.classList.toggle('active', b.dataset.view === view));

    document.getElementById('pageTitle').textContent = VIEW_META[view].title;
    document.getElementById('pageSubtitle').textContent = VIEW_META[view].sub;

    const mc = document.getElementById('mainContent');
    if (!mc) return;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (view === 'dashboard') window.DGT_UI_DASHBOARD.render(mc);
    else if (view === 'textbook') window.DGT_UI_TEXTBOOK.render(mc);
    else if (view === 'signs') window.DGT_UI_SIGNS.render(mc);
    else if (view === 'sprint') window.DGT_UI_QUIZ.render(mc, 'sprint');
    else if (view === 'mock') window.DGT_UI_QUIZ.render(mc, 'mock');
    else if (view === 'mistakes') window.DGT_UI_MISTAKES.renderMistakes(mc);
    else if (view === 'glossary') window.DGT_UI_MISTAKES.renderGlossary(mc);
    else if (view === 'data') window.DGT_UI_CUSTOM.render(mc);
  }

  function registerServiceWorker() {
    const isSecureOrigin = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (isSecureOrigin && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW register skipped:', err));
    }
  }

  function init() {
    const state = window.DGT_STORE.getState();
    applyTheme(state.settings.theme || 'light');
    applyLangControls();
    refreshNavBadges();

    document.querySelectorAll('.nav-item, .mtab').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.getElementById('openSidebarBtn')?.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.add('open');
      document.getElementById('drawerBackdrop')?.classList.remove('hidden');
    });
    document.getElementById('closeSidebarBtn')?.addEventListener('click', closeMobileDrawer);
    document.getElementById('drawerBackdrop')?.addEventListener('click', closeMobileDrawer);

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const s = window.DGT_STORE.getState();
      s.settings.theme = s.settings.theme === 'dark' ? 'light' : 'dark';
      window.DGT_STORE.saveState({ silent: true });
      applyTheme(s.settings.theme);
    });

    document.getElementById('ttsTestBtn')?.addEventListener('click', () => {
      const ok = window.DGT_TTS.speak('Priority over vehicles merging from the right.', 'en');
      toast(ok ? '🔊 正在测试英语朗读...' : '当前浏览器暂不支持语音朗读');
    });

    // Strict EN / ES switch (no 'both')
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang === 'es' ? 'es' : 'en';
        const s = window.DGT_STORE.getState();
        s.settings.lang = nextLang;
        window.DGT_STORE.saveState({ silent: true });
        applyLangControls();
        refreshNavBadges();
        if (currentView === 'sprint' || currentView === 'mock') {
          window.DGT_UI_QUIZ.refreshLang();
        } else {
          navigate(currentView);
        }
      });
    });

    document.getElementById('showZhStemToggle')?.addEventListener('change', (e) => {
      const s = window.DGT_STORE.getState();
      s.settings.showZhStem = e.target.checked;
      window.DGT_STORE.saveState({ silent: true });
      if (currentView === 'sprint' || currentView === 'mock') {
        window.DGT_UI_QUIZ.refreshLang();
      }
    });

    const syncBtn = document.getElementById('topbarSyncBtn');
    const syncText = document.getElementById('topbarSyncText');
    window.DGT_SYNC.onStatus(({ status, lastMessage }) => {
      if (!syncBtn || !syncText) return;
      syncBtn.className = `sync-pill ${status}`;
      syncText.textContent = lastMessage;
    });

    syncBtn?.addEventListener('click', async () => {
      if (!window.DGT_SYNC.isConfigured()) {
        navigate('data');
        toast('请先填写你的 GitHub 私有仓库、用户档案ID 和 Token 开启同步');
        return;
      }
      const res = await window.DGT_SYNC.syncNow();
      if (res.ok) {
        refreshNavBadges();
        toast(`☁ [${window.DGT_STORE.getActiveUserId()}] 同步成功！`);
        if (currentView === 'dashboard' || currentView === 'mistakes') navigate(currentView);
      } else if (res.error) {
        toast(`同步失败：${res.error}`);
      }
    });

    window.DGT_SYNC.init();
    registerServiceWorker();
    navigate('dashboard');
  }

  document.addEventListener('DOMContentLoaded', init);

  return { navigate, toast, refreshNavBadges, onProfileSwitched };
})();
