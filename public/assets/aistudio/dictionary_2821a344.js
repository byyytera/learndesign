/* ==========================================================================
   NEURON — LEARN DESIGN | Learn Hub: Bilingual Design Dictionary (36 Terms)
   Supports English + Arabic explanations, bilingual search, & dark editorial UI.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  let query = '';
  let activeCategory = 'All';
  let activeLetter = 'All';
  let selectedTermName = 'Alignment';

  function renderDictionary(root, params = {}) {
    const { TERMS } = DC.dictionaryData;
    const { DICT_AR } = DC.i18nContentAr;
    const { esc, renderConceptSvg } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';

    if (params.term) {
      selectedTermName = params.term;
      query = '';
      activeCategory = 'All';
      activeLetter = 'All';
    }

    const categories = ['All', ...new Set(TERMS.map((item) => item.category))];
    const letters = ['All', ...new Set(TERMS.map((item) => item.term[0].toUpperCase()).sort())];

    const filtered = TERMS.filter((item) => {
      const ar = DICT_AR[item.term];
      const mCat = activeCategory === 'All' || item.category === activeCategory;
      const mLet = activeLetter === 'All' || item.term[0].toUpperCase() === activeLetter;
      const q = query.trim().toLowerCase();
      const mQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.simple.toLowerCase().includes(q) ||
        item.detailed.toLowerCase().includes(q) ||
        (ar && (ar[0].toLowerCase().includes(q) || ar[2].toLowerCase().includes(q) || ar[3].toLowerCase().includes(q)));
      return mCat && mLet && mQuery;
    });

    const activeRaw =
      TERMS.find((item) => item.term.toLowerCase() === selectedTermName.toLowerCase()) ||
      filtered[0] ||
      TERMS[0];
    const activeAr = DICT_AR[activeRaw.term];

    const catDisplay = (catKey) => {
      if (catKey === 'All') return t('ui.all');
      if (!isAr) return catKey;
      const found = TERMS.find((x) => x.category === catKey);
      return found && DICT_AR[found.term] ? DICT_AR[found.term][1] : catKey;
    };

    root.innerHTML = `
      <div class="surface-editorial section">
        <div class="container">
          <!-- LEARN HUB SWITCHER -->
          <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.learn'))}">
            <button class="hub-subtab" data-nav="academy" role="tab" aria-selected="false">${esc(t('nav.academy'))}</button>
            <button class="hub-subtab active" data-nav="dictionary" role="tab" aria-selected="true">${esc(t('nav.dictionary'))}</button>
          </div>

          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('learn.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.dictionary'))}</h1>
            </div>
            <span class="tag tag-yellow font-mono">${TERMS.length} ${esc(t('dict.indexed'))}</span>
          </div>

          <!-- Search + Filters -->
          <div class="card" style="padding:16px;margin-bottom:20px;">
            <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:12px;">
              <div style="flex:1;min-width:min(240px, 100%);">
                <label for="dict-search" class="sr-only">${esc(t('ui.search'))}</label>
                <input id="dict-search" class="input" type="search" placeholder="${esc(t('dict.searchPh'))}" value="${esc(query)}" />
              </div>
              <div class="filter-bar">
                ${categories.map((c) => `
                  <button class="filter-pill ${activeCategory === c ? 'active' : ''}" data-dcat="${esc(c)}">${esc(catDisplay(c))}</button>
                `).join('')}
              </div>
            </div>
            <div class="alpha-bar">
              ${letters.map((ltr) => `
                <button class="alpha-btn ${activeLetter === ltr ? 'active' : ''}" data-dlet="${ltr}">${ltr === 'All' ? esc(t('ui.all')) : ltr}</button>
              `).join('')}
            </div>
          </div>

          <div class="academy-layout">
            <div class="academy-list-scroll" style="gap:8px;">
              ${filtered.length === 0 ? `<div class="empty-state">${esc(t('ui.noResults'))}</div>` : filtered.map((item) => {
                const ar = DICT_AR[item.term];
                const title = isAr && ar ? `${ar[0]} (${item.term})` : item.term;
                const cat = isAr && ar ? ar[1] : item.category;
                const simple = isAr && ar ? ar[2] : item.simple;
                const isSelected = activeRaw.term === item.term;
                return `
                  <button class="category-tab ${isSelected ? 'active' : ''}" data-term="${esc(item.term)}" style="flex-direction:column;align-items:flex-start;gap:4px;">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;width:100%;align-items:center;gap:6px;">
                      <span style="color:var(--ink-white);">${esc(title)}</span>
                      <span style="font-size:0.72rem;color:${isSelected ? 'var(--accent-yellow)' : 'var(--ink-slate)'};">${esc(cat)}</span>
                    </div>
                    <span style="font-size:0.78rem;font-weight:400;color:var(--ink-white-soft);">${esc(simple)}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <article class="lesson-reader content-swap">
              <span class="tag tag-yellow" style="margin-bottom:10px;">${esc(isAr && activeAr ? activeAr[1] : activeRaw.category)}</span>
              <h2 style="font-family:var(--font-editorial);font-size:clamp(1.45rem, 4vw, 2.05rem);margin:4px 0 8px;">
                ${esc(isAr && activeAr ? `${activeAr[0]} — ${activeRaw.term}` : activeRaw.term)}
              </h2>
              <p class="lesson-intro">
                ${esc(isAr && activeAr ? activeAr[2] : activeRaw.simple)}
              </p>

              <div class="lesson-diagram-frame" style="max-width:440px;margin-bottom:20px;">
                ${renderConceptSvg(activeRaw.diagram + ' ' + activeRaw.term)}
              </div>

              <h3 style="margin:0 0 8px;">${esc(t('dict.detailed'))}</h3>
              <p class="lesson-prose" style="margin-bottom:18px;">${esc(isAr && activeAr ? activeAr[3] : activeRaw.detailed)}</p>

              <div class="dict-app-box">
                <h4 style="margin:0 0 6px;">${esc(t('dict.application'))}</h4>
                <p>${esc(isAr && activeAr ? activeAr[4] : activeRaw.application)}</p>
              </div>

              <div>
                <h4 style="margin:0 0 10px;">${esc(t('dict.related'))}</h4>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  ${activeRaw.related.map((rel) => {
                    const relAr = DICT_AR[rel];
                    const label = isAr && relAr ? `${relAr[0]} (${rel})` : rel;
                    return `<button class="btn btn-secondary btn-sm" data-rel-term="${esc(rel)}">${esc(label)} →</button>`;
                  }).join('')}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    `;

    const searchEl = document.getElementById('dict-search');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        query = e.target.value;
        renderDictionary(root);
        const r = document.getElementById('dict-search');
        if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); }
      });
    }

    root.querySelectorAll('[data-dcat]').forEach((btn) => {
      btn.addEventListener('click', () => { activeCategory = btn.dataset.dcat; renderDictionary(root); });
    });
    root.querySelectorAll('[data-dlet]').forEach((btn) => {
      btn.addEventListener('click', () => { activeLetter = btn.dataset.dlet; renderDictionary(root); });
    });
    root.querySelectorAll('[data-term]').forEach((btn) => {
      btn.addEventListener('click', () => { selectedTermName = btn.dataset.term; if (DC.sound) DC.sound.play('click'); renderDictionary(root); });
    });
    root.querySelectorAll('[data-rel-term]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTermName = btn.dataset.relTerm;
        query = '';
        activeCategory = 'All';
        activeLetter = 'All';
        renderDictionary(root);
      });
    });
  }

  DC.pages = DC.pages || {};
  DC.pages.dictionary = renderDictionary;
})(window);
