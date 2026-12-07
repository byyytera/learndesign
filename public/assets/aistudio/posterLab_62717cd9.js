/* ==========================================================================
   NEURON — DESIGN CORNER | Create Hub: Poster Composition Lab (EN / AR)
   Mouse, touch, and keyboard arrow-key accessible poster composition studio.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  let activeExerciseId = 'poster-ex-1';
  let activeLevelFilter = 'All';
  let workingElements = null;
  let workingBg = '#0B1933';
  let selectedElId = null;
  let showGrid = true;
  let showMargins = true;
  let previewMode = false;
  let showHint = false;
  let evaluation = null;

  function loadExercise(exId) {
    const list = DC.posterData.getPosterExercises();
    const ex = list.find((e) => e.id === exId) || list[0];
    activeExerciseId = ex.id;
    workingElements = structuredClone(ex.elements);
    workingBg = ex.bgColor || '#0B1933';
    selectedElId = workingElements[0]?.id || null;
    evaluation = null;
    showHint = false;
    previewMode = false;
  }

  function renderPosterLab(root) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { POSTER_AR, getPosterFeedbackAr } = DC.i18nContentAr;

    const exercises = DC.posterData.getPosterExercises();
    if (!workingElements) loadExercise(activeExerciseId);

    const currentEx = exercises.find((e) => e.id === activeExerciseId) || exercises[0];
    const exAr = isAr && POSTER_AR[currentEx.id];
    const filteredEx = exercises.filter((e) => activeLevelFilter === 'All' || e.level === activeLevelFilter);
    const sel = workingElements.find((e) => e.id === selectedElId) || workingElements[0];
    const bestScores = DC.store.getState().posterBestScores || {};
    const { renderDraggableEl, attachCanvasDrag } = DC.playgroundShared;

    const currentIdx = exercises.findIndex((e) => e.id === currentEx.id);
    const nextEx = currentIdx < exercises.length - 1 ? exercises[currentIdx + 1] : null;
    const lvlText = (lvl) =>
      lvl === 'All' ? t('ui.all') : lvl === 'Beginner' ? t('ui.beginner') : lvl === 'Intermediate' ? t('ui.intermediate') : lvl === 'Advanced' ? t('ui.advanced') : t('ui.expert');

    const shownEval = evaluation && isAr ? getPosterFeedbackAr(evaluation) : evaluation;

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <!-- CREATE HUB SWITCHER -->
          <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.create'))}">
            <button class="hub-subtab" data-nav="playground" role="tab" aria-selected="false">${esc(t('nav.playground'))}</button>
            <button class="hub-subtab active" data-nav="poster-lab" role="tab" aria-selected="true">${esc(t('nav.posterLab'))}</button>
          </div>

          <div class="section-header-row" style="margin-bottom:16px;">
            <div>
              <span class="eyebrow">${esc(t('poster.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('poster.title'))}</h1>
              <p class="section-lead">${esc(t('poster.lead'))}</p>
            </div>
            <div class="filter-bar">
              ${['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'].map((lvl) => `
                <button class="filter-pill ${activeLevelFilter === lvl ? 'active' : ''}" data-plvl="${lvl}">${esc(lvlText(lvl))}</button>
              `).join('')}
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px, 100%),1fr));gap:10px;margin-bottom:20px;">
            ${filteredEx.map((ex) => {
              const best = bestScores[ex.id];
              const pAr = isAr && POSTER_AR[ex.id];
              return `
                <button class="card" data-pex="${esc(ex.id)}" style="padding:12px 14px;text-align:start;cursor:pointer;border-color:${ex.id === currentEx.id ? 'var(--accent-yellow)' : 'var(--border-dark)'};background:${ex.id === currentEx.id ? 'rgba(245,201,40,0.12)' : 'var(--bg-navy-alt)'};">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                    <span class="tag tag-yellow">${esc(lvlText(ex.level))}</span>
                    ${best ? `<span class="font-mono" style="font-size:0.75rem;color:var(--accent-yellow);">${esc(t('poster.best'))}: ${best}%</span>` : ''}
                  </div>
                  <div style="font-weight:700;font-size:0.88rem;">${esc(pAr ? `${pAr.number}: ${pAr.title.split('—')[0]}` : `${ex.number}: ${ex.title.split('—')[0]}`)}</div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="studio-shell">
            <div class="studio-panel" style="display:flex;flex-direction:column;gap:12px;">
              <div>
                <span class="tag tag-yellow">${esc(lvlText(currentEx.level))} · ${esc(exAr ? exAr.number : currentEx.number)}</span>
                <h2 style="margin:8px 0 6px;font-size:1.12rem;">${esc(exAr ? exAr.title : currentEx.title)}</h2>
                <p style="margin:0;font-size:0.87rem;color:var(--ink-white-soft);">${esc(exAr ? exAr.brief : currentEx.brief)}</p>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button id="p-toggle-grid" class="btn btn-secondary btn-sm">${showGrid ? esc(t('poster.gridOn')) : esc(t('poster.gridOff'))}</button>
                <button id="p-toggle-margins" class="btn btn-secondary btn-sm">${showMargins ? esc(t('poster.marginsOn')) : esc(t('poster.marginsOff'))}</button>
                <button id="p-toggle-preview" class="btn btn-secondary btn-sm">${previewMode ? esc(t('ui.editMode')) : esc(t('ui.preview'))}</button>
                <button id="p-btn-hint" class="btn btn-ghost btn-sm">${esc(t('ui.hint'))}</button>
                <button id="p-btn-reset" class="btn btn-ghost btn-sm">${esc(t('ui.reset'))}</button>
              </div>

              ${showHint ? `
                <div style="padding:10px 12px;border-radius:10px;background:rgba(245,201,40,0.12);border:1px solid var(--border-dark-yellow);font-size:0.84rem;">
                  <strong>${esc(t('poster.hintLabel'))}:</strong> ${esc(exAr ? exAr.hint : currentEx.hint)}
                </div>
              ` : ''}

              <button id="p-btn-evaluate" class="btn btn-primary">${esc(t('poster.evalBtn'))}</button>
              <button id="p-btn-export" class="btn btn-secondary btn-sm">${esc(t('poster.exportBtn'))}</button>

              ${shownEval ? `
                <div style="padding:14px;background:var(--bg-navy);border-radius:12px;border:1px solid ${shownEval.total >= 75 ? 'var(--status-success)' : 'var(--accent-yellow)'};">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
                    <strong>${esc(t('poster.scoreTitle'))}</strong>
                    <span class="font-mono" style="font-size:1.55rem;font-weight:800;color:var(--accent-yellow);">${shownEval.total}/100</span>
                  </div>
                  <p style="margin:0 0 10px;font-size:0.84rem;color:var(--ink-white-soft);">${esc(shownEval.explanation)}</p>
                  <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:10px;font-size:0.78rem;">
                    ${Object.entries(shownEval.criteria).map(([k, v]) => `
                      <div style="display:flex;justify-content:space-between;">
                        <span>${esc(k)}</span><span class="font-mono">${v}</span>
                      </div>
                    `).join('')}
                  </div>
                  ${shownEval.positives.length ? `
                    <div style="font-size:0.8rem;color:#4AD99D;margin-bottom:6px;">
                      <strong>${esc(t('poster.strengths'))}:</strong>
                      <ul style="margin:4px 0 0;padding-inline-start:16px;">${shownEval.positives.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
                    </div>
                  ` : ''}
                  ${shownEval.improvements.length ? `
                    <div style="font-size:0.8rem;color:var(--accent-yellow);">
                      <strong>${esc(t('poster.improvements'))}:</strong>
                      <ul style="margin:4px 0 0;padding-inline-start:16px;">${shownEval.improvements.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
                    </div>
                  ` : ''}
                  <div style="display:flex;gap:8px;margin-top:12px;">
                    <button id="p-btn-retry" class="btn btn-secondary btn-sm">${esc(t('ui.retry'))}</button>
                    ${nextEx ? `<button id="p-btn-next" class="btn btn-primary btn-sm">${esc(t('poster.nextEx'))} →</button>` : ''}
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="canvas-stage-wrap">
              <div class="poster-canvas ${showGrid && !previewMode ? 'show-grid' : ''} ${showMargins && !previewMode ? 'show-margins' : ''}" id="poster-lab-canvas" style="background:${workingBg};">
                ${workingElements.map((el) => renderDraggableEl(el, !previewMode && el.id === selectedElId, previewMode, esc)).join('')}
              </div>
              <div style="font-size:0.78rem;color:var(--ink-slate);text-align:center;">
                ${esc(t('poster.tipDrag'))}
              </div>
            </div>

            <div class="studio-panel" style="display:flex;flex-direction:column;gap:12px;">
              <h3 style="margin:0;font-size:1rem;">${esc(t('poster.inspector'))}</h3>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${workingElements.map((el) => `
                  <button class="filter-pill ${el.id === selectedElId ? 'active' : ''}" data-psel="${esc(el.id)}" style="font-size:0.74rem;padding:4px 10px;">
                    ${esc(el.label || el.id)}
                  </button>
                `).join('')}
              </div>

              ${sel ? `
                <div style="padding-top:8px;border-top:1px solid var(--border-dark);display:flex;flex-direction:column;gap:10px;">
                  <div class="font-mono" style="font-size:0.76rem;color:var(--ink-slate);">
                    X:${Math.round(sel.x)}% Y:${Math.round(sel.y)}% W:${Math.round(sel.w)}%
                  </div>

                  ${sel.type === 'text' ? `
                    <div>
                      <label style="display:flex;justify-content:space-between;font-size:0.8rem;">
                        <span>${esc(t('poster.fontSize'))}</span><span class="font-mono">${sel.fontSize}px</span>
                      </label>
                      <input id="pi-size" class="range-input" type="range" min="10" max="52" value="${sel.fontSize}" />
                    </div>
                    <div>
                      <label style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('poster.tier'))}</label>
                      <div class="filter-bar">
                        <button class="filter-pill" data-ptier="primary">34px</button>
                        <button class="filter-pill" data-ptier="secondary">18px</button>
                        <button class="filter-pill" data-ptier="meta">12px</button>
                      </div>
                    </div>
                    <div>
                      <label style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('poster.fontAlign'))}</label>
                      <div class="filter-bar" style="margin-bottom:6px;">
                        ${['serif', 'sans', 'mono'].map((ff) => `<button class="filter-pill ${sel.fontFamily === ff ? 'active' : ''}" data-pfont="${ff}">${ff}</button>`).join('')}
                      </div>
                      <div class="filter-bar">
                        ${['left', 'center', 'right'].map((al) => `<button class="filter-pill ${sel.align === al ? 'active' : ''}" data-palign="${al}">${al}</button>`).join('')}
                      </div>
                    </div>
                  ` : `
                    <div>
                      <label style="display:flex;justify-content:space-between;font-size:0.8rem;">
                        <span>${esc(t('pg.opacity'))}</span><span class="font-mono">${Math.round((sel.opacity ?? 1) * 100)}%</span>
                      </label>
                      <input id="pi-opacity" class="range-input" type="range" min="0.2" max="1" step="0.05" value="${sel.opacity ?? 1}" />
                    </div>
                  `}

                  <div>
                    <label style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('poster.elColor'))}</label>
                    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                      <input id="pi-color" type="color" value="${sel.color}" style="width:48px;height:36px;border:none;background:none;cursor:pointer;" />
                      <button class="btn btn-ghost btn-sm" data-pcol="#F5C928">Yellow</button>
                      <button class="btn btn-ghost btn-sm" data-pcol="#FFFFFF">White</button>
                      <button class="btn btn-ghost btn-sm" data-pcol="#0B1933">Navy</button>
                    </div>
                  </div>

                  <div>
                    <label style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('poster.quickAlign'))}</label>
                    <div class="filter-bar">
                      <button class="filter-pill" data-psnap="left">8%</button>
                      <button class="filter-pill" data-psnap="center">Center</button>
                      <button class="filter-pill" data-psnap="right">92%</button>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    if (!previewMode) {
      attachCanvasDrag(
        document.getElementById('poster-lab-canvas'),
        workingElements,
        (id) => { selectedElId = id; },
        () => renderPosterLab(root),
        showGrid
      );
    }

    root.querySelectorAll('[data-plvl]').forEach((btn) => btn.addEventListener('click', () => { activeLevelFilter = btn.dataset.plvl; renderPosterLab(root); }));
    root.querySelectorAll('[data-pex]').forEach((btn) => btn.addEventListener('click', () => { loadExercise(btn.dataset.pex); renderPosterLab(root); }));

    document.getElementById('p-toggle-grid').addEventListener('click', () => { showGrid = !showGrid; renderPosterLab(root); });
    document.getElementById('p-toggle-margins').addEventListener('click', () => { showMargins = !showMargins; renderPosterLab(root); });
    document.getElementById('p-toggle-preview').addEventListener('click', () => { previewMode = !previewMode; renderPosterLab(root); });
    document.getElementById('p-btn-hint').addEventListener('click', () => { showHint = !showHint; renderPosterLab(root); });
    document.getElementById('p-btn-reset').addEventListener('click', () => { loadExercise(currentEx.id); renderPosterLab(root); });
    document.getElementById('p-btn-export').addEventListener('click', () => {
      DC.utils.exportCompositionPng(workingElements, workingBg, `${currentEx.id}.png`);
    });
    document.getElementById('p-btn-evaluate').addEventListener('click', () => {
      evaluation = DC.posterData.evaluateComposition(workingElements, workingBg);
      DC.store.recordPosterScore(currentEx.id, currentEx.title, evaluation.total);
      if (DC.sound) DC.sound.play(evaluation.total >= 75 ? 'success' : 'feedback');
      DC.utils.toast(`${t('poster.scoreTitle')}: ${evaluation.total}/100`, evaluation.total >= 75 ? 'success' : 'info');
      renderPosterLab(root);
    });

    document.getElementById('p-btn-retry')?.addEventListener('click', () => { loadExercise(currentEx.id); renderPosterLab(root); });
    const nextBtn = document.getElementById('p-btn-next');
    if (nextBtn && nextEx) nextBtn.addEventListener('click', () => { loadExercise(nextEx.id); renderPosterLab(root); });

    root.querySelectorAll('[data-psel]').forEach((btn) => btn.addEventListener('click', () => { selectedElId = btn.dataset.psel; renderPosterLab(root); }));

    if (sel) {
      const liveNode = () => document.querySelector(`#poster-lab-canvas [data-el-id="${sel.id}"]`);
      const sz = document.getElementById('pi-size');
      if (sz) sz.addEventListener('input', (e) => {
        sel.fontSize = Number(e.target.value);
        const n = liveNode();
        if (n) n.style.fontSize = sel.fontSize + 'px';
        const lbl = sz.previousElementSibling?.querySelector('.font-mono');
        if (lbl) lbl.textContent = sel.fontSize + 'px';
      });
      const op = document.getElementById('pi-opacity');
      if (op) op.addEventListener('input', (e) => {
        sel.opacity = Number(e.target.value);
        const n = liveNode();
        if (n) n.style.opacity = sel.opacity;
        const lbl = op.previousElementSibling?.querySelector('.font-mono');
        if (lbl) lbl.textContent = Math.round(sel.opacity * 100) + '%';
      });
      const col = document.getElementById('pi-color');
      if (col) col.addEventListener('input', (e) => {
        sel.color = e.target.value;
        const n = liveNode();
        if (n) { if (sel.type === 'shape') n.style.background = sel.color; else n.style.color = sel.color; }
      });

      root.querySelectorAll('[data-pcol]').forEach((b) => b.addEventListener('click', () => { sel.color = b.dataset.pcol; renderPosterLab(root); }));
      root.querySelectorAll('[data-pfont]').forEach((b) => b.addEventListener('click', () => { sel.fontFamily = b.dataset.pfont; renderPosterLab(root); }));
      root.querySelectorAll('[data-palign]').forEach((b) => b.addEventListener('click', () => { sel.align = b.dataset.palign; renderPosterLab(root); }));
      root.querySelectorAll('[data-ptier]').forEach((b) => b.addEventListener('click', () => {
        const tier = b.dataset.ptier;
        if (tier === 'primary') { sel.fontSize = 34; sel.fontWeight = 800; }
        else if (tier === 'secondary') { sel.fontSize = 18; sel.fontWeight = 600; }
        else { sel.fontSize = 12; sel.fontWeight = 700; }
        renderPosterLab(root);
      }));
      root.querySelectorAll('[data-psnap]').forEach((b) => b.addEventListener('click', () => {
        const s = b.dataset.psnap;
        if (s === 'left') sel.x = 8;
        else if (s === 'center') sel.x = Math.max(4, Math.round((100 - sel.w) / 2));
        else sel.x = Math.max(4, 92 - sel.w);
        renderPosterLab(root);
      }));
    }
  }

  DC.pages = DC.pages || {};
  DC.pages.posterLab = renderPosterLab;
})(window);
