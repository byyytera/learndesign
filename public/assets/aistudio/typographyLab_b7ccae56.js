/* ==========================================================================
   NEURON — DESIGN CORNER | Labs Hub: Interactive Typography Lab (EN / AR)
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  const state = {
    headFontId: 'f-playfair',
    bodyFontId: 'f-inter',
    headTextEn: 'Visual Hierarchy & Editorial Craft',
    bodyTextEn: 'Typography controls both reading speed and emotional voice. Experiment with font pairings, weight contrast, letter spacing, and line height to see how composition clarity transforms.',
    headTextAr: 'التسلسل البصري وجودة القراءة',
    bodyTextAr: 'تتحكم الخطوط في سرعة القراءة ونبرة التصميم معًا. جرّب المزاوجة بين خط العنوان وخط المتن، وعدّل الحجم والسُمك وارتفاع السطر مباشرة.',
    headSize: 40,
    bodySize: 17,
    headWeight: 700,
    letterSpacing: 0,
    lineHeight: 1.65,
    align: 'start',
    theme: 'dark',
    scenarioId: 'ts-1',
    scenarioFeedback: null
  };

  function renderTypographyLab(root) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { getFonts, TYPOGRAPHY_SCENARIOS } = DC.labsData;
    const { TYPO_SCENARIOS_AR, FONT_NOTES_AR } = DC.i18nContentAr;
    const fonts = getFonts();

    if (isAr && state.headFontId === 'f-playfair' && state.bodyFontId === 'f-inter') {
      // Keep user's explicit choices if changed, or provide helpful bilingual fonts in list
    }

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <!-- LABS HUB SWITCHER -->
          <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.labs'))}">
            <button class="hub-subtab" data-nav="color-lab" role="tab" aria-selected="false">${esc(t('nav.colorLab'))}</button>
            <button class="hub-subtab active" data-nav="typography-lab" role="tab" aria-selected="true">${esc(t('nav.typographyLab'))}</button>
          </div>

          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('labs.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.typographyLab'))}</h1>
              <p class="section-lead">${esc(t('labs.lead'))}</p>
            </div>
            <div class="filter-bar">
              <button class="filter-pill ${state.theme === 'dark' ? 'active' : ''}" data-ttheme="dark">${esc(t('typo.darkPrev'))}</button>
              <button class="filter-pill ${state.theme === 'light' ? 'active' : ''}" data-ttheme="light">${esc(t('typo.lightPrev'))}</button>
            </div>
          </div>

          <div class="type-lab-grid" style="margin-bottom:30px;">
            <div class="card" style="display:flex;flex-direction:column;gap:12px;">
              <h2 style="margin:0;font-size:1.1rem;">${esc(t('typo.controlsTitle'))}</h2>

              <div>
                <label for="sel-head-font" style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">${esc(t('typo.headFont'))}</label>
                <select id="sel-head-font" class="select">
                  ${fonts.map((f) => `<option value="${esc(f.id)}" ${f.id === state.headFontId ? 'selected' : ''}>${esc(f.name)} (${esc(f.category)})</option>`).join('')}
                </select>
              </div>

              <div>
                <label for="sel-body-font" style="display:block;font-size:0.8rem;font-weight:700;margin-bottom:4px;">${esc(t('typo.bodyFont'))}</label>
                <select id="sel-body-font" class="select">
                  ${fonts.map((f) => `<option value="${esc(f.id)}" ${f.id === state.bodyFontId ? 'selected' : ''}>${esc(f.name)} (${esc(f.category)})</option>`).join('')}
                </select>
              </div>

              <div>
                <label for="rng-head-size" style="display:flex;justify-content:space-between;font-size:0.8rem;">
                  <span>${esc(t('typo.headSize'))}</span><span class="font-mono">${state.headSize}px</span>
                </label>
                <input id="rng-head-size" class="range-input" type="range" min="22" max="72" value="${state.headSize}" />
              </div>

              <div>
                <label for="rng-head-weight" style="display:flex;justify-content:space-between;font-size:0.8rem;">
                  <span>${esc(t('typo.headWeight'))}</span><span class="font-mono">${state.headWeight}</span>
                </label>
                <input id="rng-head-weight" class="range-input" type="range" min="300" max="800" step="100" value="${state.headWeight}" />
              </div>

              <div>
                <label for="rng-body-size" style="display:flex;justify-content:space-between;font-size:0.8rem;">
                  <span>${esc(t('typo.bodySize'))}</span><span class="font-mono">${state.bodySize}px</span>
                </label>
                <input id="rng-body-size" class="range-input" type="range" min="12" max="24" value="${state.bodySize}" />
              </div>

              <div>
                <label for="rng-spacing" style="display:flex;justify-content:space-between;font-size:0.8rem;">
                  <span>${esc(t('typo.letterSpacing'))}</span><span class="font-mono">${state.letterSpacing.toFixed(2)}em</span>
                </label>
                <input id="rng-spacing" class="range-input" type="range" min="-0.06" max="0.20" step="0.01" value="${state.letterSpacing}" />
              </div>

              <div>
                <label for="rng-leading" style="display:flex;justify-content:space-between;font-size:0.8rem;">
                  <span>${esc(t('typo.lineHeight'))}</span><span class="font-mono">${state.lineHeight.toFixed(2)}</span>
                </label>
                <input id="rng-leading" class="range-input" type="range" min="1.0" max="2.1" step="0.05" value="${state.lineHeight}" />
              </div>

              <div class="filter-bar">
                ${['start', 'center', 'end'].map((al) => `
                  <button class="filter-pill ${state.align === al ? 'active' : ''}" data-talign="${al}">${al.toUpperCase()}</button>
                `).join('')}
              </div>

              <div>
                <label for="inp-head-text" style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('typo.editHead'))}</label>
                <input id="inp-head-text" class="input" value="${esc(isAr ? state.headTextAr : state.headTextEn)}" />
              </div>
              <div>
                <label for="inp-body-text" style="display:block;font-size:0.78rem;margin-bottom:4px;">${esc(t('typo.editBody'))}</label>
                <textarea id="inp-body-text" class="textarea" rows="3">${esc(isAr ? state.bodyTextAr : state.bodyTextEn)}</textarea>
              </div>
            </div>

            <div id="typo-live-mount" style="display:flex;flex-direction:column;gap:18px;"></div>
          </div>

          <div class="section-header-row" style="margin-bottom:16px;">
            <div>
              <span class="eyebrow">${esc(t('typo.libEyebrow'))}</span>
              <h2 style="font-family:var(--font-editorial);margin:4px 0;">${esc(t('typo.libTitle'))}</h2>
            </div>
          </div>
          <div class="grid-2">
            ${fonts.map((f) => {
              const fAr = isAr && FONT_NOTES_AR[f.id];
              return `
                <article class="card">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                    <span class="tag tag-yellow">${esc(f.category)}</span>
                    <div style="display:flex;gap:6px;">
                      <button class="btn btn-ghost btn-sm" data-use-head="${esc(f.id)}">${esc(t('typo.setHead'))}</button>
                      <button class="btn btn-ghost btn-sm" data-use-body="${esc(f.id)}">${esc(t('typo.setBody'))}</button>
                    </div>
                  </div>
                  <div style="font-family:${f.css};font-size:1.55rem;margin:8px 0 6px;">${esc(f.sample)}</div>
                  <div style="font-weight:700;font-size:0.92rem;">${esc(f.name)} — <span style="color:var(--ink-slate);font-weight:400;">${esc(fAr ? fAr[0] : f.personality)}</span></div>
                  <div style="font-size:0.82rem;color:var(--ink-white-soft);margin-top:4px;">${esc(t('typo.bestFor'))}: ${esc(fAr ? fAr[1] : f.bestFor)}</div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    const renderLiveMount = () => {
      const mount = document.getElementById('typo-live-mount');
      if (!mount) return;
      const hf = fonts.find((f) => f.id === state.headFontId) || fonts[0];
      const bf = fonts.find((f) => f.id === state.bodyFontId) || fonts[1];
      const sc = TYPOGRAPHY_SCENARIOS.find((s) => s.id === state.scenarioId) || TYPOGRAPHY_SCENARIOS[0];
      const dk = state.theme === 'dark';
      const pBg = dk ? '#0B1933' : '#FFFFFF';
      const pInk = dk ? '#FFFFFF' : '#17191F';
      const pSub = dk ? '#DCE3EE' : '#525B6B';
      const hTxt = isAr ? state.headTextAr : state.headTextEn;
      const bTxt = isAr ? state.bodyTextAr : state.bodyTextEn;

      mount.innerHTML = `
        <div class="type-preview-stage" style="background:${pBg};color:${pInk};text-align:${state.align};">
          <div class="font-mono" style="font-size:0.74rem;color:${dk ? '#F5C928' : '#0B1933'};margin-bottom:12px;">
            ${esc(hf.name)} + ${esc(bf.name)} · Ratio ${(state.headSize / state.bodySize).toFixed(2)}x
          </div>
          <h2 style="margin:0 0 16px;font-family:${hf.css};font-size:clamp(22px, min(${state.headSize}px, 10.5vw), ${state.headSize}px);font-weight:${state.headWeight};letter-spacing:${isAr ? 0 : state.letterSpacing}em;line-height:1.15;color:${pInk};overflow-wrap:anywhere;">
            ${esc(hTxt)}
          </h2>
          <p style="margin:0 0 20px;max-width:60ch;font-family:${bf.css};font-size:${state.bodySize}px;line-height:${state.lineHeight};color:${pSub};${state.align === 'center' ? 'margin-inline:auto;' : ''}">
            ${esc(bTxt)}
          </p>
          <div class="font-mono" style="display:inline-flex;flex-wrap:wrap;gap:8px 12px;font-size:0.76rem;color:${dk ? '#F5C928' : '#525B6B'};border-top:1px solid ${dk ? 'rgba(255,255,255,0.14)' : 'rgba(23,25,31,0.14)'};padding-top:12px;max-width:100%;">
            <span>HEAD: ${state.headSize}px / ${state.headWeight}</span>
            <span>BODY: ${state.bodySize}px / ${state.lineHeight.toFixed(2)}</span>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
            <span class="tag tag-yellow">${esc(t('typo.scenarioTag'))}</span>
            <div class="filter-bar">
              ${TYPOGRAPHY_SCENARIOS.map((s, i) => `
                <button class="filter-pill ${state.scenarioId === s.id ? 'active' : ''}" data-tscen="${esc(s.id)}">#${i + 1}</button>
              `).join('')}
            </div>
          </div>
          <p style="margin:0 0 14px;color:var(--ink-white-soft);font-size:0.92rem;">
            ${esc(isAr && TYPO_SCENARIOS_AR[sc.id] ? TYPO_SCENARIOS_AR[sc.id] : sc.brief)}
          </p>
          <button id="btn-eval-typo" class="btn btn-primary btn-sm">${esc(t('typo.evalBtn'))}</button>
          ${state.scenarioFeedback ? `
            <div style="margin-top:14px;padding:14px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
              <div style="font-weight:700;margin-bottom:8px;">${esc(t('typo.scoreLabel'))}: <span class="font-mono" style="color:var(--accent-yellow);">${state.scenarioFeedback.score}/100</span></div>
              <ul style="margin:0;padding-inline-start:18px;font-size:0.88rem;color:var(--ink-white-soft);">
                ${state.scenarioFeedback.notes.map((n) => `<li>${esc(n)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      `;

      mount.querySelectorAll('[data-tscen]').forEach((btn) => {
        btn.addEventListener('click', () => { state.scenarioId = btn.dataset.tscen; state.scenarioFeedback = null; renderLiveMount(); });
      });

      const evalBtn = document.getElementById('btn-eval-typo');
      if (evalBtn) {
        evalBtn.addEventListener('click', () => {
          const res = sc.check({
            headSize: state.headSize,
            bodySize: state.bodySize,
            headWeight: state.headWeight,
            letterSpacing: state.letterSpacing,
            lineHeight: state.lineHeight,
            headCategory: hf.category,
            bodyCategory: bf.category
          });
          if (isAr) {
            res.notes = [
              state.headSize / Math.max(12, state.bodySize) >= 1.8
                ? 'نسبة حجم ممتازة بين العنوان والمتن.'
                : 'ارفع نسبة حجم العنوان مقارنة بالمتن إلى 1.8x على الأقل.',
              state.lineHeight >= 1.45 && state.lineHeight <= 1.8
                ? 'ارتفاع السطر في النطاق التحريري المريح (1.45–1.8).'
                : 'اضبط ارتفاع السطر نحو 1.5–1.7 لراحة القراءة.',
              bf.category !== 'Script' && bf.category !== 'Display'
                ? 'خط المتن يضمن قراءة نظيفة ومريحة.'
                : 'تجنّب خطوط العرض أو الخطوط اليدوية للفقرات الطويلة.'
            ];
          }
          state.scenarioFeedback = res;
          if (DC.sound) DC.sound.play('feedback');
          renderLiveMount();
        });
      }
    };

    renderLiveMount();

    root.querySelectorAll('[data-ttheme]').forEach((btn) => {
      btn.addEventListener('click', () => { state.theme = btn.dataset.ttheme; renderTypographyLab(root); });
    });

    const bindVal = (id, key, parseFn = (v) => v) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', (e) => {
          state[key] = parseFn(e.target.value);
          const lblSpan = el.previousElementSibling?.querySelector('.font-mono');
          if (lblSpan) {
            if (key === 'headSize' || key === 'bodySize') lblSpan.textContent = `${state[key]}px`;
            else if (key === 'letterSpacing') lblSpan.textContent = `${state[key].toFixed(2)}em`;
            else if (key === 'lineHeight') lblSpan.textContent = `${state[key].toFixed(2)}`;
            else lblSpan.textContent = `${state[key]}`;
          }
          renderLiveMount();
        });
      }
    };

    bindVal('sel-head-font', 'headFontId');
    bindVal('sel-body-font', 'bodyFontId');
    bindVal('rng-head-size', 'headSize', Number);
    bindVal('rng-head-weight', 'headWeight', Number);
    bindVal('rng-body-size', 'bodySize', Number);
    bindVal('rng-spacing', 'letterSpacing', Number);
    bindVal('rng-leading', 'lineHeight', Number);
    bindVal('inp-head-text', isAr ? 'headTextAr' : 'headTextEn');
    bindVal('inp-body-text', isAr ? 'bodyTextAr' : 'bodyTextEn');

    root.querySelectorAll('[data-talign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.align = btn.dataset.talign;
        root.querySelectorAll('[data-talign]').forEach((b) => b.classList.toggle('active', b.dataset.talign === state.align));
        renderLiveMount();
      });
    });

    root.querySelectorAll('[data-use-head]').forEach((btn) => {
      btn.addEventListener('click', () => { state.headFontId = btn.dataset.useHead; renderTypographyLab(root); window.scrollTo({ top: 100, behavior: 'smooth' }); });
    });
    root.querySelectorAll('[data-use-body]').forEach((btn) => {
      btn.addEventListener('click', () => { state.bodyFontId = btn.dataset.useBody; renderTypographyLab(root); window.scrollTo({ top: 100, behavior: 'smooth' }); });
    });
  }

  DC.pages = DC.pages || {};
  DC.pages.typographyLab = renderTypographyLab;
})(window);
