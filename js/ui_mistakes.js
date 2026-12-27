// 6-Category Mistake Notebook + SM-2 Spaced Repetition Queue + Trilingual Glossary & Trap Radar
window.DGT_UI_MISTAKES = (function () {
  let activeCategory = 'all'; // 'all' | 'guessed' | 'custom' | 6 error categories
  let sm2Mode = false;
  let sm2Reveal = false;
  let glossaryTab = 'byChapter'; // 'byChapter' | 'verbs' | 'traps'
  let glossaryChFilter = 'all';  // 'all' or 0..17
  let glossarySearch = '';

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function filterByCategory(cat) {
    activeCategory = cat;
    sm2Mode = false;
    const mc = document.getElementById('mainContent');
    if (mc) renderMistakes(mc);
  }

  function renderSM2Session(container, dueList) {
    if (dueList.length === 0) {
      sm2Mode = false;
      container.innerHTML = `
        <div class="card quiz-card" style="text-align:center;padding:34px">
          <div style="font-size:48px">🎉</div>
          <h2>今日到期错题已全部清空！</h2>
          <p class="muted">SM-2 遗忘曲线已自动安排下次复习日期，保持这个节奏通过率将稳步飙升！</p>
          <button class="btn btn-primary mt-12" id="exitSm2Done">返回错题本</button>
        </div>
      `;
      container.querySelector('#exitSm2Done').addEventListener('click', () => renderMistakes(container));
      return;
    }

    const item = dueList[0];
    const q = item.question;
    const rec = item.record;
    const lang = window.DGT_STORE.getState().settings.lang || 'en';
    const cats = window.DGT_STORE.ERROR_CATEGORIES;
    const signObj = q.signId ? (window.DGT_DATA.SIGNS || []).find((s) => s.id === q.signId) : null;

    container.innerHTML = `
      <div class="card quiz-card">
        <div class="flex-between mb-12">
          <button class="btn btn-sm" id="exitSm2Btn">← 退出间隔复习</button>
          <span class="badge badge-danger">待复习队列剩余：${dueList.length} 题</span>
        </div>

        <div class="flex-row mb-12">
          <span class="badge">${cats[rec.errorCategory]?.icon || '⚖️'} ${cats[rec.errorCategory]?.label || '规则混淆'}</span>
          <span class="badge">Ch.${q.chapter}</span>
          <span class="badge">累计错 ${rec.wrongCount} 次</span>
          ${rec.guessedFlag ? `<span class="badge badge-warning">⚠ 猜对需复习</span>` : ''}
        </div>

        ${signObj ? `<div class="quiz-sign-box">${signObj.svg}</div>` : ''}
        ${q.imageId ? `<div class="quiz-sign-box" id="sm2ImgSlot"><span class="muted">加载截图...</span></div>` : ''}

        <div class="question-stem">${escapeHtml(lang === 'es' ? q.q.es : q.q.en)}</div>
        <div class="question-stem-zh">🇨🇳 ${escapeHtml(q.q.zh)}</div>

        <div class="options-list">
          ${q.options.map((o, i) => `
            <div class="option-btn ${sm2Reveal && i === q.answer ? 'correct' : ''}" style="cursor:default">
              <span class="option-letter">${['A', 'B', 'C'][i]}</span>
              <div class="option-texts">
                <div class="option-main">${escapeHtml(lang === 'es' ? o.es : o.en)}</div>
                ${o.zh ? `<div class="option-zh">${escapeHtml(o.zh)}</div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>

        ${!sm2Reveal ? `
          <div style="text-align:center" class="mt-16">
            <button class="btn btn-primary" id="sm2RevealBtn" style="padding:12px 28px">👀 先在脑中作答，点击显示答案与口诀</button>
          </div>
        ` : `
          <div class="explanation-box is-correct">
            <strong>正确答案：${['A', 'B', 'C'][q.answer]}</strong>
            <p style="margin:6px 0 0;font-size:14px">${escapeHtml(q.explanation)}</p>
            ${q.keyRule ? `<div class="mnemonic-pill">💡 ${escapeHtml(q.keyRule)}</div>` : ''}
          </div>
          <div class="mt-16">
            <div class="form-label mb-12" style="text-align:center">你刚才回忆得怎么样？（决定下次 SM-2 推送间隔）</div>
            <div class="grid-4" style="gap:8px">
              <button class="btn btn-danger" data-sm2q="1">😵 忘了 (10分钟)</button>
              <button class="btn btn-warning" data-sm2q="3">🤔 模糊 (1天)</button>
              <button class="btn btn-primary" data-sm2q="4">👍 想起来了 (${Math.max(1, Math.round((rec.sm2?.interval || 1) * (rec.sm2?.ease || 2.5)))}天)</button>
              <button class="btn btn-success" data-sm2q="5">⚡ 秒答太简单</button>
            </div>
          </div>
        `}
      </div>
    `;

    if (q.imageId) {
      window.DGT_STORE.getImage(q.imageId).then((imgObj) => {
        const slot = container.querySelector('#sm2ImgSlot');
        if (slot && imgObj?.dataUrl) slot.innerHTML = `<img src="${imgObj.dataUrl}" class="quiz-custom-img" alt="原题截图" />`;
      });
    }

    container.querySelector('#exitSm2Btn').addEventListener('click', () => { sm2Mode = false; sm2Reveal = false; renderMistakes(container); });
    container.querySelector('#sm2RevealBtn')?.addEventListener('click', () => { sm2Reveal = true; renderSM2Session(container, dueList); });
    container.querySelectorAll('[data-sm2q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.DGT_STORE.reviewMistakeSM2(q.id, Number(btn.dataset.sm2q));
        window.DGT_APP.refreshNavBadges();
        sm2Reveal = false;
        const now = Date.now();
        const nextDue = window.DGT_STORE.getMistakeList().filter((m) => (m.record.sm2?.dueAt || 0) <= now);
        renderSM2Session(container, nextDue);
      });
    });
  }

  function renderMistakes(container) {
    const store = window.DGT_STORE;
    const allMistakes = store.getMistakeList();
    const now = Date.now();
    const dueList = allMistakes.filter((m) => (m.record.sm2?.dueAt || 0) <= now);

    if (sm2Mode) {
      renderSM2Session(container, dueList);
      return;
    }

    const filtered = allMistakes.filter(({ question, record }) => {
      if (activeCategory === 'all') return true;
      if (activeCategory === 'guessed') return Boolean(record.guessedFlag);
      if (activeCategory === 'custom') return question.source === 'custom';
      return (record.errorCategory || 'rule') === activeCategory;
    });

    const cats = store.ERROR_CATEGORIES;
    const lang = store.getState().settings.lang || 'en';

    container.innerHTML = `
      <div class="card mb-16">
        <div class="flex-between">
          <div>
            <h2 class="card-title">🎯 6 大错因错题本 &amp; SM-2 间隔重复复习</h2>
            <p class="card-sub">累计收录 <strong>${allMistakes.length}</strong> 题，当前到期需复习 <strong>${dueList.length}</strong> 题（按遗忘曲线精准安排复习间隔）</p>
          </div>
          <div class="flex-row">
            <button class="btn btn-primary" id="startSm2Btn" ${dueList.length === 0 ? 'disabled' : ''}>🧠 开始 SM-2 到期复习 (${dueList.length})</button>
            <button class="btn btn-soft" id="drillFilteredMistakesBtn" ${filtered.length === 0 ? 'disabled' : ''}>⚡ 重刷当前筛选 (${filtered.length}题)</button>
          </div>
        </div>

        <div class="sim-pills mt-12" style="margin-bottom:0">
          <button class="sim-pill ${activeCategory === 'all' ? 'active' : ''}" data-mcat="all">全部 (${allMistakes.length})</button>
          <button class="sim-pill ${activeCategory === 'guessed' ? 'active' : ''}" data-mcat="guessed">⚠ 猜对需复习 (${allMistakes.filter((m) => m.record.guessedFlag).length})</button>
          <button class="sim-pill ${activeCategory === 'custom' ? 'active' : ''}" data-mcat="custom">📸 我录入的 (${allMistakes.filter((m) => m.question.source === 'custom').length})</button>
          ${Object.entries(cats).map(([k, meta]) => {
            const cnt = allMistakes.filter((m) => (m.record.errorCategory || 'rule') === k).length;
            return `<button class="sim-pill ${activeCategory === k ? 'active' : ''}" data-mcat="${k}">${meta.icon} ${meta.label} (${cnt})</button>`;
          }).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;padding:32px">
          <div style="font-size:38px">✨</div>
          <h3>当前分类下暂无错题</h3>
          <p class="muted">去「章节刷题冲刺」或「30题全真模拟考」练习，答错或标星「猜对需复习」的题目会自动归入此处！</p>
        </div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:12px">
          ${filtered.map(({ question: q, record: rec }) => {
            const dueText = (rec.sm2?.dueAt || 0) <= now ? '<span class="badge badge-danger">今日待复习</span>' : `<span class="badge badge-success">${Math.ceil((rec.sm2.dueAt - now) / 86400000)} 天后复习</span>`;
            return `
              <div class="card">
                <div class="flex-between mb-12">
                  <div class="flex-row">
                    ${dueText}
                    <span class="badge">Ch.${q.chapter}</span>
                    <span class="badge">错 ${rec.wrongCount} 次</span>
                    ${rec.guessedFlag ? '<span class="badge badge-warning">⚠ 猜对标星</span>' : ''}
                  </div>
                  <div class="flex-row">
                    <select class="select" style="width:auto;padding:4px 8px;font-size:12px" data-retag="${q.id}">
                      ${Object.entries(cats).map(([k, meta]) => `<option value="${k}" ${(rec.errorCategory || 'rule') === k ? 'selected' : ''}>${meta.icon} ${meta.label}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div style="font-weight:800;font-size:15px">${escapeHtml(lang === 'es' ? q.q.es : q.q.en)}</div>
                <div class="muted" style="font-size:13px;margin:3px 0 8px">${escapeHtml(q.q.zh)}</div>
                <div style="font-size:13.5px;color:var(--success);font-weight:700">✅ 正确答案：${['A', 'B', 'C'][q.answer]}) ${escapeHtml(q.options[q.answer][lang === 'es' ? 'es' : 'en'])}</div>
                <p style="font-size:13.5px;margin:6px 0 0">${escapeHtml(q.explanation)}</p>
                ${q.keyRule ? `<div class="mnemonic-pill">💡 ${escapeHtml(q.keyRule)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    container.querySelector('#startSm2Btn')?.addEventListener('click', () => { sm2Mode = true; sm2Reveal = false; renderMistakes(container); });
    container.querySelector('#drillFilteredMistakesBtn')?.addEventListener('click', () => {
      window.DGT_APP.navigate('sprint');
      setTimeout(() => window.DGT_UI_QUIZ.startCustomList('🎯 错题本定向强化', filtered.map((x) => x.question)), 30);
    });
    container.querySelectorAll('[data-mcat]').forEach((b) => b.addEventListener('click', () => { activeCategory = b.dataset.mcat; renderMistakes(container); }));
    container.querySelectorAll('[data-retag]').forEach((sel) => {
      sel.addEventListener('change', () => {
        store.setErrorCategory(sel.dataset.retag, sel.value);
        window.DGT_APP.toast('已更新错因分类并触发同步');
      });
    });
  }

  const TYPE_BADGE = {
    trap:   '<span class="badge badge-danger">🔥 陷阱词</span>',
    verb:   '<span class="badge badge-purple">⚡ 高频动词</span>',
    phrase: '<span class="badge badge-warning">💬 考试短语</span>',
    noun:   '<span class="badge badge-primary">📘 核心名词</span>'
  };

  function renderGlossCard(it) {
    return `
      <div class="card" style="padding:13px 15px">
        <div class="flex-between">
          <div class="flex-row">
            ${TYPE_BADGE[it.type] || TYPE_BADGE.noun}
            <strong style="font-size:15px;color:var(--primary)">🇪🇸 ${escapeHtml(it.es)}</strong>
          </div>
          <div class="flex-row">
            <button class="btn btn-sm gloss-tts" data-lang="es" data-txt="${escapeHtml(it.es)}">🔊 ES</button>
            <button class="btn btn-sm gloss-tts" data-lang="en" data-txt="${escapeHtml(it.en)}">🔊 EN</button>
          </div>
        </div>
        <div style="font-size:13.5px;color:var(--text-muted);margin-top:4px">🇬🇧 ${escapeHtml(it.en)}</div>
        <div style="font-size:14.5px;font-weight:800;margin-top:4px">🇨🇳 ${escapeHtml(it.zh)}</div>
        ${it.trap ? `<div class="mnemonic-pill mt-12" style="padding:7px 10px;font-size:12.5px"><strong>⚠️ 避坑提示：</strong>${escapeHtml(it.trap)}</div>` : ''}
      </div>
    `;
  }

  function renderGlossary(container) {
    const allItems = window.DGT_DATA.GLOSSARY || [];
    const groups = window.DGT_DATA.GLOSSARY_GROUPS || [];
    const qLower = glossarySearch.trim().toLowerCase();

    const matchesSearch = (it) => !qLower || `${it.en} ${it.es} ${it.zh} ${it.trap || ''}`.toLowerCase().includes(qLower);

    let bodyHtml = '';
    if (glossaryTab === 'traps') {
      const list = allItems.filter((it) => (it.type === 'trap' || it.trap) && matchesSearch(it));
      bodyHtml = `<div class="grid-2">${list.map(renderGlossCard).join('')}</div>`;
    } else if (glossaryTab === 'verbs') {
      const list = allItems.filter((it) => (it.type === 'verb' || it.type === 'phrase' || it.ch === 0) && matchesSearch(it));
      bodyHtml = `<div class="grid-2">${list.map(renderGlossCard).join('')}</div>`;
    } else {
      const visibleGroups = groups.filter((g) => glossaryChFilter === 'all' || Number(glossaryChFilter) === g.id);
      bodyHtml = `
        <div class="card mb-16" style="padding:14px 16px">
          <div class="form-label mb-12">按章节筛选（Ch.0 为零基础必背审题动词与限定词，Ch.1–17 对应教材各章）</div>
          <div class="sim-pills" style="margin-bottom:0">
            <button class="sim-pill ${glossaryChFilter === 'all' ? 'active' : ''}" data-gch="all">全部 (${allItems.length}词)</button>
            ${groups.map((g) => {
              const cnt = allItems.filter((it) => it.ch === g.id).length;
              return `<button class="sim-pill ${String(glossaryChFilter) === String(g.id) ? 'active' : ''}" data-gch="${g.id}" style="padding:5px 9px;font-size:12px">${g.id === 0 ? 'Ch.0 审题必背' : `Ch.${g.id}`} (${cnt})</button>`;
            }).join('')}
          </div>
        </div>
        ${visibleGroups.map((g) => {
          const gItems = allItems.filter((it) => it.ch === g.id && matchesSearch(it));
          if (gItems.length === 0) return '';
          return `
            <div class="mb-16">
              <div class="flex-between mb-12" style="padding:10px 14px;background:var(--primary-soft);border-radius:10px">
                <div>
                  <strong style="font-size:15px;color:var(--primary)">${escapeHtml(g.zh)}</strong>
                  <div class="muted" style="font-size:12px">${escapeHtml(g.es)} · ${escapeHtml(g.en)}</div>
                </div>
                <span class="badge badge-primary">${gItems.length} 词条</span>
              </div>
              <div class="grid-2">${gItems.map(renderGlossCard).join('')}</div>
            </div>
          `;
        }).join('') || '<div class="card" style="text-align:center;padding:28px">未找到匹配的词汇</div>'}
      `;
    }

    container.innerHTML = `
      <div class="card mb-16">
        <div class="flex-between">
          <div>
            <h2 class="card-title">🔤 零基础西语 · 三语高频交通词典（共 ${allItems.length} 词与短语）</h2>
            <p class="card-sub">专为刚初学西语的考生打造：按 17 章归纳名词（带阴阳性冠词）、高频动词、考试固定短语与避坑陷阱，点 🔊 随时听发音</p>
          </div>
          <input class="input" id="glossSearchInput" style="max-width:250px" placeholder="搜西语 / 英文 / 中文..." value="${escapeHtml(glossarySearch)}" />
        </div>
        <div class="tabs mt-12" style="border:none;padding:0;margin-bottom:0">
          <button class="tab-btn ${glossaryTab === 'byChapter' ? 'active' : ''}" data-gtab="byChapter">📘 按 17 章归纳精背 (${allItems.length})</button>
          <button class="tab-btn ${glossaryTab === 'verbs' ? 'active' : ''}" data-gtab="verbs">⚡ 零基础必背动词 &amp; 审题短语</button>
          <button class="tab-btn ${glossaryTab === 'traps' ? 'active' : ''}" data-gtab="traps">🔥 高频审题陷阱 / 假朋友词</button>
        </div>
      </div>
      ${bodyHtml}
    `;

    container.querySelectorAll('[data-gtab]').forEach((b) => b.addEventListener('click', () => { glossaryTab = b.dataset.gtab; renderGlossary(container); }));
    container.querySelectorAll('[data-gch]').forEach((b) => b.addEventListener('click', () => { glossaryChFilter = b.dataset.gch; renderGlossary(container); }));
    container.querySelector('#glossSearchInput')?.addEventListener('input', (e) => { glossarySearch = e.target.value; renderGlossary(container); });
    container.querySelectorAll('.gloss-tts').forEach((b) => b.addEventListener('click', () => window.DGT_TTS.speak(b.dataset.txt, b.dataset.lang)));
  }

  return { renderMistakes, renderGlossary, filterByCategory };
})();
