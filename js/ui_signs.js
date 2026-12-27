// Spanish DGT SVG Traffic Sign Atlas + Confusable Sign PK Arena + Quick Recognition Drill
window.DGT_UI_SIGNS = (function () {
  let activeTab = 'pk'; // 'pk' | 'atlas' | 'drill'
  let catFilter = 'all';
  let searchQuery = '';
  let drillState = null;

  const CAT_LABELS = {
    all: '全部标志',
    danger: '⚠️ 警告 P类',
    priority: '🛑 优先权',
    prohibition: '⛔ 禁止 R类',
    obligation: '🔵 强制/专用 蓝圈',
    indication: '🟦 指示 S类',
    roadworks: '🚧 施工黄牌',
    markings: '🛣️ 标线',
    vsignals: '🔦 V-16 / L牌'
  };

  function getSign(id) {
    return (window.DGT_DATA.SIGNS || []).find((s) => s.id === id);
  }

  function renderPK(body) {
    const pairs = window.DGT_DATA.SIGN_PK_PAIRS || [];
    body.innerHTML = `
      <div class="card mb-12">
        <h3 class="card-title">🔥 10 组西班牙驾考最致命「易混标志并排 PK」</h3>
        <p class="card-sub">完整收录参考仓库中多次看反的标志对（如公交站 vs 公交道、有/无栏杆铁道口、红圈最高 vs 蓝圈最低）</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${pairs.map((p, i) => {
          const L = getSign(p.leftId), R = getSign(p.rightId);
          if (!L || !R) return '';
          return `
            <div class="card">
              <div class="flex-between mb-12">
                <span class="badge badge-danger">PK #${i + 1}</span>
                <strong style="font-size:15.5px">${p.title}</strong>
                <span></span>
              </div>
              <div class="pk-arena">
                <div class="step-box" style="margin:0;text-align:center">
                  <div class="sign-svg-wrap" style="margin:0 auto">${L.svg}</div>
                  <div class="badge mt-12">${L.code}</div>
                  <div style="font-weight:800;margin-top:6px">${L.zh}</div>
                  <div class="muted" style="font-size:12px;margin-top:3px">${L.en}</div>
                  <div class="muted" style="font-size:12px"><em>${L.es}</em></div>
                </div>
                <div class="pk-vs">VS</div>
                <div class="step-box" style="margin:0;text-align:center">
                  <div class="sign-svg-wrap" style="margin:0 auto">${R.svg}</div>
                  <div class="badge mt-12">${R.code}</div>
                  <div style="font-weight:800;margin-top:6px">${R.zh}</div>
                  <div class="muted" style="font-size:12px;margin-top:3px">${R.en}</div>
                  <div class="muted" style="font-size:12px"><em>${R.es}</em></div>
                </div>
              </div>
              <div class="mnemonic-pill mt-12"><strong>⚡ 一眼秒分秘诀：</strong>${p.diff}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderAtlas(body) {
    const signs = (window.DGT_DATA.SIGNS || []).filter((s) => {
      if (catFilter !== 'all' && s.category !== catFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return `${s.code} ${s.en} ${s.es} ${s.zh} ${s.tip}`.toLowerCase().includes(q);
      }
      return true;
    });

    body.innerHTML = `
      <div class="card mb-12">
        <div class="flex-between">
          <div class="sim-pills" style="margin:0">
            ${Object.entries(CAT_LABELS).map(([k, lbl]) => `<button class="sim-pill ${catFilter === k ? 'active' : ''}" data-scat="${k}">${lbl}</button>`).join('')}
          </div>
          <input class="input" id="signSearchInput" style="max-width:240px" placeholder="搜索标志名/编号/关键词..." value="${searchQuery}" />
        </div>
      </div>
      <div class="signs-grid">
        ${signs.map((s) => `
          <div class="sign-card">
            <div class="sign-svg-wrap">${s.svg}</div>
            <span class="badge badge-primary">${s.code}</span>
            <div style="font-weight:800;font-size:14.5px">${s.zh}</div>
            <div class="muted" style="font-size:12px">${s.en}</div>
            <div class="muted" style="font-size:12px"><em>${s.es}</em></div>
            <p style="font-size:12px;color:var(--text-muted);background:var(--surface-2);padding:8px;border-radius:8px;margin:4px 0 0;text-align:left;width:100%">${s.tip}</p>
            <div class="flex-row" style="margin-top:auto">
              <button class="btn btn-sm sign-tts-btn" data-lang="en" data-txt="${s.en.replace(/"/g, '&quot;')}">🔊 EN</button>
              <button class="btn btn-sm sign-tts-btn" data-lang="es" data-txt="${s.es.replace(/"/g, '&quot;')}">🔊 ES</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    body.querySelectorAll('[data-scat]').forEach((b) => b.addEventListener('click', () => { catFilter = b.dataset.scat; renderAtlas(body); }));
    body.querySelector('#signSearchInput')?.addEventListener('input', (e) => { searchQuery = e.target.value; renderAtlas(body); });
    body.querySelectorAll('.sign-tts-btn').forEach((b) => b.addEventListener('click', () => window.DGT_TTS.speak(b.dataset.txt, b.dataset.lang)));
  }

  function startDrill(body) {
    const pool = [...window.DGT_DATA.SIGNS].sort(() => Math.random() - 0.5).slice(0, 10);
    drillState = { pool, idx: 0, score: 0, answered: null };
    renderDrill(body);
  }

  function renderDrill(body) {
    if (!drillState) { startDrill(body); return; }
    if (drillState.idx >= drillState.pool.length) {
      body.innerHTML = `
        <div class="card quiz-card" style="text-align:center;padding:30px">
          <div style="font-size:44px">${drillState.score >= 9 ? '🏆' : '🚦'}</div>
          <h2>标志速认完成：${drillState.score} / ${drillState.pool.length}</h2>
          <p class="muted">图形反应越快，正式考试看图题越稳！</p>
          <button class="btn btn-primary mt-12" id="restartSignDrill">再来一轮 10 题速认</button>
        </div>
      `;
      body.querySelector('#restartSignDrill').addEventListener('click', () => startDrill(body));
      return;
    }

    const cur = drillState.pool[drillState.idx];
    if (!drillState.choices) {
      const distractors = window.DGT_DATA.SIGNS.filter((s) => s.id !== cur.id).sort(() => Math.random() - 0.5).slice(0, 2);
      drillState.choices = [cur, ...distractors].sort(() => Math.random() - 0.5);
    }
    const lang = window.DGT_STORE.getState().settings.lang || 'en';

    body.innerHTML = `
      <div class="card quiz-card">
        <div class="flex-between mb-12">
          <span class="badge badge-primary">标志速认 ${drillState.idx + 1} / ${drillState.pool.length}</span>
          <span class="badge badge-success">当前得分：${drillState.score}</span>
        </div>
        <div class="quiz-sign-box" style="padding:24px">${cur.svg}</div>
        <div class="options-list">
          ${drillState.choices.map((ch, i) => {
            let cls = 'option-btn';
            if (drillState.answered !== null) {
              if (ch.id === cur.id) cls += ' correct';
              else if (i === drillState.answered) cls += ' wrong';
            }
            const mainTxt = lang === 'es' ? ch.es : ch.en;
            return `
              <button class="${cls}" data-ci="${i}" ${drillState.answered !== null ? 'disabled' : ''}>
                <span class="option-letter">${['A', 'B', 'C'][i]}</span>
                <div class="option-texts">
                  <div class="option-main">${mainTxt}</div>
                  <div class="option-zh">${ch.zh} (${ch.code})</div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
        ${drillState.answered !== null ? `
          <div class="explanation-box ${drillState.choices[drillState.answered].id === cur.id ? 'is-correct' : 'is-wrong'}">
            <strong>${cur.code} · ${cur.zh}</strong>
            <p style="margin:6px 0 0;font-size:13.5px">${cur.tip}</p>
          </div>
          <div style="text-align:right" class="mt-12">
            <button class="btn btn-primary" id="nextSignDrillBtn">下一题 →</button>
          </div>
        ` : ''}
      </div>
    `;

    body.querySelectorAll('[data-ci]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.ci);
        drillState.answered = i;
        if (drillState.choices[i].id === cur.id) drillState.score++;
        renderDrill(body);
      });
    });
    body.querySelector('#nextSignDrillBtn')?.addEventListener('click', () => {
      drillState.idx++;
      drillState.answered = null;
      drillState.choices = null;
      renderDrill(body);
    });
  }

  function render(container) {
    container.innerHTML = `
      <div class="tabs">
        <button class="tab-btn ${activeTab === 'pk' ? 'active' : ''}" data-st="pk">🔥 易混标志并排 PK (10组)</button>
        <button class="tab-btn ${activeTab === 'atlas' ? 'active' : ''}" data-st="atlas">🚦 官方 SVG 标志全图鉴</button>
        <button class="tab-btn ${activeTab === 'drill' ? 'active' : ''}" data-st="drill">🎯 标志 10 题速认训练</button>
      </div>
      <div id="signsBody"></div>
    `;
    container.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => { activeTab = b.dataset.st; render(container); }));
    const body = container.querySelector('#signsBody');
    if (activeTab === 'pk') renderPK(body);
    else if (activeTab === 'atlas') renderAtlas(body);
    else renderDrill(body);
  }

  return { render };
})();
