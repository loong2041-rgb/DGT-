// Chapter Sprint & Official 30-Question / 30-Minute DGT Mock Exam Engine (1,527+ Questions)
window.DGT_UI_QUIZ = (function () {
  let session = null; // { mode: 'sprint'|'mock', title, questions, idx, answers: {}, guessed: {}, startedAt, timerId, remainingSec, finished }
  let rootContainer = null;

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightTrap(text, trapHint) {
    const safe = escapeHtml(text);
    if (!trapHint) return safe;
    try {
      const escapedHint = trapHint.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return safe.replace(new RegExp(`(${escapedHint})`, 'gi'), '<span class="trap-highlight">$1</span>');
    } catch (_) {
      return safe;
    }
  }

  function getSignObj(signId) {
    if (!signId) return null;
    return (window.DGT_DATA.SIGNS || []).find((s) => s.id === signId) || null;
  }

  function clearTimer() {
    if (session && session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function formatMMSS(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderStemHtml(q, lang, showZh) {
    const useEs = lang === 'es' || q.esOnly;
    const raw = useEs ? (q.q.es || q.q.en) : (q.q.en || q.q.es);
    let html = `<div class="question-stem">${highlightTrap(raw, q.trapHint)}</div>`;
    if (showZh && q.q.zh) {
      html += `<div class="question-stem-zh">🇨🇳 ${escapeHtml(q.q.zh)}</div>`;
    }
    return html;
  }

  function renderOptionHtml(opt, lang, showZh, esOnly) {
    const useEs = lang === 'es' || esOnly;
    const main = useEs ? (opt.es || opt.en) : (opt.en || opt.es);
    return `<div class="option-main">${escapeHtml(main)}</div>${showZh && opt.zh ? `<div class="option-zh">${escapeHtml(opt.zh)}</div>` : ''}`;
  }

  function getExplanationText(q, lang) {
    if (lang === 'es' && q.explanationEs) return q.explanationEs;
    return q.explanation || q.explanationEs || '';
  }

  async function hydrateCustomImage(q, container) {
    if (!q.imageId) return;
    const slot = container.querySelector('#customImgSlot');
    if (!slot) return;
    const imgObj = await window.DGT_STORE.getImage(q.imageId);
    if (imgObj && imgObj.dataUrl) {
      slot.innerHTML = `<img src="${imgObj.dataUrl}" alt="原题截图" class="quiz-custom-img" />`;
    } else {
      slot.innerHTML = `<div class="muted" style="font-size:12.5px">📷 截图尚未同步到本机（点击右上角云同步即可自动拉取）</div>`;
    }
  }

  function getPool() {
    return window.DGT_STORE.getAllQuestions({ respectLangFilter: true });
  }

  function renderSprintLobby(container) {
    const st = window.DGT_STORE.getState();
    const lang = st.settings.lang || 'en';
    const allTotal = window.DGT_STORE.getAllQuestions();
    const activePool = getPool();
    const prog = st.progress;
    const chapters = window.DGT_DATA.CHAPTERS;

    const ref59Count = allTotal.filter((q) => q.source === 'ref59').length;
    const new2026Count = allTotal.filter((q) => q.source === 'dgt2026').length;
    const signCount = activePool.filter((q) => q.signId).length;
    const unseenCount = activePool.filter((q) => !prog[q.id]).length;
    const esMegaCount = allTotal.filter((q) => q.esOnly).length;

    container.innerHTML = `
      <div class="card mb-16">
        <div class="card-header">
          <div>
            <h2 class="card-title">⚡ 专项冲刺题包（当前可用 ${activePool.length} 题 / 全库 ${allTotal.length} 题）</h2>
            <p class="card-sub">刷题模式：每题即时出深度解析 + 记忆口诀 + 审题陷阱高亮 · 支持 <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 快捷键与「猜对需复习」标星</p>
          </div>
          ${lang === 'en' ? `
            <label class="toggle-inline" style="background:var(--surface-2);padding:6px 10px;border-radius:8px;border:1px solid var(--border)">
              <input type="checkbox" id="toggleEsMegaInEn" ${st.settings.includeEsMegaInEn ? 'checked' : ''} />
              <span>同时包含西语千题海扩展库 (+${esMegaCount} 题)</span>
            </label>
          ` : `<span class="badge badge-success">🇪🇸 西语模式已全量解锁 ${allTotal.length} 道真题！</span>`}
        </div>
        <div class="grid-3">
          <div class="chapter-card" data-pack="ref59">
            <span class="badge badge-danger">🔥 必刷核心</span>
            <strong>参考仓库 59 道高频陷阱全集</strong>
            <span class="muted" style="font-size:12.5px">完整收录 tensam/driving-test-notes 全部 59 道真实错题与中英西解析</span>
            <span style="color:var(--primary);font-weight:700;font-size:13px;margin-top:auto">开始冲刺 (${ref59Count} 题) →</span>
          </div>
          <div class="chapter-card" data-pack="unseen">
            <span class="badge badge-primary">🆕 消灭新题</span>
            <strong>未做新题速刷（随机 40 题）</strong>
            <span class="muted" style="font-size:12.5px">优先抽你还没刷过的新题（当前未做 ${unseenCount} 题），高效扫盲全考纲</span>
            <span style="color:var(--primary);font-weight:700;font-size:13px;margin-top:auto">开始冲刺 (${Math.min(40, unseenCount)} 题) →</span>
          </div>
          <div class="chapter-card" data-pack="signs">
            <span class="badge badge-warning">🚦 看图专项</span>
            <strong>SVG 交通标志真题特训</strong>
            <span class="muted" style="font-size:12.5px">集中专攻看图识别题，杜绝标志误读</span>
            <span style="color:var(--primary);font-weight:700;font-size:13px;margin-top:auto">开始冲刺 (${signCount} 题) →</span>
          </div>
          <div class="chapter-card" data-pack="dgt2026">
            <span class="badge badge-success">✨ 2026 新规</span>
            <strong>2025–2026 DGT 最新法规专项</strong>
            <span class="muted" style="font-size:12.5px">V-16 联网警示灯、超自行车降速 20 + 1.5m、酒精现行标准</span>
            <span style="color:var(--primary);font-weight:700;font-size:13px;margin-top:auto">开始冲刺 (${new2026Count} 题) →</span>
          </div>
          <div class="chapter-card" data-pack="all30">
            <span class="badge badge-purple">🎲 综合强化</span>
            <strong>当前题库随机 30 题速刷</strong>
            <span class="muted" style="font-size:12.5px">从当前 ${activePool.length} 题随机抽取 30 题即时出解析</span>
            <span style="color:var(--primary);font-weight:700;font-size:13px;margin-top:auto">随机抽取 30 题 →</span>
          </div>
          <div class="chapter-card" data-pack="es_mega">
            <span class="badge">📚 千题题海</span>
            <strong>西语官方千题海专项冲刺</strong>
            <span class="muted" style="font-size:12.5px">直刷全网整合的 ${esMegaCount} 道西班牙语官方风格 3 选 1 真题（随机 50 题/轮）</span>
            <span style="color:var(--primary);font-weight:700;font-size:13px;margin-top:auto">冲刺 50 题 →</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">📘 按 17 章官方教材章节冲刺（已大幅扩充！）</h2>
            <p class="card-sub">点击任意章节，立刻刷该章全部真题（每轮默认优先推送本章未做新题）</p>
          </div>
        </div>
        <div class="chapter-grid">
          ${chapters.map((ch) => {
            const qs = activePool.filter((q) => q.chapter === ch.id);
            const allChCount = allTotal.filter((q) => q.chapter === ch.id).length;
            const done = qs.filter((q) => prog[q.id]).length;
            const wrong = qs.filter((q) => prog[q.id] && prog[q.id].wrongCount > 0).length;
            return `
              <div class="chapter-card" data-ch="${ch.id}">
                <div class="flex-between">
                  <span class="badge badge-primary">Ch.${ch.id} · ${qs.length} 题${qs.length < allChCount ? ` (西语全量 ${allChCount})` : ''}</span>
                  ${wrong > 0 ? `<span class="badge badge-danger">错 ${wrong}</span>` : `<span class="badge">已刷 ${done}</span>`}
                </div>
                <strong>${ch.zh}</strong>
                <span class="muted" style="font-size:12px">${ch.en}</span>
                <div class="progress-track"><div class="progress-fill" style="width:${qs.length ? Math.round((done / qs.length) * 100) : 0}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelector('#toggleEsMegaInEn')?.addEventListener('change', (e) => {
      st.settings.includeEsMegaInEn = e.target.checked;
      window.DGT_STORE.saveState({ silent: true });
      window.DGT_APP.refreshNavBadges();
      renderSprintLobby(container);
    });
    container.querySelectorAll('[data-pack]').forEach((el) => el.addEventListener('click', () => startSpecialPack(el.dataset.pack)));
    container.querySelectorAll('[data-ch]').forEach((el) => el.addEventListener('click', () => startChapterSprint(Number(el.dataset.ch))));
  }

  function renderMockLobby(container) {
    const history = window.DGT_STORE.getState().mockHistory;
    const activePool = getPool();
    const allTotal = window.DGT_STORE.getAllQuestions();
    const lang = window.DGT_STORE.getState().settings.lang || 'en';

    container.innerHTML = `
      <div class="card quiz-card">
        <div style="text-align:center;padding:12px 0 18px">
          <div style="font-size:44px">📝</div>
          <h2 style="margin:6px 0">西班牙 DGT Permiso B 全真模拟考试</h2>
          <p class="muted" style="max-width:580px;margin:0 auto">严格还原官方机考规则：从当前 <strong>${activePool.length} 题库</strong>（全库 ${allTotal.length} 题 · 当前语言：<strong>${lang === 'es' ? 'ES 西语' : 'EN 英文'}</strong>）智能均衡抽取 <strong>30 题</strong>，限时 <strong>30 分钟</strong>，最多错 <strong>3 题</strong>。交卷后自动写入贝叶斯通过率预测模型并归档错题！</p>
        </div>

        <div class="grid-3 mb-16">
          <div class="step-box" style="margin:0;text-align:center">
            <div class="kpi-label">题目数量</div>
            <div style="font-size:22px;font-weight:900;color:var(--primary)">30 题</div>
            <div class="muted" style="font-size:12px">A/B/C 三选一</div>
          </div>
          <div class="step-box" style="margin:0;text-align:center">
            <div class="kpi-label">考试时长</div>
            <div style="font-size:22px;font-weight:900">30:00</div>
            <div class="muted" style="font-size:12px">实时倒计时</div>
          </div>
          <div class="step-box" style="margin:0;text-align:center">
            <div class="kpi-label">通过标准</div>
            <div style="font-size:22px;font-weight:900;color:var(--success)">≤ 3 错</div>
            <div class="muted" style="font-size:12px">错 ≥4 题即 NO APTO</div>
          </div>
        </div>

        <div class="flex-row" style="justify-content:center">
          <button class="btn btn-primary" id="startBalancedMockBtn" style="padding:12px 24px;font-size:15px">🚀 开始 30 题全真模拟考（智能均衡抽题）</button>
          <button class="btn btn-soft" id="startTrapMockBtn">🔥 高难陷阱模拟考（优先含高频错题）</button>
        </div>

        ${history.length > 0 ? `
          <h3 class="mt-16 mb-12">📋 当前用户 [${window.DGT_STORE.getActiveUserId()}] 历史模考成绩（共 ${history.length} 次）</h3>
          <div style="overflow-x:auto">
            <table class="data-table">
              <thead><tr><th>次序</th><th>日期</th><th>错题数</th><th>结果</th><th>用时</th></tr></thead>
              <tbody>
                ${[...history].reverse().slice(0, 10).map((m, idx) => `
                  <tr>
                    <td>#${history.length - idx}${m.isDemo ? ' <span class="badge">演示</span>' : ''}</td>
                    <td>${m.date}</td>
                    <td><strong>${m.errors}</strong> / ${m.total || 30}</td>
                    <td>${m.errors <= 3 ? '<span class="badge badge-success">✅ APTO 通过</span>' : '<span class="badge badge-danger">❌ NO APTO</span>'}</td>
                    <td class="muted">${formatMMSS(m.durationSec || 0)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;

    container.querySelector('#startBalancedMockBtn').addEventListener('click', () => startMockExam('balanced'));
    container.querySelector('#startTrapMockBtn').addEventListener('click', () => startMockExam('hard'));
  }

  function startSession(mode, title, questions) {
    clearTimer();
    if (!questions || questions.length === 0) {
      window.DGT_APP.toast('该筛选条件下暂无题目');
      return;
    }
    session = {
      mode,
      title,
      questions,
      idx: 0,
      answers: {},
      guessed: {},
      startedAt: Date.now(),
      remainingSec: mode === 'mock' ? 30 * 60 : 0,
      timerId: null,
      finished: false
    };
    if (mode === 'mock') {
      session.timerId = setInterval(() => {
        if (!session || session.finished) { clearTimer(); return; }
        session.remainingSec--;
        const tEl = document.getElementById('mockTimerDisplay');
        if (tEl) tEl.textContent = formatMMSS(session.remainingSec);
        if (session.remainingSec <= 0) finishMockExam();
      }, 1000);
    }
    renderStage();
  }

  function startChapterSprint(chId) {
    const ch = window.DGT_DATA.CHAPTERS.find((c) => c.id === chId);
    const prog = window.DGT_STORE.getState().progress;
    const pool = getPool().filter((q) => q.chapter === chId);
    // Prioritize unseen & previously wrong questions first!
    const unseen = pool.filter((q) => !prog[q.id]).sort(() => Math.random() - 0.5);
    const seen = pool.filter((q) => prog[q.id]).sort(() => Math.random() - 0.5);
    const qs = [...unseen, ...seen];
    startSession('sprint', `第 ${chId} 章冲刺 · ${ch ? ch.zh : ''} (${qs.length}题)`, qs);
  }

  function startSpecialPack(pack) {
    const allTotal = window.DGT_STORE.getAllQuestions();
    const activePool = getPool();
    const prog = window.DGT_STORE.getState().progress;
    let qs = [];
    let title = '专项冲刺';
    if (pack === 'ref59') { qs = allTotal.filter((q) => q.source === 'ref59'); title = '🔥 参考仓库 59 道高频陷阱全集'; }
    else if (pack === 'dgt2026') { qs = allTotal.filter((q) => q.source === 'dgt2026'); title = '🆕 2025–2026 DGT 新规专项'; }
    else if (pack === 'signs') { qs = activePool.filter((q) => q.signId).sort(() => Math.random() - 0.5); title = '🚦 SVG 交通标志真题特训'; }
    else if (pack === 'unseen') { qs = activePool.filter((q) => !prog[q.id]).sort(() => Math.random() - 0.5).slice(0, 40); title = '🆕 未做新题速刷 (40题)'; }
    else if (pack === 'all30') { qs = [...activePool].sort(() => Math.random() - 0.5).slice(0, 30); title = '🎲 随机 30 题综合冲刺'; }
    else if (pack === 'es_mega') { qs = allTotal.filter((q) => q.esOnly).sort(() => Math.random() - 0.5).slice(0, 50); title = '📚 西语官方千题海 (随机 50 题)'; }
    startSession('sprint', title, qs);
  }

  function startCustomList(title, qs) {
    startSession('sprint', title, qs);
  }

  function startMockExam(style) {
    const activePool = getPool();
    const prog = window.DGT_STORE.getState().progress;
    let pool = [];
    if (style === 'hard') {
      const priority = activePool.filter((q) => q.source === 'ref59' || (prog[q.id] && prog[q.id].wrongCount > 0)).sort(() => Math.random() - 0.5);
      const rest = activePool.filter((q) => !priority.includes(q)).sort(() => Math.random() - 0.5);
      pool = [...priority, ...rest].slice(0, 30).sort(() => Math.random() - 0.5);
    } else {
      const picked = new Set();
      const chosen = [];
      for (let c = 1; c <= 17; c++) {
        const chQs = activePool.filter((q) => q.chapter === c).sort(() => Math.random() - 0.5);
        if (chQs.length) { chosen.push(chQs[0]); picked.add(chQs[0].id); }
      }
      const remaining = activePool.filter((q) => !picked.has(q.id)).sort(() => Math.random() - 0.5);
      pool = [...chosen, ...remaining].slice(0, 30).sort(() => Math.random() - 0.5);
    }
    startSession('mock', style === 'hard' ? '🔥 高难陷阱 30 题全真模考' : '📝 DGT 官方 30 题全真模拟考', pool);
  }

  function finishMockExam() {
    if (!session || session.finished) return;
    clearTimer();
    session.finished = true;
    const durationSec = Math.round((Date.now() - session.startedAt) / 1000);
    let errors = 0;
    const wrongIds = [];
    const breakdown = { sign: 0, english: 0, rule: 0, trap: 0, order: 0, number: 0 };

    session.questions.forEach((q, idx) => {
      const chosen = session.answers[idx];
      const isCorrect = chosen === q.answer;
      const isGuessed = Boolean(session.guessed[idx]);
      window.DGT_STORE.recordAnswer(q.id, isCorrect, {
        guessedFlag: isGuessed,
        errorCategory: q.errorCategory || 'rule',
        defaultCategory: q.errorCategory || 'rule'
      });
      if (!isCorrect) {
        errors++;
        wrongIds.push(q.id);
        const cat = q.errorCategory || 'rule';
        if (breakdown[cat] !== undefined) breakdown[cat]++;
      }
    });

    window.DGT_STORE.recordMockExam({
      date: new Date().toISOString().slice(0, 10),
      errors,
      total: session.questions.length,
      durationSec,
      categoryBreakdown: breakdown,
      wrongIds
    });
    window.DGT_APP.refreshNavBadges();
    renderMockResult(errors, durationSec, breakdown);
  }

  function renderMockResult(errors, durationSec, breakdown) {
    const passed = errors <= 3;
    const allErrors = window.DGT_STORE.getState().mockHistory.map((m) => m.errors);
    const bayes = window.DGT_STATS.evaluate(allErrors);
    const cats = window.DGT_STORE.ERROR_CATEGORIES;
    const lang = window.DGT_STORE.getState().settings.lang || 'en';

    rootContainer.innerHTML = `
      <div class="card quiz-card">
        <div style="text-align:center;padding:12px 0 18px">
          <div style="font-size:48px">${passed ? '🎉' : '💪'}</div>
          <span class="badge ${passed ? 'badge-success' : 'badge-danger'}" style="font-size:14px;padding:6px 14px">
            ${passed ? 'APTO · 考试通过！' : 'NO APTO · 超过 3 题错题上限'}
          </span>
          <h2 style="margin:10px 0 4px">答对 ${session.questions.length - errors} / ${session.questions.length} 题（错 ${errors} 题）</h2>
          <p class="muted">用时 ${formatMMSS(durationSec)} · 最新贝叶斯综合通过预测：<strong>${bayes ? (bayes.combined * 100).toFixed(1) + '%' : '--'}</strong></p>
        </div>

        <div class="step-box">
          <strong>本套 6 大错因分布：</strong>
          <div class="flex-row mt-12">
            ${Object.entries(cats).map(([k, meta]) => `<span class="badge ${breakdown[k] ? 'badge-danger' : ''}">${meta.icon} ${meta.label}: ${breakdown[k]}</span>`).join('')}
          </div>
        </div>

        <div class="flex-row mt-12 mb-16" style="justify-content:center">
          <button class="btn btn-primary" id="resNewMockBtn">再来一套 30 题模考</button>
          <button class="btn btn-soft" id="resGoDashBtn">📊 查看贝叶斯曲线</button>
          <button class="btn" id="resGoMistakesBtn">🎯 去错题本间隔复习</button>
        </div>

        <h3 class="mb-12">🔍 本套错题与「猜对标星」逐题复盘</h3>
        ${session.questions.map((q, idx) => {
          const chosen = session.answers[idx];
          const ok = chosen === q.answer;
          const guessed = Boolean(session.guessed[idx]);
          if (ok && !guessed) return '';
          const useEs = lang === 'es' || q.esOnly;
          return `
            <div class="explanation-box ${ok ? 'is-correct' : 'is-wrong'} mb-12">
              <div class="flex-between">
                <span class="badge ${ok ? 'badge-warning' : 'badge-danger'}">第 ${idx + 1} 题 · ${ok ? '⚠ 猜对需复习' : '❌ 答错'}</span>
                <span class="badge">${cats[q.errorCategory]?.label || '规则'} · Ch.${q.chapter}</span>
              </div>
              <p style="font-weight:800;margin:8px 0 4px">${escapeHtml(useEs ? q.q.es : q.q.en)}</p>
              ${q.q.zh ? `<p class="muted" style="font-size:13px;margin:0 0 8px">${escapeHtml(q.q.zh)}</p>` : ''}
              <div style="font-size:13px">
                <div>你的选择：<strong>${chosen !== undefined ? `${['A', 'B', 'C'][chosen]}) ${escapeHtml(q.options[chosen][useEs ? 'es' : 'en'])}` : '未作答'}</strong></div>
                <div style="color:var(--success)">正确答案：<strong>${['A', 'B', 'C'][q.answer]}) ${escapeHtml(q.options[q.answer][useEs ? 'es' : 'en'])}</strong></div>
              </div>
              <p style="margin:8px 0 0;font-size:13.5px">${escapeHtml(getExplanationText(q, lang))}</p>
              ${q.keyRule ? `<div class="mnemonic-pill">💡 ${escapeHtml(q.keyRule)}</div>` : ''}
            </div>
          `;
        }).join('') || '<p class="muted" style="text-align:center">太强了！全对且无猜题标星！</p>'}
      </div>
    `;

    rootContainer.querySelector('#resNewMockBtn').addEventListener('click', () => startMockExam('balanced'));
    rootContainer.querySelector('#resGoDashBtn').addEventListener('click', () => { session = null; window.DGT_APP.navigate('dashboard'); });
    rootContainer.querySelector('#resGoMistakesBtn').addEventListener('click', () => { session = null; window.DGT_APP.navigate('mistakes'); });
  }

  function renderStage() {
    if (!rootContainer || !session) return;
    const q = session.questions[session.idx];
    const settings = window.DGT_STORE.getState().settings;
    const lang = settings.lang === 'es' ? 'es' : 'en';
    const showZh = settings.showZhStem !== false;
    const chosen = session.answers[session.idx];
    const isAnswered = chosen !== undefined;
    const isSprint = session.mode === 'sprint';
    const showSolution = isSprint && isAnswered;
    const isGuessed = Boolean(session.guessed[session.idx]);
    const signObj = getSignObj(q.signId);
    const catMeta = window.DGT_STORE.ERROR_CATEGORIES[q.errorCategory || 'rule'];
    const answeredCount = Object.keys(session.answers).length;

    rootContainer.innerHTML = `
      <div class="card quiz-card">
        <div class="quiz-header-bar">
          <div class="flex-row">
            <button class="btn btn-sm" id="quitQuizBtn">← 退出</button>
            <strong>${escapeHtml(session.title)}</strong>
          </div>
          <div class="flex-row">
            ${!isSprint ? `<span class="badge badge-danger" style="font-size:13px">⏱ <span id="mockTimerDisplay">${formatMMSS(session.remainingSec)}</span></span>` : ''}
            <span class="badge badge-primary">${session.idx + 1} / ${session.questions.length}</span>
            ${!isSprint ? `<button class="btn btn-success btn-sm" id="submitMockBtn">交卷评分 (${answeredCount}/${session.questions.length})</button>` : ''}
          </div>
        </div>

        ${!isSprint ? `
          <div class="mock-nav-grid">
            ${session.questions.map((_, i) => {
              const cls = [
                'mock-dot',
                i === session.idx ? 'current' : '',
                session.answers[i] !== undefined ? 'answered' : '',
                session.guessed[i] ? 'flagged' : ''
              ].join(' ');
              return `<button class="${cls}" data-jump="${i}">${i + 1}</button>`;
            }).join('')}
          </div>
        ` : `
          <div class="progress-track mb-12"><div class="progress-fill" style="width:${Math.round(((session.idx + 1) / session.questions.length) * 100)}%"></div></div>
        `}

        <div class="flex-between mb-12">
          <div class="flex-row">
            <span class="badge">Ch.${q.chapter}</span>
            ${catMeta ? `<span class="badge">${catMeta.icon} ${catMeta.label}</span>` : ''}
            ${q.source === 'ref59' ? `<span class="badge badge-danger">🔥 参考仓库高频错题</span>` : ''}
            ${q.source === 'dgt2026' ? `<span class="badge badge-success">🆕 2026新规</span>` : ''}
            ${q.source === 'dgt_manual' ? `<span class="badge badge-primary">📘 官方教材双语题</span>` : ''}
            ${q.source === 'dgt_revista' ? `<span class="badge badge-primary">📰 DGT官方杂志真题</span>` : ''}
            ${q.esOnly ? `<span class="badge badge-warning">🇪🇸 西语千题海原题</span>` : ''}
            ${q.source === 'custom' ? `<span class="badge badge-purple">📸 自定义错题</span>` : ''}
          </div>
          <div class="flex-row">
            ${!q.esOnly ? `<button class="btn btn-sm" id="ttsEnQBtn" title="朗读英文题干">🔊 EN</button>` : ''}
            <button class="btn btn-sm" id="ttsEsQBtn" title="朗读西语题干">🔊 ES</button>
            <button class="btn btn-sm ${isGuessed ? 'btn-warning' : ''}" id="flagGuessBtn" title="快捷键 G：哪怕猜对也收进错题本复习">
              ${isGuessed ? '⚠ 已标猜对需复习' : '⚠ 猜对需复习'}
            </button>
          </div>
        </div>

        ${signObj ? `
          <div class="quiz-sign-box">
            ${signObj.svg}
            ${showSolution ? `<div style="text-align:left"><span class="badge badge-primary">${signObj.code}</span><div style="font-weight:800;margin-top:4px">${signObj.zh}</div><div class="muted" style="font-size:12px">${signObj.tip}</div></div>` : ''}
          </div>
        ` : ''}

        ${q.imageId ? `<div class="quiz-sign-box" id="customImgSlot"><span class="muted">正在加载原题截图...</span></div>` : ''}

        ${renderStemHtml(q, lang, showZh)}

        <div class="options-list">
          ${q.options.map((opt, oi) => {
            let cls = 'option-btn';
            if (showSolution) {
              if (oi === q.answer) cls += ' correct';
              else if (oi === chosen) cls += ' wrong';
            } else if (oi === chosen) {
              cls += ' selected';
            }
            return `
              <button class="${cls}" data-opt="${oi}" ${showSolution ? 'disabled' : ''}>
                <span class="option-letter">${['A', 'B', 'C'][oi]}</span>
                <div class="option-texts">${renderOptionHtml(opt, lang, showZh, q.esOnly)}</div>
              </button>
            `;
          }).join('')}
        </div>

        ${showSolution ? `
          <div class="explanation-box ${chosen === q.answer ? 'is-correct' : 'is-wrong'}">
            <div class="flex-between">
              <strong style="font-size:15px">${chosen === q.answer ? '✅ 回答正确！' : `❌ 回答错误 · 正确答案是 ${['A', 'B', 'C'][q.answer]}`}</strong>
              ${chosen !== q.answer ? `<span class="badge badge-danger">已自动收录至错题本</span>` : ''}
            </div>
            <p style="margin:8px 0 0;font-size:14px">${escapeHtml(getExplanationText(q, lang))}</p>
            ${q.keyRule ? `<div class="mnemonic-pill"><strong>💡 必背口诀 / 核心规则：</strong>${escapeHtml(q.keyRule)}</div>` : ''}
            ${q.vocab && q.vocab.length ? `
              <div class="vocab-chips">
                ${q.vocab.map((v) => `
                  <button class="vocab-chip" data-tts="${escapeHtml(v.en)}">🔊 <strong>${escapeHtml(v.en)}</strong> / <em>${escapeHtml(v.es)}</em> = ${escapeHtml(v.zh)}</button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="flex-between mt-16">
          <button class="btn" id="prevQBtn" ${session.idx === 0 ? 'disabled' : ''}>← 上一题</button>
          <span class="muted" style="font-size:12px">快捷键：<span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 选答案 · <span class="kbd">Enter</span> 下一题 · <span class="kbd">G</span> 标猜对</span>
          ${session.idx < session.questions.length - 1
            ? `<button class="btn btn-primary" id="nextQBtn">下一题 →</button>`
            : (isSprint
              ? `<button class="btn btn-success" id="finishSprintBtn">✅ 完成本轮冲刺</button>`
              : `<button class="btn btn-success" id="submitMockBtn2">📝 交卷评分</button>`)
          }
        </div>
      </div>
    `;

    hydrateCustomImage(q, rootContainer);

    rootContainer.querySelector('#quitQuizBtn').addEventListener('click', () => {
      clearTimer();
      const m = session.mode;
      session = null;
      render(rootContainer, m);
    });

    rootContainer.querySelector('#ttsEnQBtn')?.addEventListener('click', () => window.DGT_TTS.speak(q.q.en, 'en'));
    rootContainer.querySelector('#ttsEsQBtn')?.addEventListener('click', () => window.DGT_TTS.speak(q.q.es, 'es'));
    rootContainer.querySelector('#flagGuessBtn').addEventListener('click', () => {
      session.guessed[session.idx] = !session.guessed[session.idx];
      if (isSprint && isAnswered) {
        window.DGT_STORE.toggleGuessedFlag(q.id, q.errorCategory || 'rule');
        window.DGT_APP.refreshNavBadges();
      }
      renderStage();
    });

    rootContainer.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.opt)));
    });
    rootContainer.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => { session.idx = Number(btn.dataset.jump); renderStage(); });
    });
    rootContainer.querySelectorAll('.vocab-chip').forEach((btn) => {
      btn.addEventListener('click', () => window.DGT_TTS.speak(btn.dataset.tts, 'en'));
    });

    rootContainer.querySelector('#prevQBtn')?.addEventListener('click', () => { if (session.idx > 0) { session.idx--; renderStage(); } });
    rootContainer.querySelector('#nextQBtn')?.addEventListener('click', () => { if (session.idx < session.questions.length - 1) { session.idx++; renderStage(); } });
    rootContainer.querySelector('#finishSprintBtn')?.addEventListener('click', () => {
      const right = session.questions.filter((qq, i) => session.answers[i] === qq.answer).length;
      window.DGT_APP.toast(`冲刺完成！答对 ${right} / ${session.questions.length} 题`);
      session = null;
      render(rootContainer, 'sprint');
    });

    const onSubmitMock = () => {
      const unanswered = session.questions.length - Object.keys(session.answers).length;
      if (unanswered > 0 && !confirm(`还有 ${unanswered} 题未作答（未答算错），确定现在交卷吗？`)) return;
      finishMockExam();
    };
    rootContainer.querySelector('#submitMockBtn')?.addEventListener('click', onSubmitMock);
    rootContainer.querySelector('#submitMockBtn2')?.addEventListener('click', onSubmitMock);
  }

  function selectOption(optIndex) {
    if (!session || session.finished) return;
    const q = session.questions[session.idx];
    if (session.mode === 'sprint' && session.answers[session.idx] !== undefined) return;
    session.answers[session.idx] = optIndex;

    if (session.mode === 'sprint') {
      const ok = optIndex === q.answer;
      window.DGT_STORE.recordAnswer(q.id, ok, {
        guessedFlag: Boolean(session.guessed[session.idx]),
        errorCategory: q.errorCategory || 'rule',
        defaultCategory: q.errorCategory || 'rule'
      });
      window.DGT_APP.refreshNavBadges();
    }
    renderStage();
  }

  document.addEventListener('keydown', (e) => {
    if (!session || session.finished) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === '1' || k === 'a') selectOption(0);
    else if (k === '2' || k === 'b') selectOption(1);
    else if (k === '3' || k === 'c') selectOption(2);
    else if (k === 'g') {
      session.guessed[session.idx] = !session.guessed[session.idx];
      renderStage();
    } else if (k === 'enter' || k === 'arrowright') {
      if (session.idx < session.questions.length - 1) { session.idx++; renderStage(); }
    } else if (k === 'arrowleft') {
      if (session.idx > 0) { session.idx--; renderStage(); }
    }
  });

  function render(container, mode) {
    rootContainer = container;
    if (session && session.mode === mode && !session.finished) {
      renderStage();
      return;
    }
    if (session && session.mode !== mode) {
      clearTimer();
      session = null;
    }
    if (mode === 'mock') renderMockLobby(container);
    else renderSprintLobby(container);
  }

  function refreshLang() {
    if (!rootContainer) return;
    if (session && !session.finished) renderStage();
    else render(rootContainer, session ? session.mode : (document.querySelector('.nav-item.active')?.dataset.view === 'mock' ? 'mock' : 'sprint'));
  }

  return { render, startChapterSprint, startSpecialPack, startCustomList, refreshLang };
})();
