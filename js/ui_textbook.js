// 17-Chapter Expandable Interactive Textbook + Visual Rules Lab (Speed Limit Simulator & Alcohol/ITV Calculator)
window.DGT_UI_TEXTBOOK = (function () {
  let activeTab = 'chapters'; // 'chapters' | 'speedLab' | 'calcLab'
  let expandedChapters = new Set([1]); // Chapter 1 pre-expanded so user immediately sees rich textbook content!
  let searchFilter = '';
  let simRoad = 'motorway';
  let simVeh = 'car';
  let alcType = 'general';

  const ROADS = [
    { id: 'motorway', label: '高速 Autopista/Autovía' },
    { id: 'conv', label: '普通公路 Convencional' },
    { id: 'urban2', label: '城区 ≥2车道 (不含公交道)' },
    { id: 'urban1', label: '城区单车道' },
    { id: 'urban20', label: '共面平台 / S-47 共存区' },
    { id: 'urban10', label: 'S-28 休闲游戏区 (2025新规)' },
    { id: 'urbanHw', label: '城内高速 (Built-up)' },
    { id: 'unpaved', label: '非铺装土路' }
  ];

  const VEHICLES = [
    { id: 'car', label: '🚗 私家车 / ≤3.5t房车' },
    { id: 'moto', label: '🏍️ 摩托车 (含125cc)' },
    { id: 'bus', label: '🚌 大巴 / 小车改装货车' },
    { id: 'truck', label: '🚚 卡车 / 带拖车汽车' },
    { id: 'moped', label: '🛵 轻便摩托 (≤50cc)' }
  ];

  function lookupSpeed(road, veh) {
    if (veh === 'moped') {
      if (road === 'motorway' || road === 'urbanHw') {
        return { max: '禁入', min: '--', note: '轻便摩托车（ciclomotor ≤50cc）法律上不算机动车，禁止驶入高速公路与快速公路！' };
      }
      const cap = road === 'urban10' ? 10 : road === 'urban20' ? 20 : road === 'urban1' || road === 'unpaved' ? 30 : 45;
      return { max: cap, min: Math.floor(cap / 2), note: '轻便摩托车在任何允许道路上均不得超过 45 km/h，有可通行路肩时须靠右走路肩。' };
    }
    const table = {
      motorway: { car: [120, 60], moto: [120, 60], bus: [100, 60], truck: [90, 60] },
      conv:     { car: [90, 45],  moto: [90, 45],  bus: [90, 45],  truck: [80, 40] },
      urban2:   { car: [50, 25],  moto: [50, 25],  bus: [50, 25],  truck: [50, 25] },
      urban1:   { car: [30, 15],  moto: [30, 15],  bus: [30, 15],  truck: [30, 15] },
      urban20:  { car: [20, 10],  moto: [20, 10],  bus: [20, 10],  truck: [20, 10] },
      urban10:  { car: [10, 5],   moto: [10, 5],   bus: [10, 5],   truck: [10, 5] },
      urbanHw:  { car: [80, 40],  moto: [80, 40],  bus: [80, 40],  truck: [80, 40] },
      unpaved:  { car: [30, 15],  moto: [30, 15],  bus: [30, 15],  truck: [30, 15] }
    };
    const [max, min] = table[road][veh];
    const notes = {
      motorway: '高速所有车型最低限速统一 60 km/h！125cc 摩托与私家车同样 120；大巴有站立乘客或无安全带时全城外限 80；卡车和所有带拖车车辆最高 90（超车也不得超速）。',
      conv: '普通公路超车 +20 km/h 特权已废除！仅双向有物理隔离带且立牌明示时，私家车/摩托才可提至 100；大巴有站立乘客或无安全带时限 80。',
      urban2: '每方向 ≥2 条普通车道限速 50 km/h。高频陷阱：公交专用道（BUS lane）不计入车道数！',
      urban1: '每方向仅 1 条车道（如 2 车道里 1 条是公交道）一律限速 30 km/h。',
      urban20: '人车同一平面或 S-47 共存区（Zona de coexistencia，禁游戏运动）限速 20 km/h，行人优先。',
      urban10: 'RD 465/2025 新规：S-28 已更名为休闲游戏区（Zona de estancia y juego），最高限速下调至 10 km/h，行人绝对优先且允许游戏运动！',
      urbanHw: '高频陷阱！高速公路进入城区（motorway in built-up areas）无标志时默认降至 80 km/h，绝不是 120！',
      unpaved: '所有未铺装道路（vía sin pavimentar）通用最高限速 30 km/h。'
    };
    return { max, min, note: notes[road] };
  }

  function renderSpeedLab(container) {
    const res = lookupSpeed(simRoad, simVeh);
    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">⚡ 交互式「道路 × 车型」限速模拟器</h3>
            <p class="card-sub">点选任意道路与车型，即时生成西班牙 DGT 最高/最低速度标志与高频考试陷阱提醒</p>
          </div>
        </div>

        <div class="form-label mb-12">1. 选择道路类型</div>
        <div class="sim-pills">
          ${ROADS.map((r) => `<button class="sim-pill ${simRoad === r.id ? 'active' : ''}" data-road="${r.id}">${r.label}</button>`).join('')}
        </div>

        <div class="form-label mb-12 mt-12">2. 选择车辆类型</div>
        <div class="sim-pills">
          ${VEHICLES.map((v) => `<button class="sim-pill ${simVeh === v.id ? 'active' : ''}" data-veh="${v.id}">${v.label}</button>`).join('')}
        </div>

        <div class="step-box mt-16" style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">
          <div class="speed-dial">
            <span class="speed-dial-num" style="font-size:${typeof res.max === 'string' ? '24px' : '34px'}">${res.max}</span>
            <span class="speed-dial-unit">${typeof res.max === 'number' ? '最高 km/h' : 'PROHIBIDO'}</span>
          </div>
          <div class="speed-dial min-dial">
            <span class="speed-dial-num">${res.min}</span>
            <span class="speed-dial-unit">最低 km/h</span>
          </div>
          <div style="flex:1;min-width:220px">
            <div style="font-weight:800;font-size:15px;margin-bottom:6px">📌 DGT 考点精解</div>
            <p style="margin:0;font-size:13.5px;color:var(--text-muted)">${res.note}</p>
            <div class="mnemonic-pill mt-12">口诀：城内 S-28(10) / 共面S-47(20) / 单道30 / 双道50 / 城内高速80 · 城外普通 90/80 · 高速 120/100/90（高速最低一律 60）</div>
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-road]').forEach((b) => b.addEventListener('click', () => { simRoad = b.dataset.road; renderSpeedLab(container); }));
    container.querySelectorAll('[data-veh]').forEach((b) => b.addEventListener('click', () => { simVeh = b.dataset.veh; renderSpeedLab(container); }));
  }

  function renderCalcLab(container) {
    const alcMap = {
      general: { title: '普通驾驶员（首本驾照 ≥2 年）& 成年自行车骑手', blood: '0.5 g/l', air: '0.25 mg/l', note: '2026 核验：0.2 g/l 提案已在国会内政委员会以 19:18 否决，未在 BOE 生效。超标首测后交警必须等 ≥10 分钟做二次复测；呼气 >0.60 mg/l 构成刑法犯罪！' },
      novel:   { title: '新手驾驶员（首本驾照 Permiso <2 年，增驾不重置！）', blood: '0.3 g/l', air: '0.15 mg/l', note: '高频陷阱：拿 A2 满 1 年后再考 B 照，新手酒精期只剩 1 年（先持 Licencia 许可不免除 B 照新手期）！L 牌只需贴 1 年，别和酒精 2 年混淆。' },
      pro:     { title: '职业司机（客运、校车、>3.5t 货运、危化品、急救车）', blood: '0.3 g/l', air: '0.15 mg/l', note: '执行职业运输任务期间始终执行 0.3 g/l / 0.15 mg/l 严格标准。' },
      minor:   { title: '未成年人（<18 岁，任何车辆含轻便摩托/单车/VMP）', blood: '0.0 g/l', air: '0.00 mg/l', note: '绝对零容忍！只要未满 18 周岁上路，血液和呼气均必须为 0.0。' }
    };
    const cur = alcMap[alcType];

    container.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">🍷 酒精限值速查器（2026 最新）</h3>
          <p class="card-sub mb-12">点击切换身份，牢记血液数值永远是呼气数值的 2 倍</p>
          <div class="sim-pills">
            <button class="sim-pill ${alcType === 'general' ? 'active' : ''}" data-alc="general">普通司机 / 自行车</button>
            <button class="sim-pill ${alcType === 'novel' ? 'active' : ''}" data-alc="novel">新手 (&lt;2年)</button>
            <button class="sim-pill ${alcType === 'pro' ? 'active' : ''}" data-alc="pro">职业司机</button>
            <button class="sim-pill ${alcType === 'minor' ? 'active' : ''}" data-alc="minor">未成年 (&lt;18岁)</button>
          </div>
          <div class="step-box">
            <div style="font-weight:800;margin-bottom:10px">${cur.title}</div>
            <div class="grid-2" style="gap:10px">
              <div style="background:var(--surface);padding:12px;border-radius:10px;border:1px solid var(--border);text-align:center">
                <div class="kpi-label">血液上限 (BAC)</div>
                <div style="font-size:26px;font-weight:900;color:var(--danger)">${cur.blood}</div>
              </div>
              <div style="background:var(--surface);padding:12px;border-radius:10px;border:1px solid var(--border);text-align:center">
                <div class="kpi-label">呼气上限 (Air)</div>
                <div style="font-size:26px;font-weight:900;color:var(--primary)">${cur.air}</div>
              </div>
            </div>
            <p class="muted mt-12" style="font-size:13px;margin-bottom:0">${cur.note}</p>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">🛠️ ITV 年检周期 &amp; 扣分速查表</h3>
          <table class="data-table mt-12">
            <thead><tr><th>车型</th><th>首次免检</th><th>后续频率</th></tr></thead>
            <tbody>
              <tr><td><strong>私家车 / 自行房车</strong></td><td>4 年</td><td>4–10年每2年；&gt;10年每年</td></tr>
              <tr><td><strong>两轮轻便摩托 (L1e, ≤50cc)</strong></td><td>3 年</td><td>每 2 年（三轮/轻四轮 4 年免）</td></tr>
              <tr><td><strong>摩托车 (&gt;50cc)</strong></td><td>4 年</td><td>每 2 年</td></tr>
              <tr><td><strong>轻货车 (≤3,500kg)</strong></td><td>2 年</td><td>2–6每2年；6–10每年；&gt;10半年</td></tr>
              <tr><td><strong>O1 轻型挂车 (≤750kg)</strong></td><td>免独立检</td><td>无需独立 ITV</td></tr>
              <tr><td><strong>普通 O2 挂车 (非房车)</strong></td><td>无免检期</td><td>前 10 年每年；&gt;10 年每半年</td></tr>
              <tr><td><strong>O2 拖挂房车 (750–3500kg)</strong></td><td><strong>6 年免检</strong></td><td>每 2 年（高频冷门题！）</td></tr>
            </tbody>
          </table>
          <div class="mnemonic-pill mt-12">
            <strong>扣分红线：</strong>手持手机/严重酒毒驾/逆行/扔烟头/危险超单车 = <strong>-6分</strong>；闯红灯/不停STOP/不系安全带/无安全座椅/未保持安全车距 = <strong>-4分</strong>；没买保险(罚+扣车)/ITV过期(罚€200) = <strong>不扣驾驶分！</strong>
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-alc]').forEach((b) => b.addEventListener('click', () => { alcType = b.dataset.alc; renderCalcLab(container); }));
  }

  function renderEmbeddedSigns(signIds) {
    if (!signIds || !signIds.length) return '';
    const allSigns = window.DGT_DATA.SIGNS || [];
    const items = signIds.map((id) => allSigns.find((s) => s.id === id)).filter(Boolean);
    if (!items.length) return '';
    return `
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin:10px 0">
        ${items.map((s) => `
          <div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:var(--surface);border:1px solid var(--border);max-width:250px">
            <div class="tb-inline-sign" style="width:50px;height:50px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${s.svg}</div>
            <div style="font-size:12px;line-height:1.3">
              <strong>${s.code}</strong><br/>
              <span>${s.zh}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderSectionHtml(sec) {
    let html = `<div class="step-box" style="margin:12px 0 0">`;
    html += `<div style="font-weight:800;font-size:15px;color:var(--primary);margin-bottom:8px">${sec.title}</div>`;
    if (sec.signIds) html += renderEmbeddedSigns(sec.signIds);
    if (sec.bullets && sec.bullets.length) {
      html += `<ul style="margin:6px 0 8px;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:13.8px">`;
      sec.bullets.forEach((b) => { html += `<li>${b}</li>`; });
      html += `</ul>`;
    }
    if (sec.table) {
      html += `<div style="overflow-x:auto;margin-top:8px"><table class="data-table"><thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>`;
      sec.table.rows.forEach((row) => {
        html += `<tr>${row.map((cell, ci) => `<td style="white-space:pre-line">${ci === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`;
      });
      html += `</tbody></table></div>`;
    }
    if (sec.trap) {
      html += `<div class="explanation-box is-wrong" style="margin-top:10px;padding:10px 12px;font-size:13px"><strong>⚠️ 高频考试避坑：</strong>${sec.trap}</div>`;
    }
    html += `</div>`;
    return html;
  }

  function renderChapters(container) {
    const chapters = window.DGT_DATA.CHAPTERS || [];
    const allQ = window.DGT_STORE.getAllQuestions();
    const prog = window.DGT_STORE.getState().progress;

    const qLower = searchFilter.trim().toLowerCase();
    const filtered = chapters.filter((ch) => {
      if (!qLower) return true;
      const hay = [
        ch.zh, ch.en, ch.es, ch.summary, ch.mnemonic,
        ...(ch.sections || []).map((s) => `${s.title} ${(s.bullets || []).join(' ')} ${s.trap || ''}`)
      ].join(' ').toLowerCase();
      return hay.includes(qLower);
    });

    container.innerHTML = `
      <div class="card mb-16">
        <div class="flex-between">
          <div>
            <h2 class="card-title">📘 西班牙 DGT Permiso B 17章完整图文教材</h2>
            <p class="card-sub">融合你上传的 281 页中西双语课件与 2025–2026 DGT 官方新规 · 点击任意章节标题即可原地展开/收起完整精讲与表格</p>
          </div>
          <div class="flex-row">
            <input class="input" id="tbSearchInput" style="width:210px" placeholder="搜知识点，如 V-16 / 拖车 / 雾灯..." value="${searchFilter.replace(/"/g, '&quot;')}" />
            <button class="btn btn-sm btn-soft" id="expandAllChBtn">📂 全部展开</button>
            <button class="btn btn-sm" id="collapseAllChBtn">📁 全部收起</button>
          </div>
        </div>
        <!-- Quick Jump Pills for 1..17 -->
        <div class="sim-pills mt-12" style="margin-bottom:0">
          ${chapters.map((c) => `
            <button class="sim-pill ${expandedChapters.has(c.id) ? 'active' : ''}" data-jumpch="${c.id}" style="padding:5px 9px;font-size:12px">Ch.${c.id} ${c.zh.slice(0, 4)}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px">
        ${filtered.map((ch) => {
          const isOpen = expandedChapters.has(ch.id) || Boolean(qLower);
          const chQs = allQ.filter((q) => q.chapter === ch.id);
          const done = chQs.filter((q) => prog[q.id]).length;
          const pct = chQs.length ? Math.round((done / chQs.length) * 100) : 0;

          return `
            <div class="card" id="tb-ch-${ch.id}" style="padding:0;overflow:hidden">
              <div class="tb-acc-header" data-togglech="${ch.id}" style="padding:16px 20px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:${isOpen ? 'var(--primary-soft)' : 'var(--surface)'};transition:background 0.15s">
                <div style="flex:1;min-width:220px">
                  <div class="flex-row" style="margin-bottom:4px">
                    <span class="badge badge-primary">第 ${ch.id} 章 · ${ch.page}</span>
                    <span class="badge">${ch.badge}</span>
                    <span class="badge badge-success">配套真题 ${chQs.length} 题（已刷 ${done}）</span>
                  </div>
                  <div style="font-size:17px;font-weight:800">${ch.zh}</div>
                  <div class="muted" style="font-size:12.5px">${ch.en} · <em>${ch.es}</em></div>
                </div>
                <div class="flex-row">
                  <button class="btn btn-sm btn-primary tb-sprint-btn" data-spch="${ch.id}" title="直接刷本章全部真题">⚡ 刷本章 (${chQs.length}题)</button>
                  <button class="btn btn-sm tb-toggle-pill" data-togglech="${ch.id}">
                    ${isOpen ? '▲ 收起正文' : '▼ 展开完整教材'}
                  </button>
                </div>
              </div>

              ${isOpen ? `
                <div style="padding:16px 20px 20px;border-top:1px solid var(--border)">
                  <div class="flex-between mb-12">
                    <p style="margin:0;font-size:14px;color:var(--text-muted);flex:1">${ch.summary}</p>
                    <div class="flex-row" style="margin-left:10px">
                      <button class="btn btn-sm tb-tts-btn" data-lang="en" data-txt="${ch.en.replace(/"/g, '&quot;')}">🔊 EN</button>
                      <button class="btn btn-sm tb-tts-btn" data-lang="es" data-txt="${ch.es.replace(/"/g, '&quot;')}">🔊 ES</button>
                    </div>
                  </div>
                  <div class="progress-track mb-12"><div class="progress-fill" style="width:${pct}%"></div></div>

                  ${(ch.sections || []).map((sec) => renderSectionHtml(sec)).join('')}

                  <div class="mnemonic-pill mt-16">
                    <strong>💡 本章必背记忆口诀：</strong>${ch.mnemonic}
                  </div>
                  <div class="flex-between mt-12">
                    <span class="muted" style="font-size:12.5px">读完本章建议立刻做本章真题巩固记忆</span>
                    <button class="btn btn-primary btn-sm tb-sprint-btn" data-spch="${ch.id}">⚡ 立即冲刺第 ${ch.id} 章全部 ${chQs.length} 道真题 →</button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Bind events cleanly
    container.querySelector('#tbSearchInput')?.addEventListener('input', (e) => {
      searchFilter = e.target.value;
      renderChapters(container);
    });
    container.querySelector('#expandAllChBtn')?.addEventListener('click', () => {
      chapters.forEach((c) => expandedChapters.add(c.id));
      renderChapters(container);
    });
    container.querySelector('#collapseAllChBtn')?.addEventListener('click', () => {
      expandedChapters.clear();
      renderChapters(container);
    });
    container.querySelectorAll('[data-jumpch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.jumpch);
        expandedChapters.add(id);
        renderChapters(container);
        setTimeout(() => {
          document.getElementById(`tb-ch-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 30);
      });
    });
    container.querySelectorAll('.tb-acc-header').forEach((hdr) => {
      hdr.addEventListener('click', (e) => {
        if (e.target.closest('.tb-sprint-btn')) return;
        const id = Number(hdr.dataset.togglech);
        if (expandedChapters.has(id)) expandedChapters.delete(id);
        else expandedChapters.add(id);
        renderChapters(container);
      });
    });
    container.querySelectorAll('.tb-sprint-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const chId = Number(btn.dataset.spch);
        window.DGT_APP.navigate('sprint');
        setTimeout(() => window.DGT_UI_QUIZ.startChapterSprint(chId), 30);
      });
    });
    container.querySelectorAll('.tb-tts-btn').forEach((btn) => {
      btn.addEventListener('click', () => window.DGT_TTS.speak(btn.dataset.txt, btn.dataset.lang));
    });
  }

  function render(container) {
    container.innerHTML = `
      <div class="tabs">
        <button class="tab-btn ${activeTab === 'chapters' ? 'active' : ''}" data-tb="chapters">📘 17章官方教材精讲（可展开）</button>
        <button class="tab-btn ${activeTab === 'speedLab' ? 'active' : ''}" data-tb="speedLab">⚡ 道路×车型限速模拟器</button>
        <button class="tab-btn ${activeTab === 'calcLab' ? 'active' : ''}" data-tb="calcLab">🍷 酒精 / ITV / 扣分速查</button>
      </div>
      <div id="textbookBody"></div>
    `;
    container.querySelectorAll('[data-tb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tb;
        render(container);
      });
    });

    const body = container.querySelector('#textbookBody');
    if (activeTab === 'chapters') renderChapters(body);
    else if (activeTab === 'speedLab') renderSpeedLab(body);
    else renderCalcLab(body);
  }

  return { render };
})();
