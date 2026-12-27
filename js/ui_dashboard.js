// Dashboard View: KPIs, Bayesian Pass Probability Curve, Mock Trend SVG, 6 Error Categories
window.DGT_UI_DASHBOARD = (function () {
  function renderBayesianSvg(curve, pMean, ciLow, ciHigh) {
    const W = 460, H = 170, padL = 32, padR = 14, padT = 30, padB = 26;
    const maxPdf = Math.max(...curve.map((pt) => pt.pdf), 1);
    const xMap = (p) => padL + (Math.min(0.5, Math.max(0, p)) / 0.5) * (W - padL - padR);
    const yMap = (pdf) => H - padB - (pdf / maxPdf) * (H - padT - padB);

    const points = curve.map((pt) => `${xMap(pt.p).toFixed(1)},${yMap(pt.pdf).toFixed(1)}`).join(' ');
    const areaPoints = `${xMap(0).toFixed(1)},${(H - padB).toFixed(1)} ${points} ${xMap(0.5).toFixed(1)},${(H - padB).toFixed(1)}`;
    const passX = xMap(0.1); // 3 / 30 = 10% target error rate
    const meanX = xMap(pMean);
    const meanLabelX = Math.min(W - 92, Math.max(padL + 115, meanX));

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
        <defs>
          <linearGradient id="bayesGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b5ed7" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#0b5ed7" stop-opacity="0.03"/>
          </linearGradient>
        </defs>
        <!-- Top clean annotation bar (zero overlap with bell curve) -->
        <text x="${padL}" y="14" font-size="10.5" font-weight="700" fill="#15803d">▪ 及格线 ≤10% (≤3错)</text>
        <text x="${W - padR}" y="14" text-anchor="end" font-size="10.5" font-weight="700" fill="#d97706">▪ 当前均错率 ${(pMean * 100).toFixed(1)}%</text>

        <!-- Pass zone highlight (error rate <= 10%) -->
        <rect x="${padL}" y="${padT}" width="${passX - padL}" height="${H - padT - padB}" fill="rgba(21,128,61,0.10)"/>
        <line x1="${passX}" y1="${padT - 4}" x2="${passX}" y2="${H - padB}" stroke="#15803d" stroke-width="2" stroke-dasharray="4 3"/>

        <!-- Posterior PDF Curve -->
        <polygon points="${areaPoints}" fill="url(#bayesGrad)"/>
        <polyline points="${points}" fill="none" stroke="#0b5ed7" stroke-width="2.5"/>

        <!-- Mean vertical marker -->
        <line x1="${meanX}" y1="${padT - 4}" x2="${meanX}" y2="${H - padB}" stroke="#d97706" stroke-width="2"/>
        <circle cx="${meanX}" cy="${padT - 4}" r="3.2" fill="#d97706"/>

        <!-- X-axis -->
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.25"/>
        ${[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((tick) => `
          <text x="${xMap(tick)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">${Math.round(tick * 100)}%</text>
        `).join('')}
      </svg>
    `;
  }

  function renderTrendSvg(mockHistory) {
    const recent = mockHistory.slice(-12);
    const W = 460, H = 155, padL = 32, padR = 16, padT = 16, padB = 26;
    const maxErr = Math.max(8, ...recent.map((m) => m.errors));
    const xStep = recent.length > 1 ? (W - padL - padR) / (recent.length - 1) : 0;
    const xMap = (i) => (recent.length === 1 ? (padL + W - padR) / 2 : padL + i * xStep);
    const yMap = (e) => H - padB - (e / maxErr) * (H - padT - padB);
    const passY = yMap(3);

    const poly = recent.map((m, i) => `${xMap(i).toFixed(1)},${yMap(m.errors).toFixed(1)}`).join(' ');
    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
        <rect x="${padL}" y="${passY}" width="${W - padL - padR}" height="${H - padB - passY}" fill="rgba(21,128,61,0.09)"/>
        <line x1="${padL}" y1="${passY}" x2="${W - padR}" y2="${passY}" stroke="#15803d" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="${W - padR - 4}" y="${passY - 4}" text-anchor="end" font-size="10" font-weight="700" fill="#15803d">通过线 (≤3错)</text>
        ${recent.length > 1 ? `<polyline points="${poly}" fill="none" stroke="#0b5ed7" stroke-width="2.5"/>` : ''}
        ${recent.map((m, i) => {
          const cx = xMap(i), cy = yMap(m.errors);
          const col = m.errors <= 3 ? '#15803d' : '#d92d20';
          return `
            <circle cx="${cx}" cy="${cy}" r="4.5" fill="${col}" stroke="#fff" stroke-width="1.5"/>
            <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${col}">${m.errors}</text>
            <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6">#${mockHistory.length - recent.length + i + 1}</text>
          `;
        }).join('')}
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="currentColor" stroke-opacity="0.25"/>
      </svg>
    `;
  }

  function render(container) {
    const store = window.DGT_STORE;
    const state = store.getState();
    const allQ = store.getAllQuestions();
    const practicedIds = Object.keys(state.progress);
    const masteredCount = practicedIds.filter((id) => state.progress[id].wrongCount === 0 && !state.progress[id].guessedFlag).length;
    const mistakes = store.getMistakeList();
    const dueCount = store.getDueReviewCount();
    const streak = store.getStudyStreak();

    const errorsArr = state.mockHistory.map((m) => m.errors);
    const statEval = window.DGT_STATS.evaluate(errorsArr);
    const hasDemo = state.mockHistory.some((m) => m.isDemo);

    // Count 6 error categories from current mistakes + mock breakdowns
    const catCounts = { sign: 0, english: 0, rule: 0, trap: 0, order: 0, number: 0 };
    mistakes.forEach(({ record }) => {
      const c = record.errorCategory || 'rule';
      if (catCounts[c] !== undefined) catCounts[c] += Math.max(1, record.wrongCount);
    });
    const maxCat = Math.max(1, ...Object.values(catCounts));

    container.innerHTML = `
      <div class="grid-4">
        <div class="kpi-card">
          <span class="kpi-label">贝叶斯综合通过率</span>
          <span class="kpi-value" style="color:${statEval ? `var(--${statEval.tone})` : 'var(--primary)'}">
            ${statEval ? `${(statEval.combined * 100).toFixed(1)}%` : '--'}
          </span>
          <span class="kpi-meta">${statEval ? `基于 ${statEval.nTests} 次 30 题模拟考` : '完成 1 次全真模拟考即可预测'}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">题库覆盖进度</span>
          <span class="kpi-value">${practicedIds.length} <span style="font-size:15px;color:var(--text-subtle)">/ ${allQ.length}</span></span>
          <span class="kpi-meta">一次做对掌握 ${masteredCount} 题 · 含 59 道经典陷阱</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">待复习错题 (SM-2)</span>
          <span class="kpi-value" style="color:${dueCount > 0 ? 'var(--danger)' : 'var(--success)'}">${dueCount}</span>
          <span class="kpi-meta">错题本累计 ${mistakes.length} 题（含猜对标星）</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">连续学习打卡</span>
          <span class="kpi-value">${streak} <span style="font-size:15px">天</span></span>
          <span class="kpi-meta">今日已刷 ${state.dailyActivity[new Date().toISOString().slice(0, 10)] || 0} 题</span>
        </div>
      </div>

      <!-- Quick Action Hero Strip -->
      <div class="card mt-16">
        <div class="flex-between">
          <div>
            <h2 class="card-title">🚀 快速开始今日备考</h2>
            <p class="card-sub">结合参考仓库高频错题与 DGT 2026 官方大纲，建议每天「1 套 30 题模拟考 + 消灭到期错题 + 1 章教材精读」</p>
          </div>
          <div class="flex-row">
            <button class="btn btn-primary" id="dashGoMock">📝 30题全真模拟考</button>
            <button class="btn btn-soft" id="dashGoRef59">🔥 刷参考仓库 59 道陷阱题</button>
            <button class="btn" id="dashGoMistakes">🎯 间隔复习错题 (${dueCount})</button>
            <button class="btn" id="dashGoLab">⚡ 限速/酒精互动实验室</button>
          </div>
        </div>
      </div>

      <!-- Bayesian Pass Probability + Trend Charts -->
      <div class="grid-2 mt-16">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📈 贝叶斯通过概率预测</h3>
              <p class="card-sub">移植自 tensam/driving-test-notes · Beta-Binomial 后验预测模型</p>
            </div>
            ${hasDemo
              ? `<button class="btn btn-sm" id="dashClearDemoBtn">清除演示数据</button>`
              : (state.mockHistory.length === 0 ? `<button class="btn btn-sm btn-soft" id="dashLoadDemoBtn">载入10套演示预览</button>` : '')
            }
          </div>
          ${statEval ? `
            ${renderBayesianSvg(statEval.bayes.curve, statEval.bayes.pMean, statEval.bayes.ciLow, statEval.bayes.ciHigh)}
            <div class="grid-3 mt-12" style="gap:8px">
              <div class="step-box" style="margin:0;padding:10px">
                <div class="kpi-label">贝叶斯预测</div>
                <div style="font-size:18px;font-weight:800;color:var(--primary)">${(statEval.bayes.passProb * 100).toFixed(1)}%</div>
                <div class="muted" style="font-size:11px">Beta(${statEval.bayes.alpha}, ${statEval.bayes.beta})</div>
              </div>
              <div class="step-box" style="margin:0;padding:10px">
                <div class="kpi-label">频率学派</div>
                <div style="font-size:18px;font-weight:800">${(statEval.freq.passProb * 100).toFixed(1)}%</div>
                <div class="muted" style="font-size:11px">均错 ${statEval.freq.meanErrors.toFixed(1)} 题</div>
              </div>
              <div class="step-box" style="margin:0;padding:10px">
                <div class="kpi-label">走势判断</div>
                <div style="font-size:15px;font-weight:800">${statEval.trend.label}</div>
                <div class="muted" style="font-size:11px">95% CI: ${(statEval.bayes.ciLow * 100).toFixed(0)}–${(statEval.bayes.ciHigh * 100).toFixed(0)}%</div>
              </div>
            </div>
            <div class="mnemonic-pill mt-12"><strong>备考诊断：</strong>${statEval.verdict}</div>
          ` : `
            <div style="padding:24px 10px;text-align:center">
              <div style="font-size:34px">📊</div>
              <p style="font-weight:700;margin:6px 0">暂无模拟考试成绩记录</p>
              <p class="muted" style="font-size:13px;margin:0 0 12px">完成至少 1 次「30题全真模拟考」后，系统将自动计算 Beta-Binomial 贝叶斯通过率与可信区间。你也可以先载入参考仓库的 10 套记录体验图表效果。</p>
              <button class="btn btn-soft btn-sm" id="dashLoadDemoBtn2">✨ 载入 10 套演示数据预览图表</button>
            </div>
          `}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📉 模拟考错题趋势 &amp; 6大错因分布</h3>
              <p class="card-sub">追踪每次 30 题模考错题数（绿色区 ≤3 错即通过）</p>
            </div>
          </div>
          ${state.mockHistory.length > 0 ? renderTrendSvg(state.mockHistory) : '<p class="muted" style="font-size:13px;margin:0 0 14px">完成模考后将在此绘制每次错题走势曲线。</p>'}

          <div class="mt-12">
            <div class="kpi-label mb-12">6 大错因画像（点击直接刷该类错题）</div>
            ${Object.entries(store.ERROR_CATEGORIES).map(([key, meta]) => {
              const count = catCounts[key] || 0;
              const pct = Math.round((count / maxCat) * 100);
              return `
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;cursor:pointer" class="dash-cat-row" data-cat="${key}">
                  <span style="width:94px;font-size:12.5px;font-weight:700">${meta.icon} ${meta.label}</span>
                  <div class="progress-track" style="flex:1;height:8px">
                    <div class="progress-fill" style="width:${count ? Math.max(8, pct) : 0}%;background:${meta.color}"></div>
                  </div>
                  <span style="width:36px;text-align:right;font-size:12px;font-weight:800">${count}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- 2025-2026 DGT Reform Highlight Banner -->
      <div class="card mt-16">
        <div class="card-header">
          <h3 class="card-title">🆕 2025–2026 西班牙 DGT 考纲最新法规核验</h3>
          <button class="btn btn-sm btn-soft" id="dashGo2026">⚡ 专项刷 2026 新规题</button>
        </div>
        <div class="grid-3">
          <div class="step-box" style="margin:0">
            <strong>🔦 V-16 联网警示灯（2026.1.1 强制）</strong>
            <p class="muted" style="font-size:12.5px;margin:6px 0 0">传统三角警示牌已退出强制，必须配备联网 DGT 3.0 定位的 V-16 应急灯，故障时无需下车直接吸附车顶。</p>
          </div>
          <div class="step-box" style="margin:0">
            <strong>🚴 超自行车降速新规（2026.10 生效）</strong>
            <p class="muted" style="font-size:12.5px;margin:6px 0 0">城外超越自行车必须比最高限速至少降 20 km/h + 保持 ≥1.5m 横向距（多车道完整变道）；城区同道跟车 ≥5m。</p>
          </div>
          <div class="step-box" style="margin:0">
            <strong>🍷 酒精限值最新现状（0.2 提案已否决）</strong>
            <p class="muted" style="font-size:12.5px;margin:6px 0 0">国会已否决降为 0.2 g/l 提案，现行仍为：普通 0.5 g/l (0.25 呼气)、新手(<2年)/职业 0.3 g/l (0.15 呼气)、未成年 0.0。</p>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#dashGoMock')?.addEventListener('click', () => window.DGT_APP.navigate('mock'));
    container.querySelector('#dashGoRef59')?.addEventListener('click', () => {
      window.DGT_APP.navigate('sprint');
      setTimeout(() => window.DGT_UI_QUIZ.startSpecialPack('ref59'), 30);
    });
    container.querySelector('#dashGo2026')?.addEventListener('click', () => {
      window.DGT_APP.navigate('sprint');
      setTimeout(() => window.DGT_UI_QUIZ.startSpecialPack('dgt2026'), 30);
    });
    container.querySelector('#dashGoMistakes')?.addEventListener('click', () => window.DGT_APP.navigate('mistakes'));
    container.querySelector('#dashGoLab')?.addEventListener('click', () => window.DGT_APP.navigate('textbook'));

    const loadDemo = () => { store.loadReferenceDemoHistory(); render(container); window.DGT_APP.refreshNavBadges(); window.DGT_APP.toast('已载入 10 套演示模拟考数据，可随时一键清除'); };
    container.querySelector('#dashLoadDemoBtn')?.addEventListener('click', loadDemo);
    container.querySelector('#dashLoadDemoBtn2')?.addEventListener('click', loadDemo);
    container.querySelector('#dashClearDemoBtn')?.addEventListener('click', () => {
      store.clearDemoHistory(); render(container); window.DGT_APP.refreshNavBadges(); window.DGT_APP.toast('已清除演示数据');
    });

    container.querySelectorAll('.dash-cat-row').forEach((row) => {
      row.addEventListener('click', () => {
        window.DGT_APP.navigate('mistakes');
        setTimeout(() => window.DGT_UI_MISTAKES.filterByCategory(row.dataset.cat), 30);
      });
    });
  }

  return { render };
})();
