/* ==========================================================================
   NEURON — DESIGN CORNER | Explore Hub (Gallery, Critique, Resources, Community)
   Strict Navy/Yellow/White identity + Complete EN/AR Support
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  function renderExploreSubnav(activeRoute) {
    const { esc } = DC.utils;
    const { t } = DC.i18n;
    const tabs = [
      ['inspiration', t('nav.inspiration')],
      ['critique', t('nav.critique')],
      ['resources', t('nav.resources')],
      ['community', t('nav.community')]
    ];
    return `
      <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.explore'))}">
        ${tabs.map(([r, lbl]) => `
          <button class="hub-subtab ${activeRoute === r ? 'active' : ''}" data-nav="${r}" role="tab" aria-selected="${activeRoute === r}">${esc(lbl)}</button>
        `).join('')}
      </div>
    `;
  }

  /* ---------------- 1. INSPIRATION GALLERY ---------------- */
  let inspCat = 'All';

  function renderInspiration(root, params = {}) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { INSPIRATION_CATEGORIES, INSPIRATION_ITEMS, renderInspirationSvg } = DC.exploreData;
    const { INSP_CATS_AR, INSP_ITEMS_AR } = DC.i18nContentAr;

    const items = INSPIRATION_ITEMS.filter((i) => inspCat === 'All' || i.category === inspCat);

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          ${renderExploreSubnav('inspiration')}
          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('explore.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.inspiration'))}</h1>
              <p class="section-lead">${esc(t('explore.lead'))}</p>
            </div>
          </div>

          <div class="filter-bar" style="margin-bottom:22px;">
            ${INSPIRATION_CATEGORIES.map((c) => `
              <button class="filter-pill ${inspCat === c ? 'active' : ''}" data-icat="${esc(c)}">${esc(isAr ? (INSP_CATS_AR[c] || c) : c)}</button>
            `).join('')}
          </div>

          <div class="grid-3">
            ${items.map((item) => {
              const ar = isAr && INSP_ITEMS_AR[item.id];
              const cat = isAr ? (INSP_CATS_AR[item.category] || item.category) : item.category;
              return `
                <article class="card card-interactive" data-open-insp="${esc(item.id)}">
                  <div style="border-radius:10px;overflow:hidden;margin-bottom:14px;border:1px solid var(--border-dark);aspect-ratio:15/19;max-height:240px;">
                    ${renderInspirationSvg(item.svgTheme)}
                  </div>
                  <span class="tag tag-yellow">${esc(cat)}</span>
                  <h2 style="margin:8px 0 6px;font-size:1.12rem;">${esc(ar ? ar[0] : item.title)}</h2>
                  <p style="margin:0 0 12px;font-size:0.86rem;color:var(--ink-white-soft);">${esc(ar ? ar[1] : item.composition)}</p>
                  <div style="display:flex;gap:6px;align-items:center;">
                    ${item.palette.map((c) => `<span style="width:16px;height:16px;border-radius:50%;background:${c};border:1px solid rgba(255,255,255,0.22);"></span>`).join('')}
                    <span style="margin-inline-start:auto;font-size:0.8rem;color:var(--accent-yellow);font-weight:700;">${esc(t('insp.inspect'))} →</span>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-icat]').forEach((b) => b.addEventListener('click', () => { inspCat = b.dataset.icat; renderInspiration(root); }));
    root.querySelectorAll('[data-open-insp]').forEach((card) => card.addEventListener('click', () => openInspirationAnalysis(card.dataset.openInsp)));
    if (params.inspId) openInspirationAnalysis(params.inspId);
  }

  function openInspirationAnalysis(id) {
    const { esc, openModal, closeModal, copyText } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { INSPIRATION_ITEMS, renderInspirationSvg } = DC.exploreData;
    const { INSP_CATS_AR, INSP_ITEMS_AR } = DC.i18nContentAr;
    const item = INSPIRATION_ITEMS.find((i) => i.id === id);
    if (!item) return;
    const ar = isAr && INSP_ITEMS_AR[item.id];
    const cat = isAr ? (INSP_CATS_AR[item.category] || item.category) : item.category;

    openModal(`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="tag tag-yellow">${esc(cat)}</span>
        <button id="modal-close-btn" class="btn btn-ghost btn-sm">${esc(t('ui.close'))} ✕</button>
      </div>
      <div class="grid-2" style="align-items:start;">
        <div style="border-radius:12px;overflow:hidden;border:1px solid var(--border-dark);">
          ${renderInspirationSvg(item.svgTheme)}
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <h2 style="font-family:var(--font-editorial);margin:0;">${esc(ar ? ar[0] : item.title)}</h2>
          <div><strong>1.</strong> ${esc(cat)}</div>
          <div>
            <strong>2.</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
              ${item.palette.map((c) => `
                <button class="filter-pill font-mono" data-mcopy="${c}" style="font-size:0.74rem;display:inline-flex;align-items:center;gap:6px;">
                  <span style="width:12px;height:12px;border-radius:3px;background:${c};display:inline-block;"></span>${c}
                </button>
              `).join('')}
            </div>
          </div>
          <div><strong>3. Typography:</strong> ${esc(item.typography)}</div>
          <div><strong>4.</strong> ${esc(ar ? ar[1] : item.composition)}</div>
          <div><strong>5.</strong> ${esc(ar ? ar[2] : item.hierarchy)}</div>
          <div><strong>6.</strong> ${(ar ? ar[3] : item.principles).map((p) => esc(p)).join(' · ')}</div>
          <div style="padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
            <strong>7.</strong> ${esc(ar ? ar[4] : item.lessons)}
          </div>
        </div>
      </div>
    `, { label: ar ? ar[0] : item.title });

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.querySelectorAll('[data-mcopy]').forEach((b) => b.addEventListener('click', () => copyText(b.dataset.mcopy)));
  }

  /* ---------------- 2. DESIGN CRITIQUE ---------------- */
  const CRITIQUE_QUESTIONS = [
    { id: 'headline', q: 'Is the headline clear and immediately scannable?', tip: 'Ensure the main title is at least 1.8x larger than body copy.' },
    { id: 'hierarchy', q: 'Is visual hierarchy effective (1st, 2nd, 3rd reading order)?', tip: 'Separate primary title, context, and logistics clearly.' },
    { id: 'colors', q: 'Are colors harmonious and balanced (60-30-10)?', tip: 'Avoid competing neon fills; anchor bright accents with calm neutrals.' },
    { id: 'typography', q: 'Is typography consistent (<= 2–3 fonts, clean weights)?', tip: 'Check kerning on titles and avoid mixing clashing font voices.' },
    { id: 'balance', q: 'Is the composition visually balanced across the frame?', tip: 'Check whether one corner feels overly heavy or abandoned.' },
    { id: 'spacing', q: 'Is spacing and outer margin breathing room appropriate?', tip: 'Protect outer margins and group related blocks via proximity.' },
    { id: 'readability', q: 'Is all text readable with sufficient WCAG value contrast?', tip: 'Verify text contrast against photos or dark backgrounds.' },
    { id: 'clutter', q: 'Is the design free of unnecessary visual clutter?', tip: 'Remove redundant borders, stickers, or decorative noise.' }
  ];

  let critiqueAnswers = {};
  let uploadedImgUrl = null;
  let canvasStats = null;
  let critiqueProjectName = '';

  function renderCritique(root) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { CRITIQUE_QS_AR } = DC.i18nContentAr;

    const answeredCount = Object.keys(critiqueAnswers).length;
    const yesCount = Object.values(critiqueAnswers).filter((v) => v === 'yes').length;
    const partialCount = Object.values(critiqueAnswers).filter((v) => v === 'partial').length;
    const score = Math.round(((yesCount + partialCount * 0.5) / CRITIQUE_QUESTIONS.length) * 100);
    const progressPct = Math.round((answeredCount / CRITIQUE_QUESTIONS.length) * 100);
    const history = DC.store.getState().critiqueHistory || [];

    const suggestions = CRITIQUE_QUESTIONS.filter((q) => critiqueAnswers[q.id] === 'no' || critiqueAnswers[q.id] === 'partial');

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          ${renderExploreSubnav('critique')}
          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('explore.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.critique'))}</h1>
            </div>
            <div style="min-width:min(220px, 100%);width:100%;max-width:280px;">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:6px;">
                <span>${esc(t('crit.progress'))}</span><span class="font-mono">${answeredCount}/${CRITIQUE_QUESTIONS.length}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${progressPct}%;"></div></div>
            </div>
          </div>

          <div class="grid-2" style="align-items:start;">
            <div class="card">
              <h2 style="margin:0 0 10px;font-size:1.15rem;">${esc(t('crit.uploadTitle'))}</h2>
              <input id="critique-file" type="file" accept="image/*" class="input" style="margin-bottom:12px;" />
              ${uploadedImgUrl ? `
                <div style="border-radius:12px;overflow:hidden;border:1px solid var(--border-dark);margin-bottom:12px;max-height:300px;display:grid;place-items:center;background:var(--bg-surface-inset);">
                  <img src="${uploadedImgUrl}" alt="Uploaded design preview" style="max-height:300px;object-fit:contain;" />
                </div>
              ` : `<div class="empty-state" style="padding:26px;margin-bottom:12px;">${esc(t('crit.uploadEmpty'))}</div>`}

              ${canvasStats ? `
                <div class="inset-panel" style="font-size:0.84rem;">
                  <strong>${esc(t('crit.telemetry'))}:</strong>
                  <div class="font-mono" style="margin:6px 0;color:var(--accent-yellow);">
                    ${canvasStats.w}×${canvasStats.h}px · ${canvasStats.brightness}% · ${canvasStats.spread}
                  </div>
                  <p style="margin:0;color:var(--ink-white-soft);font-size:0.8rem;">${esc(t('crit.limitation'))}</p>
                </div>
              ` : ''}

              <div style="margin-top:14px;">
                <label for="critique-name" style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:4px;">${esc(t('crit.projTitle'))}</label>
                <input id="critique-name" class="input" placeholder="${esc(t('crit.projPh'))}" value="${esc(critiqueProjectName)}" />
              </div>
            </div>

            <div class="card">
              <h2 style="margin:0 0 12px;font-size:1.15rem;">${esc(t('crit.checkTitle'))}</h2>
              <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;">
                ${CRITIQUE_QUESTIONS.map((item, idx) => {
                  const ans = critiqueAnswers[item.id];
                  const qTxt = isAr && CRITIQUE_QS_AR[item.id] ? CRITIQUE_QS_AR[item.id][0] : item.q;
                  return `
                    <div class="inset-panel" style="padding:12px;">
                      <div style="font-weight:700;font-size:0.9rem;margin-bottom:8px;color:var(--ink-white);">${idx + 1}. ${esc(qTxt)}</div>
                      <div class="filter-bar">
                        <button class="filter-pill ${ans === 'yes' ? 'active' : ''}" data-cq="${item.id}" data-cval="yes">${esc(t('crit.yes'))}</button>
                        <button class="filter-pill ${ans === 'partial' ? 'active' : ''}" data-cq="${item.id}" data-cval="partial">${esc(t('crit.needsWork'))}</button>
                        <button class="filter-pill ${ans === 'no' ? 'active' : ''}" data-cq="${item.id}" data-cval="no">${esc(t('crit.no'))}</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="inset-panel" style="padding:16px;border-color:var(--border-dark-yellow);color:var(--ink-white);margin-bottom:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <strong>${esc(t('crit.score'))}</strong>
                  <span class="font-mono" style="font-size:1.5rem;font-weight:800;color:var(--accent-yellow);">${score}%</span>
                </div>
                ${suggestions.length ? `
                  <div style="font-size:0.84rem;color:var(--ink-white-soft);">
                    <strong>${esc(t('crit.suggestions'))}:</strong>
                    <ul style="margin:6px 0 0;padding-inline-start:18px;">
                      ${suggestions.map((s) => `<li>${esc(isAr && CRITIQUE_QS_AR[s.id] ? CRITIQUE_QS_AR[s.id][1] : s.tip)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
              </div>

              <button id="btn-save-critique" class="btn btn-primary">${esc(t('crit.saveBtn'))}</button>
            </div>
          </div>

          ${history.length ? `
            <div class="card" style="margin-top:22px;">
              <h3 style="margin:0 0 10px;">${esc(t('crit.history'))}</h3>
              <div class="grid-3">
                ${history.slice(0, 3).map((h) => `
                  <div class="inset-panel" style="padding:12px;">
                    <div style="font-weight:700;color:var(--ink-white);">${esc(h.title)}</div>
                    <div class="font-mono" style="font-size:0.82rem;color:var(--accent-yellow);">${h.score}%</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    const fileInput = document.getElementById('critique-file');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          uploadedImgUrl = reader.result;
          const img = new Image();
          img.onload = () => {
            const c = document.createElement('canvas');
            const sw = 120;
            const sh = Math.max(1, Math.round((img.height / img.width) * sw));
            c.width = sw;
            c.height = sh;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, sw, sh);
            const data = ctx.getImageData(0, 0, sw, sh).data;
            let sum = 0; let minL = 255; let maxL = 0;
            for (let i = 0; i < data.length; i += 4) {
              const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
              sum += lum;
              if (lum < minL) minL = lum;
              if (lum > maxL) maxL = lum;
            }
            const avg = Math.round((sum / (data.length / 4) / 255) * 100);
            const spread = maxL - minL > 180 ? 'High Range' : maxL - minL > 95 ? 'Moderate Range' : 'Low Contrast';
            canvasStats = { w: img.width, h: img.height, brightness: avg, spread };
            renderCritique(root);
          };
          img.src = uploadedImgUrl;
        };
        reader.readAsDataURL(file);
      });
    }

    document.getElementById('critique-name')?.addEventListener('input', (e) => { critiqueProjectName = e.target.value; });
    root.querySelectorAll('[data-cq]').forEach((b) => b.addEventListener('click', () => { critiqueAnswers[b.dataset.cq] = b.dataset.cval; renderCritique(root); }));
    document.getElementById('btn-save-critique').addEventListener('click', () => {
      if (answeredCount < CRITIQUE_QUESTIONS.length) { DC.utils.toast(t('crit.completeAll'), 'warning'); return; }
      DC.store.saveCritique({ title: critiqueProjectName.trim() || 'Self-Critique', score, date: new Date().toISOString() });
      if (DC.sound) DC.sound.play('success');
      DC.utils.toast(t('crit.savedToast'), 'success');
      renderCritique(root);
    });
  }

  /* ---------------- 3. RESOURCE LIBRARY ---------------- */
  let resCat = 'All';

  function renderResources(root) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { RESOURCE_CATEGORIES, getResources } = DC.exploreData;
    const { RES_CATS_AR, RES_DESC_AR } = DC.i18nContentAr;

    const favs = new Set(DC.store.getState().favoriteResources || []);
    const list = getResources().filter((r) => resCat === 'All' || r.category === resCat);

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          ${renderExploreSubnav('resources')}
          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('explore.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.resources'))}</h1>
            </div>
            <span class="tag tag-yellow font-mono">${favs.size} ${esc(t('res.bookmarked'))}</span>
          </div>

          <div class="filter-bar" style="margin-bottom:22px;">
            ${RESOURCE_CATEGORIES.map((c) => `
              <button class="filter-pill ${resCat === c ? 'active' : ''}" data-rcat="${esc(c)}">${esc(isAr ? (RES_CATS_AR[c] || c) : c)}</button>
            `).join('')}
          </div>

          <div class="grid-3">
            ${list.map((res) => {
              const isFav = favs.has(res.id);
              const rAr = isAr && RES_DESC_AR[res.id];
              const catLbl = isAr ? (RES_CATS_AR[res.category] || res.category) : res.category;
              return `
                <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                      <span class="tag tag-yellow">${esc(catLbl)}</span>
                      <button class="btn btn-ghost btn-sm" data-fav-res="${esc(res.id)}" style="color:${isFav ? 'var(--accent-yellow)' : 'var(--ink-slate)'};">
                        ${isFav ? '★ ' + esc(t('ui.saved')) : '☆ ' + esc(t('ui.save'))}
                      </button>
                    </div>
                    <h2 style="margin:0 0 8px;font-size:1.15rem;">${esc(res.name)}</h2>
                    <p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-white-soft);">${esc(rAr ? rAr[0] : res.description)}</p>
                    ${res.usage ? `<div style="font-size:0.78rem;color:var(--ink-slate);">${esc(t('res.license'))}: ${esc(rAr ? rAr[1] : res.usage)}</div>` : ''}
                  </div>
                  <a href="${esc(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="width:100%;">
                    ${esc(t('res.visit'))}
                  </a>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-rcat]').forEach((b) => b.addEventListener('click', () => { resCat = b.dataset.rcat; renderResources(root); }));
    root.querySelectorAll('[data-fav-res]').forEach((b) => b.addEventListener('click', () => {
      const res = getResources().find((r) => r.id === b.dataset.favRes);
      if (res) {
        DC.store.toggleFavoriteResource(res.id, res.name);
        if (DC.sound) DC.sound.play('click');
        renderResources(root);
      }
    }));
  }

  /* ---------------- 4. COMMUNITY WALL ---------------- */
  let commCat = 'All';

  function renderCommunity(root) {
    const { esc } = DC.utils;
    const { t } = DC.i18n;
    const works = DC.store.getCommunityWorks().filter((w) => w.status === 'approved');
    const pendingCount = DC.store.getCommunityWorks().filter((w) => w.status === 'pending').length;
    const cats = ['All', 'Poster Design', 'Typography', 'Color Study', 'Branding', 'Composition'];
    const filtered = works.filter((w) => commCat === 'All' || w.category === commCat);

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          ${renderExploreSubnav('community')}
          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('explore.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.community'))}</h1>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              ${pendingCount ? `<span class="tag tag-warning">${pendingCount} ${esc(t('comm.pending'))}</span>` : ''}
              <button id="btn-open-submit-work" class="btn btn-primary">${esc(t('comm.submitBtn'))}</button>
            </div>
          </div>

          <div class="filter-bar" style="margin-bottom:22px;">
            ${cats.map((c) => `
              <button class="filter-pill ${commCat === c ? 'active' : ''}" data-cwcat="${esc(c)}">${c === 'All' ? esc(t('ui.all')) : esc(c)}</button>
            `).join('')}
          </div>

          ${filtered.length === 0 ? `<div class="empty-state">${esc(t('ui.noResults'))}</div>` : `
            <div class="grid-3">
              ${filtered.map((w) => `
                <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;${w.featured ? 'border-color:var(--accent-yellow);' : ''}">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                      <span class="tag tag-yellow">${esc(w.category)}</span>
                      ${w.featured ? `<span class="tag tag-success">★ Featured</span>` : ''}
                    </div>
                    <div style="height:110px;border-radius:10px;background:linear-gradient(135deg,${esc(w.palette?.[0] || '#0B1933')},${esc(w.palette?.[1] || '#F5C928')});display:flex;align-items:flex-end;padding:10px;margin-bottom:12px;border:1px solid var(--border-dark);">
                      <div style="display:flex;gap:5px;">
                        ${(w.palette || ['#F5C928']).map((c) => `<span style="width:16px;height:16px;border-radius:4px;background:${esc(c)};border:1px solid rgba(255,255,255,0.3);"></span>`).join('')}
                      </div>
                    </div>
                    <h2 style="margin:0 0 6px;font-size:1.1rem;">${esc(w.title)}</h2>
                    <div style="font-size:0.78rem;color:var(--accent-yellow);margin-bottom:8px;">${esc(w.creator)}</div>
                    <p style="margin:0;font-size:0.88rem;color:var(--ink-white-soft);">${esc(w.description)}</p>
                  </div>

                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-dark);margin-bottom:8px;">
                      <button class="btn btn-ghost btn-sm" data-like-work="${esc(w.id)}">♥ ${w.likes || 0} ${esc(t('comm.appreciate'))}</button>
                      <span style="font-size:0.76rem;color:var(--ink-slate);">${(w.comments || []).length} ${esc(t('comm.comments'))}</span>
                    </div>
                    ${(w.comments || []).slice(-2).map((cm) => `
                      <div style="font-size:0.78rem;padding:6px 8px;background:var(--bg-navy);border-radius:6px;margin-bottom:6px;">
                        <strong>${esc(cm.author)}:</strong> ${esc(cm.text)}
                      </div>
                    `).join('')}
                    <form class="comm-comment-form" data-cwid="${esc(w.id)}" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">
                      <input class="input" name="comment" placeholder="${esc(t('comm.addComment'))}" style="padding:7px 10px;font-size:0.8rem;flex:1;min-width:130px;" maxlength="160" />
                      <button class="btn btn-secondary btn-sm" type="submit">${esc(t('comm.post'))}</button>
                    </form>
                  </div>
                </article>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-cwcat]').forEach((b) => b.addEventListener('click', () => { commCat = b.dataset.cwcat; renderCommunity(root); }));
    root.querySelectorAll('[data-like-work]').forEach((b) => b.addEventListener('click', () => {
      const w = DC.store.getCommunityWorks().find((x) => x.id === b.dataset.likeWork);
      if (w) { DC.store.updateCommunityWork(w.id, { likes: (w.likes || 0) + 1 }); renderCommunity(root); }
    }));

    root.querySelectorAll('.comm-comment-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = form.comment.value.trim();
        if (!text) return;
        const w = DC.store.getCommunityWorks().find((x) => x.id === form.dataset.cwid);
        if (w) {
          const comments = [...(w.comments || []), { author: DC.store.getState().learnerName || 'Member', text }];
          DC.store.updateCommunityWork(w.id, { comments });
          renderCommunity(root);
        }
      });
    });

    document.getElementById('btn-open-submit-work').addEventListener('click', () => {
      const { openModal, closeModal } = DC.utils;
      openModal(`
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h2 style="font-family:var(--font-editorial);margin:0;">${esc(t('comm.modalTitle'))}</h2>
          <button id="cw-modal-close" class="btn btn-ghost btn-sm">${esc(t('ui.close'))} ✕</button>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-white-soft);margin-top:0;">${esc(t('comm.privacyNote'))}</p>
        <form id="cw-submit-form" style="display:flex;flex-direction:column;gap:12px;">
          <input class="input" name="title" required maxlength="80" placeholder="Project Title" />
          <input class="input" name="creator" required maxlength="40" placeholder="Display Alias" />
          <select class="select" name="category">
            <option>Poster Design</option><option>Typography</option><option>Color Study</option><option>Branding</option><option>Composition</option>
          </select>
          <textarea class="textarea" name="description" required rows="3" maxlength="220" placeholder="Description..."></textarea>
          <div style="display:flex;gap:10px;align-items:center;">
            <label style="font-size:0.82rem;">Accent:</label>
            <input type="color" name="accent" value="#F5C928" style="width:46px;height:34px;border:none;background:none;" />
          </div>
          <button type="submit" class="btn btn-primary">${esc(t('comm.submitMod'))}</button>
        </form>
      `, { label: t('comm.modalTitle') });

      document.getElementById('cw-modal-close').addEventListener('click', closeModal);
      document.getElementById('cw-submit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        DC.store.addCommunityWork({
          title: f.title.value.trim(),
          creator: f.creator.value.trim(),
          category: f.category.value,
          description: f.description.value.trim(),
          palette: ['#0B1933', f.accent.value, '#FFFFFF']
        });
        closeModal();
        DC.utils.toast(t('comm.submittedToast'), 'success');
        renderCommunity(root);
      });
    });
  }

  DC.pages = DC.pages || {};
  DC.pages.inspiration = renderInspiration;
  DC.pages.critique = renderCritique;
  DC.pages.resources = renderResources;
  DC.pages.community = renderCommunity;
})(window);
