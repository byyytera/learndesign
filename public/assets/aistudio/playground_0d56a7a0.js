/* ==========================================================================
   NEURON — DESIGN CORNER | Create Hub: Design Playground (Modes A, B, C)
   Strict Navy/Yellow/White palette + Complete EN/AR Support
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  let activeMode = 'A';
  let arrangeGrid = true;
  let arrangeSelected = 'a-head';
  let arrangeFeedback = null;
  let arrangeItems = [
    { id: 'a-img', type: 'shape', shape: 'rect', label: 'FEATURE IMAGE', x: 52, y: 54, w: 38, h: 32, color: '#142746', opacity: 0.95 },
    { id: 'a-head', type: 'text', label: 'Headline', text: 'DESIGN PRINCIPLES', x: 24, y: 58, w: 66, h: 12, fontSize: 28, fontWeight: 800, fontFamily: 'serif', color: '#FFFFFF', align: 'left' },
    { id: 'a-sub', type: 'text', label: 'Subheading', text: 'Spacing, Grids & Whitespace', x: 8, y: 14, w: 60, h: 8, fontSize: 15, fontWeight: 600, fontFamily: 'sans', color: '#F5C928', align: 'left' },
    { id: 'a-body', type: 'text', label: 'Body Block', text: 'Arrange the headline at top, group the subheading beneath it, align edges cleanly, and balance the visual frame.', x: 18, y: 30, w: 58, h: 14, fontSize: 12, fontWeight: 400, fontFamily: 'sans', color: '#DCE3EE', align: 'left' }
  ];

  let activeFixId = 'fix-1';
  let appliedFixes = { 'fix-1': new Set(), 'fix-2': new Set() };

  let composeBg = '#0B1933';
  let composePreview = false;
  let composeSelected = 'c-1';
  let composeElements = [
    { id: 'c-1', kind: 'text', text: 'CREATIVE STUDIO', x: 10, y: 12, w: 80, h: 12, fontSize: 32, fontWeight: 800, fontFamily: 'serif', color: '#FFFFFF', align: 'left', opacity: 1 },
    { id: 'c-2', kind: 'text', text: 'Experiment with shape, scale, color, and alignment.', x: 10, y: 26, w: 68, h: 10, fontSize: 14, fontWeight: 400, fontFamily: 'sans', color: '#DCE3EE', align: 'left', opacity: 1 },
    { id: 'c-3', kind: 'shape', shape: 'circle', label: '', x: 48, y: 44, w: 38, h: 28, color: '#F5C928', opacity: 0.9 },
    { id: 'c-4', kind: 'shape', shape: 'rect', label: 'NEURON', x: 12, y: 54, w: 32, h: 22, color: '#142746', opacity: 0.95 }
  ];

  function renderPlayground(root) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <!-- CREATE HUB SWITCHER -->
          <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.create'))}">
            <button class="hub-subtab active" data-nav="playground" role="tab" aria-selected="true">${esc(t('nav.playground'))}</button>
            <button class="hub-subtab" data-nav="poster-lab" role="tab" aria-selected="false">${esc(t('nav.posterLab'))}</button>
          </div>

          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('create.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.playground'))}</h1>
              <p class="section-lead">${esc(t('create.lead'))}</p>
            </div>
            <div class="filter-bar">
              <button class="filter-pill ${activeMode === 'A' ? 'active' : ''}" data-pgmode="A">${esc(t('pg.modeA'))}</button>
              <button class="filter-pill ${activeMode === 'B' ? 'active' : ''}" data-pgmode="B">${esc(t('pg.modeB'))}</button>
              <button class="filter-pill ${activeMode === 'C' ? 'active' : ''}" data-pgmode="C">${esc(t('pg.modeC'))}</button>
            </div>
          </div>

          <div id="playground-body"></div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-pgmode]').forEach((btn) => {
      btn.addEventListener('click', () => { activeMode = btn.dataset.pgmode; renderPlayground(root); });
    });

    const body = document.getElementById('playground-body');
    if (activeMode === 'A') renderModeA(body, esc, t, isAr);
    else if (activeMode === 'B') renderModeB(body, esc, t, isAr);
    else renderModeC(body, esc, t);
  }

  function renderModeA(container, esc, t, isAr) {
    const sel = arrangeItems.find((i) => i.id === arrangeSelected) || arrangeItems[0];

    container.innerHTML = `
      <div class="studio-shell">
        <div class="studio-panel">
          <span class="tag tag-yellow" style="margin-bottom:10px;">${esc(t('pg.modeA'))}</span>
          <p style="font-size:0.88rem;color:var(--ink-white-soft);margin:8px 0 14px;">${esc(t('pg.aDesc'))}</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <button id="btn-a-grid" class="btn btn-secondary btn-sm">${arrangeGrid ? esc(t('pg.hideGrid')) : esc(t('pg.showGrid'))}</button>
            <button id="btn-a-align" class="btn btn-secondary btn-sm">${esc(t('pg.alignLeft'))}</button>
            <button id="btn-a-reset" class="btn btn-ghost btn-sm">${esc(t('ui.reset'))}</button>
          </div>
          <button id="btn-a-check" class="btn btn-primary" style="width:100%;">${esc(t('pg.checkLayout'))}</button>

          ${arrangeFeedback ? `
            <div style="margin-top:16px;padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
              <div style="font-weight:700;margin-bottom:6px;">${esc(t('poster.scoreTitle'))}: <span class="font-mono" style="color:var(--accent-yellow);">${arrangeFeedback.score}/100</span></div>
              <ul style="margin:0;padding-inline-start:18px;font-size:0.84rem;color:var(--ink-white-soft);">
                ${arrangeFeedback.notes.map((n) => `<li>${esc(n)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>

        <div class="canvas-stage-wrap">
          <div class="poster-canvas ${arrangeGrid ? 'show-grid show-margins' : ''}" id="mode-a-canvas" style="background:#0B1933;">
            ${arrangeItems.map((el) => renderDraggableEl(el, el.id === arrangeSelected, false, esc)).join('')}
          </div>
        </div>

        <div class="studio-panel">
          <h3 style="margin:0 0 10px;font-size:1rem;">${esc(t('pg.selected'))}: ${esc(sel.label)}</h3>
          <div class="font-mono" style="font-size:0.78rem;color:var(--ink-slate);margin-bottom:12px;">
            X:${Math.round(sel.x)}% · Y:${Math.round(sel.y)}% · W:${Math.round(sel.w)}%
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
            ${['left', 'center', 'right'].map((al) => `
              <button class="filter-pill ${sel.align === al ? 'active' : ''}" data-aalign="${al}">${al}</button>
            `).join('')}
          </div>
          ${sel.type === 'text' ? `
            <label style="display:flex;justify-content:space-between;font-size:0.8rem;">
              <span>${esc(t('pg.size'))}</span><span class="font-mono">${sel.fontSize}px</span>
            </label>
            <input id="rng-a-size" class="range-input" type="range" min="11" max="42" value="${sel.fontSize}" />
          ` : ''}
        </div>
      </div>
    `;

    attachCanvasDrag(document.getElementById('mode-a-canvas'), arrangeItems, (id) => { arrangeSelected = id; }, () => renderModeA(container, esc, t, isAr), arrangeGrid);

    document.getElementById('btn-a-grid').addEventListener('click', () => { arrangeGrid = !arrangeGrid; renderModeA(container, esc, t, isAr); });
    document.getElementById('btn-a-align').addEventListener('click', () => {
      arrangeItems.filter((i) => i.type === 'text').forEach((i) => { i.x = 10; i.align = 'left'; });
      renderModeA(container, esc, t, isAr);
    });
    document.getElementById('btn-a-reset').addEventListener('click', () => {
      arrangeItems[0].x = 52; arrangeItems[0].y = 54;
      arrangeItems[1].x = 24; arrangeItems[1].y = 58;
      arrangeItems[2].x = 8; arrangeItems[2].y = 14;
      arrangeItems[3].x = 18; arrangeItems[3].y = 30;
      arrangeFeedback = null;
      renderModeA(container, esc, t, isAr);
    });

    document.getElementById('btn-a-check').addEventListener('click', () => {
      const head = arrangeItems.find((i) => i.id === 'a-head');
      const sub = arrangeItems.find((i) => i.id === 'a-sub');
      const body = arrangeItems.find((i) => i.id === 'a-body');
      const img = arrangeItems.find((i) => i.id === 'a-img');
      const orderOk = head.y < sub.y && sub.y < body.y;
      const aligned = Math.abs(head.x - sub.x) <= 6 && Math.abs(sub.x - body.x) <= 6;
      const marginsOk = arrangeItems.every((i) => i.x >= 5 && i.y >= 5 && i.x + i.w <= 96 && i.y + i.h <= 96);
      const noImgOverlap = img.y >= body.y + body.h - 2 || img.x >= body.x + body.w - 2;
      const score = (orderOk ? 30 : 10) + (aligned ? 25 : 10) + (marginsOk ? 25 : 10) + (noImgOverlap ? 20 : 8);
      arrangeFeedback = {
        score,
        notes: isAr
          ? [
              orderOk ? 'تسلسل رأسي ممتاز (عنوان رئيسي ← فرعي ← نص).' : 'ضع العنوان الرئيسي أعلى الفرعي، والفرعي أعلى النص.',
              aligned ? 'محاذاة نظيفة مشتركة للكتل النصية.' : 'حاذي الكتل النصية على عمود بداية رأسي واحد.',
              marginsOk ? 'هوامش خارجية صحية تؤطّر التصميم.' : 'أبعد كل العناصر 5% على الأقل عن الحواف.',
              noImgOverlap ? 'صورة الميزة مستقلة دون تداخل مع النص.' : 'أبعد الصورة عن ملامسة الكتل النصية.'
            ]
          : [
              orderOk ? 'Great top-to-bottom hierarchy (Headline -> Subheading -> Body).' : 'Place Headline above Subheading, and Subheading above Body.',
              aligned ? 'Clean shared alignment across text blocks.' : 'Align text blocks along a consistent vertical axis.',
              marginsOk ? 'Healthy outer margins frame the composition.' : 'Keep all elements at least 5% away from borders.',
              noImgOverlap ? 'Feature image sits cleanly without colliding with text.' : 'Move Feature Image clear of text blocks.'
            ]
      };
      if (DC.sound) DC.sound.play('feedback');
      renderModeA(container, esc, t, isAr);
    });

    container.querySelectorAll('[data-aalign]').forEach((btn) => {
      btn.addEventListener('click', () => { if (sel.type === 'text') { sel.align = btn.dataset.aalign; renderModeA(container, esc, t, isAr); } });
    });

    const sizeInp = document.getElementById('rng-a-size');
    if (sizeInp) {
      sizeInp.addEventListener('input', (e) => {
        sel.fontSize = Number(e.target.value);
        const n = document.querySelector(`#mode-a-canvas [data-el-id="${sel.id}"]`);
        if (n) n.style.fontSize = sel.fontSize + 'px';
        const lbl = sizeInp.previousElementSibling?.querySelector('.font-mono');
        if (lbl) lbl.textContent = sel.fontSize + 'px';
      });
    }
  }

  function renderModeB(container, esc, t, isAr) {
    const { BROKEN_DESIGNS } = DC.labsData;
    const { BROKEN_AR } = DC.i18nContentAr;
    const item = BROKEN_DESIGNS.find((d) => d.id === activeFixId) || BROKEN_DESIGNS[0];
    const bAr = isAr && BROKEN_AR[item.id];
    const fixes = appliedFixes[item.id] || new Set();
    const solvedCount = fixes.size;
    const totalIssues = item.issues.length;

    container.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <div class="filter-bar">
              ${BROKEN_DESIGNS.map((d) => `
                <button class="filter-pill ${activeFixId === d.id ? 'active' : ''}" data-fixcase="${esc(d.id)}">
                  ${esc(isAr && BROKEN_AR[d.id] ? BROKEN_AR[d.id].title : d.title)}
                </button>
              `).join('')}
            </div>
            <span class="font-mono tag ${solvedCount === totalIssues ? 'tag-success' : 'tag-warning'}">${solvedCount}/${totalIssues}</span>
          </div>
          ${renderBrokenPreview(item.id, fixes)}
        </div>

        <div class="card">
          <span class="tag tag-yellow" style="margin-bottom:8px;">${esc(t('pg.bTag'))}</span>
          <h2 style="margin:4px 0 6px;">${esc(bAr ? bAr.title : item.title)}</h2>
          <p style="margin:0 0 16px;color:var(--ink-white-soft);">${esc(bAr ? bAr.subtitle : item.subtitle)}</p>

          <div style="display:flex;flex-direction:column;gap:12px;">
            ${item.issues.map((iss) => {
              const fixed = fixes.has(iss.id);
              const iAr = bAr && bAr.issues[iss.id];
              return `
                <div style="padding:14px;border-radius:12px;background:var(--bg-navy);border:1px solid ${fixed ? 'var(--status-success)' : 'var(--border-dark)'};">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;">
                    <strong style="font-size:0.95rem;">${esc(iAr ? iAr[0] : iss.label)}</strong>
                    <button class="btn ${fixed ? 'btn-secondary' : 'btn-primary'} btn-sm" data-toggle-fix="${esc(iss.id)}">
                      ${fixed ? esc(t('pg.fixedUndo')) : esc(t('pg.applyFix'))}
                    </button>
                  </div>
                  <p style="margin:0;font-size:0.84rem;color:${fixed ? '#4AD99D' : 'var(--ink-white-soft)'};">
                    ${fixed ? '✓ ' + esc(iAr ? iAr[2] : iss.goodDesc) : esc(iAr ? iAr[1] : iss.badDesc)}
                  </p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-fixcase]').forEach((btn) => {
      btn.addEventListener('click', () => { activeFixId = btn.dataset.fixcase; renderModeB(container, esc, t, isAr); });
    });

    container.querySelectorAll('[data-toggle-fix]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleFix;
        if (fixes.has(id)) fixes.delete(id);
        else fixes.add(id);
        appliedFixes[item.id] = fixes;
        if (fixes.size === totalIssues) {
          if (DC.sound) DC.sound.play('success');
          DC.utils.toast(t('pg.allFixedToast'), 'success');
        }
        renderModeB(container, esc, t, isAr);
      });
    });
  }

  function renderBrokenPreview(id, fixes) {
    if (id === 'fix-1') {
      const cOk = fixes.has('contrast');
      const hOk = fixes.has('hierarchy');
      const aOk = fixes.has('alignment');
      const clOk = fixes.has('clutter');
      return `
        <div style="
          background:${cOk ? '#0B1933' : '#26436E'};
          padding:${clOk ? '32px' : '10px'};
          border-radius:12px;
          border:${clOk ? '1px solid rgba(245,201,40,0.45)' : '4px dashed #F5C928'};
          text-align:${aOk ? 'start' : 'center'};
          direction:ltr;
        ">
          ${!clOk ? `<div style="background:#F5C928;color:#17191F;font-weight:800;font-size:0.75rem;padding:4px;margin-bottom:8px;">★ ★ ★ DON'T MISS THIS ★ ★ ★</div>` : ''}
          <div style="font-family:var(--font-mono);font-size:0.75rem;color:${cOk ? '#F5C928' : '#4E6B94'};margin-bottom:6px;text-align:${aOk ? 'left' : 'right'};">
            NEURON DESIGN NIGHT · MAY 22
          </div>
          <h3 style="margin:0 0 10px;font-family:var(--font-editorial);font-size:${hOk ? '2rem' : '1rem'};font-weight:${hOk ? '700' : '500'};color:${cOk ? '#FFFFFF' : '#58749E'};line-height:1.12;text-align:${aOk ? 'left' : 'center'};">
            Visual Storytelling Workshop
          </h3>
          <p style="margin:0 0 18px;font-size:${hOk ? '0.95rem' : '1rem'};color:${cOk ? '#DCE3EE' : '#516B91'};text-align:${aOk ? 'left' : 'justify'};">
            Learn how hierarchy, margins, and value contrast turn noisy flyers into confident studio communications.
          </p>
          <span style="display:inline-block;padding:10px 20px;border-radius:999px;background:${cOk ? '#F5C928' : '#40608A'};color:${cOk ? '#17191F' : '#738EAD'};font-weight:700;font-size:0.86rem;">
            Reserve Seat
          </span>
        </div>
      `;
    }

    const pOk = fixes.has('proximity');
    const fOk = fixes.has('font');
    const ctaOk = fixes.has('cta');
    return `
      <div style="background:#FFFFFF;color:#17191F;padding:28px;border-radius:12px;direction:ltr;">
        <div style="font-size:0.75rem;color:#525B6B;margin-bottom:${pOk ? '22px' : '4px'};">PREVIOUS CARD ENDED HERE</div>
        <h3 style="margin:0 0 ${pOk ? '8px' : '28px'};font-family:${fOk ? 'var(--font-editorial)' : 'var(--font-ui)'};font-size:1.5rem;">
          Color Contrast Audit
        </h3>
        <p style="margin:0 0 18px;font-family:${fOk ? 'var(--font-body)' : "'Dancing Script', cursive"};text-transform:${fOk ? 'none' : 'uppercase'};font-size:0.95rem;line-height:1.55;color:#525B6B;">
          Verify foreground and background readability before shipping your club posters or web interfaces.
        </p>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <span style="padding:5px 11px;border-radius:999px;background:#F4F6FA;color:#525B6B;font-size:0.78rem;font-weight:600;">Accessibility</span>
          <span style="padding:${ctaOk ? '10px 20px' : '5px 11px'};border-radius:999px;background:${ctaOk ? '#F5C928' : '#F4F6FA'};color:${ctaOk ? '#17191F' : '#525B6B'};font-size:${ctaOk ? '0.88rem' : '0.78rem'};font-weight:700;">
            Join Session
          </span>
        </div>
      </div>
    `;
  }

  function renderModeC(container, esc, t) {
    const sel = composeElements.find((e) => e.id === composeSelected) || composeElements[0];

    container.innerHTML = `
      <div class="studio-shell">
        <div class="studio-panel" style="display:flex;flex-direction:column;gap:12px;">
          <span class="tag tag-yellow">${esc(t('pg.cTag'))}</span>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button id="c-add-text" class="btn btn-secondary btn-sm">${esc(t('pg.addText'))}</button>
            <button id="c-add-rect" class="btn btn-secondary btn-sm">${esc(t('pg.addRect'))}</button>
            <button id="c-add-circle" class="btn btn-secondary btn-sm">${esc(t('pg.addCircle'))}</button>
            <button id="c-toggle-prev" class="btn btn-secondary btn-sm">${composePreview ? esc(t('ui.editMode')) : esc(t('ui.preview'))}</button>
          </div>
          <div>
            <label for="c-bg-color" style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('pg.canvasBg'))}</label>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <input id="c-bg-color" type="color" value="${composeBg}" style="width:48px;height:36px;border:none;background:none;cursor:pointer;" />
              <button class="btn btn-ghost btn-sm" data-cbg="#0B1933">Navy</button>
              <button class="btn btn-ghost btn-sm" data-cbg="#FFFFFF">White</button>
            </div>
          </div>
          <button id="c-export-png" class="btn btn-primary">${esc(t('ui.exportPng'))}</button>
        </div>

        <div class="canvas-stage-wrap">
          <div class="poster-canvas ${composePreview ? '' : 'show-margins'}" id="mode-c-canvas" style="background:${composeBg};">
            ${composeElements.map((el) => renderDraggableEl(el, !composePreview && el.id === composeSelected, composePreview, esc)).join('')}
          </div>
        </div>

        <div class="studio-panel" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3 style="margin:0;font-size:1rem;">${esc(t('pg.elProps'))}</h3>
            ${composeElements.length > 1 && sel ? `<button id="c-del-el" class="btn btn-ghost btn-sm" style="color:var(--status-error);">${esc(t('ui.delete'))}</button>` : ''}
          </div>
          ${sel ? `
            ${sel.kind === 'text' ? `
              <label style="font-size:0.78rem;">${esc(t('pg.textContent'))}</label>
              <input id="c-el-text" class="input" value="${esc(sel.text)}" />
              <label style="display:flex;justify-content:space-between;font-size:0.78rem;"><span>${esc(t('pg.size'))}</span><span class="font-mono">${sel.fontSize}px</span></label>
              <input id="c-el-size" class="range-input" type="range" min="11" max="54" value="${sel.fontSize}" />
              <div class="filter-bar">
                <button class="filter-pill ${sel.fontFamily === 'serif' ? 'active' : ''}" data-cfont="serif">Serif</button>
                <button class="filter-pill ${sel.fontFamily === 'sans' ? 'active' : ''}" data-cfont="sans">Sans</button>
                <button class="filter-pill ${sel.fontFamily === 'mono' ? 'active' : ''}" data-cfont="mono">Mono</button>
              </div>
              <div class="filter-bar">
                ${['left', 'center', 'right'].map((al) => `<button class="filter-pill ${sel.align === al ? 'active' : ''}" data-calign="${al}">${al}</button>`).join('')}
              </div>
            ` : `
              <label style="font-size:0.78rem;">${esc(t('pg.shapeLabel'))}</label>
              <input id="c-el-label" class="input" value="${esc(sel.label || '')}" />
            `}
            <div>
              <label style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('pg.color'))}</label>
              <input id="c-el-color" type="color" value="${sel.color}" style="width:100%;height:36px;border:none;background:none;cursor:pointer;" />
            </div>
            <label style="display:flex;justify-content:space-between;font-size:0.78rem;"><span>${esc(t('pg.opacity'))}</span><span class="font-mono">${Math.round((sel.opacity ?? 1) * 100)}%</span></label>
            <input id="c-el-opacity" class="range-input" type="range" min="0.15" max="1" step="0.05" value="${sel.opacity ?? 1}" />
          ` : ''}
        </div>
      </div>
    `;

    if (!composePreview) {
      attachCanvasDrag(document.getElementById('mode-c-canvas'), composeElements, (id) => { composeSelected = id; }, () => renderModeC(container, esc, t), false);
    }

    document.getElementById('c-add-text').addEventListener('click', () => {
      const id = 'c-' + Date.now();
      composeElements.push({ id, kind: 'text', text: 'NEW HEADLINE', x: 14, y: 40, w: 68, h: 10, fontSize: 22, fontWeight: 700, fontFamily: 'sans', color: composeBg === '#FFFFFF' ? '#17191F' : '#FFFFFF', align: 'left', opacity: 1 });
      composeSelected = id;
      renderModeC(container, esc, t);
    });
    document.getElementById('c-add-rect').addEventListener('click', () => {
      const id = 'c-' + Date.now();
      composeElements.push({ id, kind: 'shape', shape: 'rect', label: '', x: 20, y: 35, w: 30, h: 20, color: '#F5C928', opacity: 0.9 });
      composeSelected = id;
      renderModeC(container, esc, t);
    });
    document.getElementById('c-add-circle').addEventListener('click', () => {
      const id = 'c-' + Date.now();
      composeElements.push({ id, kind: 'shape', shape: 'circle', label: '', x: 42, y: 38, w: 28, h: 21, color: '#142746', opacity: 0.9 });
      composeSelected = id;
      renderModeC(container, esc, t);
    });
    document.getElementById('c-toggle-prev').addEventListener('click', () => { composePreview = !composePreview; renderModeC(container, esc, t); });
    document.getElementById('c-bg-color').addEventListener('input', (e) => { composeBg = e.target.value; renderModeC(container, esc, t); });
    container.querySelectorAll('[data-cbg]').forEach((b) => { b.addEventListener('click', () => { composeBg = b.dataset.cbg; renderModeC(container, esc, t); }); });
    document.getElementById('c-export-png').addEventListener('click', () => {
      DC.utils.exportCompositionPng(composeElements, composeBg, 'design-corner-playground.png');
    });

    if (sel) {
      const delBtn = document.getElementById('c-del-el');
      if (delBtn) delBtn.addEventListener('click', () => {
        composeElements = composeElements.filter((e) => e.id !== sel.id);
        composeSelected = composeElements[0]?.id || null;
        renderModeC(container, esc, t);
      });
      const txt = document.getElementById('c-el-text');
      if (txt) txt.addEventListener('input', (e) => { sel.text = e.target.value; renderModeC(container, esc, t); document.getElementById('c-el-text')?.focus(); });
      const sz = document.getElementById('c-el-size');
      if (sz) sz.addEventListener('input', (e) => {
        sel.fontSize = Number(e.target.value);
        const n = document.querySelector(`#mode-c-canvas [data-el-id="${sel.id}"]`);
        if (n) n.style.fontSize = sel.fontSize + 'px';
        const lbl = sz.previousElementSibling?.querySelector('.font-mono');
        if (lbl) lbl.textContent = sel.fontSize + 'px';
      });
      const lbl = document.getElementById('c-el-label');
      if (lbl) lbl.addEventListener('input', (e) => { sel.label = e.target.value; renderModeC(container, esc, t); document.getElementById('c-el-label')?.focus(); });
      const col = document.getElementById('c-el-color');
      if (col) col.addEventListener('input', (e) => {
        sel.color = e.target.value;
        const n = document.querySelector(`#mode-c-canvas [data-el-id="${sel.id}"]`);
        if (n) { if (sel.kind === 'shape') n.style.background = sel.color; else n.style.color = sel.color; }
      });
      const op = document.getElementById('c-el-opacity');
      if (op) op.addEventListener('input', (e) => {
        sel.opacity = Number(e.target.value);
        const n = document.querySelector(`#mode-c-canvas [data-el-id="${sel.id}"]`);
        if (n) n.style.opacity = sel.opacity;
        const lbl2 = op.previousElementSibling?.querySelector('.font-mono');
        if (lbl2) lbl2.textContent = Math.round(sel.opacity * 100) + '%';
      });
      container.querySelectorAll('[data-cfont]').forEach((b) => b.addEventListener('click', () => { sel.fontFamily = b.dataset.cfont; renderModeC(container, esc, t); }));
      container.querySelectorAll('[data-calign]').forEach((b) => b.addEventListener('click', () => { sel.align = b.dataset.calign; renderModeC(container, esc, t); }));
    }
  }

  function renderDraggableEl(el, isSelected, previewOnly, esc) {
    const isShape = el.kind === 'shape' || el.type === 'shape';
    const fontCss =
      el.fontFamily === 'serif' ? 'var(--font-editorial)' : el.fontFamily === 'mono' ? 'var(--font-mono)' : 'var(--font-ui)';
    const radius = el.shape === 'circle' ? '50%' : '8px';
    const commonStyle = `
      left:${el.x}%;top:${el.y}%;width:${el.w}%;
      height:${isShape ? el.h + '%' : 'auto'};
      min-height:${isShape ? el.h + '%' : '24px'};
      opacity:${el.opacity ?? 1};
      ${previewOnly ? 'pointer-events:none;border-color:transparent;' : ''}
    `;

    if (isShape) {
      return `
        <div class="canvas-element ${isSelected ? 'selected' : ''}" tabindex="${previewOnly ? -1 : 0}" data-el-id="${esc(el.id)}" style="${commonStyle}background:${el.color};border-radius:${radius};display:grid;place-items:center;color:${el.color === '#FFFFFF' || el.color === '#F5C928' ? '#17191F' : '#FFFFFF'};font-weight:800;font-size:0.85rem;letter-spacing:0.08em;border:1px solid rgba(255,255,255,0.18);">
          <span>${esc(el.label || '')}</span>
          ${!previewOnly ? '<span class="resize-handle" data-resize="1"></span>' : ''}
        </div>
      `;
    }

    return `
      <div class="canvas-element ${isSelected ? 'selected' : ''}" tabindex="${previewOnly ? -1 : 0}" data-el-id="${esc(el.id)}" style="${commonStyle}font-family:${fontCss};font-size:${el.fontSize}px;font-weight:${el.fontWeight || 600};color:${el.color};text-align:${el.align || 'left'};">
        ${esc(el.text)}
        ${!previewOnly ? '<span class="resize-handle" data-resize="1"></span>' : ''}
      </div>
    `;
  }

  function attachCanvasDrag(canvas, list, onSelect, onDone, snapGrid) {
    if (!canvas) return;
    canvas.querySelectorAll('.canvas-element').forEach((node) => {
      node.addEventListener('keydown', (e) => {
        const id = node.dataset.elId;
        const item = list.find((x) => x.id === id);
        if (!item) return;
        const step = e.shiftKey ? 5 : 2;
        let moved = false;
        if (e.key === 'ArrowLeft') { item.x = Math.max(0, item.x - step); moved = true; }
        if (e.key === 'ArrowRight') { item.x = Math.min(96 - item.w, item.x + step); moved = true; }
        if (e.key === 'ArrowUp') { item.y = Math.max(0, item.y - step); moved = true; }
        if (e.key === 'ArrowDown') { item.y = Math.min(94, item.y + step); moved = true; }
        if (moved) {
          e.preventDefault();
          onSelect(id);
          onDone();
        }
      });

      node.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const id = node.dataset.elId;
        const item = list.find((x) => x.id === id);
        if (!item) return;
        onSelect(id);

        const isResize = Boolean(e.target.dataset.resize);
        const rect = canvas.getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = item.x;
        const origY = item.y;
        const origW = item.w;
        const origH = item.h || 14;

        node.setPointerCapture(e.pointerId);

        const onMove = (ev) => {
          const dxPct = ((ev.clientX - startX) / rect.width) * 100;
          const dyPct = ((ev.clientY - startY) / rect.height) * 100;
          if (isResize) {
            item.w = Math.max(12, Math.min(96 - item.x, Math.round(origW + dxPct)));
            item.h = Math.max(6, Math.min(96 - item.y, Math.round(origH + dyPct)));
            node.style.width = item.w + '%';
            if (item.kind === 'shape' || item.type === 'shape') node.style.height = item.h + '%';
          } else {
            let nx = Math.max(0, Math.min(96 - item.w, origX + dxPct));
            let ny = Math.max(0, Math.min(94, origY + dyPct));
            if (snapGrid) { nx = Math.round(nx / 2.5) * 2.5; ny = Math.round(ny / 2.5) * 2.5; }
            item.x = Number(nx.toFixed(1));
            item.y = Number(ny.toFixed(1));
            node.style.left = item.x + '%';
            node.style.top = item.y + '%';
          }
        };

        const onUp = () => {
          node.removeEventListener('pointermove', onMove);
          node.removeEventListener('pointerup', onUp);
          onDone();
        };

        node.addEventListener('pointermove', onMove);
        node.addEventListener('pointerup', onUp);
      });
    });
  }

  DC.playgroundShared = { renderDraggableEl, attachCanvasDrag };
  DC.pages = DC.pages || {};
  DC.pages.playground = renderPlayground;
})(window);
