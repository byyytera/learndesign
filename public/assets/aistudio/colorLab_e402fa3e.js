/* ==========================================================================
   NEURON — DESIGN CORNER | Labs Hub: Interactive Color Lab (EN / AR)
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  let baseHex = '#F5C928';
  let harmonyMode = 'Complementary';
  let libraryCategory = 'All';
  let activeBriefId = 'brief-luxury';
  let challengePalette = ['#0B1933', '#142746', '#F5C928', '#FFFFFF', '#525B6B'];
  let challengeResult = null;
  let activeTab = 'wheel';
  let wheelDragging = false;

  if (!window.__dcWheelBound) {
    window.__dcWheelBound = true;
    window.addEventListener('pointerup', () => { wheelDragging = false; });
  }

  function renderColorLab(root) {
    const {
      esc,
      normalizeHex,
      hexToRgb,
      hexToHsl,
      hslToHex,
      generateHarmony,
      getContrastRatio,
      wcagRating
    } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { HARMONY_MODES, PALETTE_CATEGORIES, PALETTE_BRIEFS, getPalettes } = DC.labsData;
    const { HARMONIES_AR, PALETTE_CATS_AR, BRIEFS_AR, PALETTE_NOTES_AR } = DC.i18nContentAr;

    baseHex = normalizeHex(baseHex);
    const rgb = hexToRgb(baseHex);
    const hsl = hexToHsl(baseHex);
    const palette = generateHarmony(baseHex, harmonyMode);
    const harmonyObj = HARMONY_MODES.find((m) => m.id === harmonyMode) || HARMONY_MODES[0];
    const hAr = isAr && HARMONIES_AR[harmonyMode];
    const saved = DC.store.getState().savedPalettes || [];
    const curated = getPalettes().filter((p) => libraryCategory === 'All' || p.category === libraryCategory);
    const brief = PALETTE_BRIEFS.find((b) => b.id === activeBriefId) || PALETTE_BRIEFS[0];
    const bAr = isAr && BRIEFS_AR[brief.id];

    const vsNavy = getContrastRatio(baseHex, '#0B1933');
    const vsWhite = getContrastRatio(baseHex, '#FFFFFF');

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <!-- LABS HUB SWITCHER -->
          <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.labs'))}">
            <button class="hub-subtab active" data-nav="color-lab" role="tab" aria-selected="true">${esc(t('nav.colorLab'))}</button>
            <button class="hub-subtab" data-nav="typography-lab" role="tab" aria-selected="false">${esc(t('nav.typographyLab'))}</button>
          </div>

          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('labs.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.colorLab'))}</h1>
              <p class="section-lead">${esc(t('labs.lead'))}</p>
            </div>
            <div class="filter-bar">
              <button class="filter-pill ${activeTab === 'wheel' ? 'active' : ''}" data-ctab="wheel">${esc(t('color.tabWheel'))}</button>
              <button class="filter-pill ${activeTab === 'library' ? 'active' : ''}" data-ctab="library">${esc(t('color.tabLibrary'))}</button>
              <button class="filter-pill ${activeTab === 'challenge' ? 'active' : ''}" data-ctab="challenge">${esc(t('color.tabChallenge'))}</button>
            </div>
          </div>

          ${activeTab === 'wheel' ? `
            <div class="color-lab-grid">
              <div class="card">
                <h2 style="margin:0 0 12px;font-size:1.12rem;">${esc(t('color.wheelTitle'))}</h2>
                <div class="wheel-canvas-wrap">
                  <canvas id="color-wheel-canvas" width="250" height="250" style="width:min(250px, 100%);height:auto;aspect-ratio:1 / 1;border-radius:50%;cursor:crosshair;border:2px solid var(--border-dark);" aria-label="${esc(t('color.wheelTitle'))}"></canvas>
                  <div style="width:100%;">
                    <label for="lightness-slider" style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:4px;">
                      <span>${esc(t('color.lightness'))}</span>
                      <span class="font-mono">${hsl.l}%</span>
                    </label>
                    <input id="lightness-slider" class="range-input" type="range" min="10" max="90" value="${hsl.l}" />
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:52px minmax(0, 1fr);gap:10px;align-items:center;margin:16px 0;padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
                  <input id="native-color-input" type="color" value="${baseHex}" aria-label="Color picker" style="width:52px;height:44px;border:none;background:none;cursor:pointer;" />
                  <div style="min-width:0;">
                    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                      <input id="hex-text-input" class="input font-mono" value="${baseHex}" maxlength="7" style="padding:7px 10px;flex:1;min-width:90px;" />
                      <button id="copy-base-hex" class="btn btn-secondary btn-sm">${esc(t('ui.copy'))}</button>
                    </div>
                    <div class="font-mono" style="font-size:0.76rem;color:var(--ink-slate);margin-top:6px;">
                      RGB(${rgb.r}, ${rgb.g}, ${rgb.b}) · HSL(${hsl.h}°, ${hsl.s}%, ${hsl.l}%)
                    </div>
                  </div>
                </div>

                <div style="padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);font-size:0.82rem;">
                  <div style="font-weight:700;margin-bottom:6px;">${esc(t('color.wcagTitle'))}</div>
                  <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                    <span>${esc(t('color.onNavy'))}</span>
                    <span class="font-mono">${vsNavy}:1 (${wcagRating(vsNavy)})</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;">
                    <span>${esc(t('color.onWhite'))}</span>
                    <span class="font-mono">${vsWhite}:1 (${wcagRating(vsWhite)})</span>
                  </div>
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:18px;">
                <div class="card">
                  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
                    <h2 style="margin:0;font-size:1.12rem;">${esc(t('color.genTitle'))}</h2>
                    <div style="display:flex;gap:8px;">
                      <button id="btn-random-color" class="btn btn-secondary btn-sm">${esc(t('color.randomHue'))}</button>
                      <button id="btn-save-palette" class="btn btn-primary btn-sm">${esc(t('color.savePalette'))}</button>
                    </div>
                  </div>

                  <div class="filter-bar" style="margin-bottom:12px;">
                    ${HARMONY_MODES.map((m) => `
                      <button class="filter-pill ${harmonyMode === m.id ? 'active' : ''}" data-hmode="${esc(m.id)}">
                        ${esc(isAr && HARMONIES_AR[m.id] ? HARMONIES_AR[m.id][0] : m.id)}
                      </button>
                    `).join('')}
                  </div>
                  <p style="margin:0 0 16px;font-size:0.9rem;color:var(--ink-white-soft);">
                    ${esc(hAr ? hAr[1] : harmonyObj.desc)}
                  </p>

                  <div class="swatch-strip" style="margin-bottom:16px;">
                    ${palette.map((hex, i) => {
                      const cRgb = hexToRgb(hex);
                      return `
                        <div class="swatch-card">
                          <div class="swatch-color" style="background:${hex};" data-copy-hex="${hex}" title="${hex}"></div>
                          <div class="swatch-info">
                            <div style="font-weight:700;color:var(--ink-white);">${hex}</div>
                            <div style="font-size:0.7rem;color:var(--ink-slate);">rgb(${cRgb.r},${cRgb.g},${cRgb.b})</div>
                            <button class="btn btn-ghost btn-sm" style="padding:2px 0;margin-top:4px;font-size:0.72rem;" data-copy-hex="${hex}">${esc(t('ui.copy'))} #${i + 1}</button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>

                  <div style="border-radius:12px;padding:18px;background:${palette[4]};border:1px solid rgba(255,255,255,0.14);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
                    <div>
                      <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:0.72rem;font-weight:700;background:${palette[1]};color:${getContrastRatio(palette[1], '#0B1933') > 4.5 ? '#0B1933' : '#FFFFFF'};margin-bottom:6px;">${esc(t('color.livePreview'))}</span>
                      <h3 style="margin:0 0 4px;font-family:var(--font-editorial);color:${getContrastRatio(palette[4], '#FFFFFF') > 4.5 ? '#FFFFFF' : '#17191F'};">${esc(t('color.previewTitle'))}</h3>
                      <p style="margin:0;font-size:0.86rem;color:${getContrastRatio(palette[4], '#FFFFFF') > 4.5 ? '#DCE3EE' : '#525B6B'};">${esc(t('color.previewDesc'))}</p>
                    </div>
                    <button type="button" style="padding:9px 18px;border-radius:999px;border:none;font-weight:700;background:${palette[0]};color:${getContrastRatio(palette[0], '#0B1933') > 4.5 ? '#0B1933' : '#FFFFFF'};cursor:default;">${esc(t('color.primaryAccent'))}</button>
                  </div>
                </div>

                <div class="card">
                  <h3 style="margin:0 0 12px;font-size:1.02rem;">${esc(t('color.savedTitle'))} (${saved.length})</h3>
                  ${saved.length === 0 ? `<div class="empty-state" style="padding:18px;">${esc(t('color.savedEmpty'))}</div>` : `
                    <div style="display:flex;flex-direction:column;gap:10px;">
                      ${saved.map((sp) => `
                        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
                          <div>
                            <div style="font-weight:700;font-size:0.9rem;">${esc(sp.name)}</div>
                            <div style="font-size:0.75rem;color:var(--ink-slate);">${esc(sp.harmony)}</div>
                          </div>
                          <div style="display:flex;align-items:center;gap:6px;">
                            ${sp.colors.map((c) => `<span title="${c}" data-copy-hex="${c}" style="width:22px;height:22px;border-radius:6px;background:${c};cursor:pointer;border:1px solid rgba(255,255,255,0.2);"></span>`).join('')}
                            <button class="btn btn-ghost btn-sm" data-del-pal="${esc(sp.id)}" style="color:var(--status-error);">${esc(t('ui.remove'))}</button>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  `}
                </div>
              </div>
            </div>
          ` : ''}

          ${activeTab === 'library' ? `
            <div class="card" style="margin-bottom:20px;">
              <div class="filter-bar">
                ${PALETTE_CATEGORIES.map((cat) => `
                  <button class="filter-pill ${libraryCategory === cat ? 'active' : ''}" data-pcat="${esc(cat)}">
                    ${esc(isAr ? (PALETTE_CATS_AR[cat] || cat) : cat)}
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="grid-2">
              ${curated.map((pal) => {
                const pAr = isAr && PALETTE_NOTES_AR[pal.id];
                const pCat = isAr ? (PALETTE_CATS_AR[pal.category] || pal.category) : pal.category;
                return `
                  <article class="card">
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                      <div>
                        <span class="tag tag-yellow">${esc(pCat)}</span>
                        <h3 style="margin:6px 0 2px;">${esc(pAr ? pAr[0] : pal.name)}</h3>
                      </div>
                      <button class="btn btn-secondary btn-sm" data-save-curated="${esc(pal.id)}">${esc(t('ui.save'))}</button>
                    </div>
                    <p style="margin:0 0 14px;font-size:0.88rem;color:var(--ink-white-soft);">${esc(pAr ? pAr[1] : pal.note)}</p>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(56px, 1fr));gap:8px;">
                      ${pal.colors.map((c) => `
                        <button type="button" data-copy-hex="${c}" style="border:none;padding:0;background:none;cursor:pointer;text-align:center;">
                          <div style="height:52px;border-radius:8px;background:${c};border:1px solid rgba(255,255,255,0.16);margin-bottom:4px;"></div>
                          <span class="font-mono" style="font-size:0.72rem;color:var(--ink-white-soft);">${c}</span>
                        </button>
                      `).join('')}
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          ` : ''}

          ${activeTab === 'challenge' ? `
            <div class="grid-2">
              <div class="card">
                <span class="tag tag-yellow" style="margin-bottom:10px;">${esc(t('color.briefTag'))}</span>
                <div class="filter-bar" style="margin-bottom:14px;">
                  ${PALETTE_BRIEFS.map((b) => `
                    <button class="filter-pill ${activeBriefId === b.id ? 'active' : ''}" data-brief="${esc(b.id)}">
                      ${esc(isAr && BRIEFS_AR[b.id] ? BRIEFS_AR[b.id][0] : b.title)}
                    </button>
                  `).join('')}
                </div>
                <h2 style="font-family:var(--font-editorial);margin:0 0 8px;">${esc(bAr ? bAr[0] : brief.title)}</h2>
                <p style="color:var(--ink-white-soft);margin:0 0 12px;">${esc(bAr ? bAr[1] : brief.brief)}</p>
                <div style="padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);font-size:0.85rem;margin-bottom:16px;">
                  <strong>${esc(bAr ? bAr[2] : brief.targetMood)}</strong><br/>
                  <span style="color:var(--ink-slate);">${esc(bAr ? bAr[3] : brief.hint)}</span>
                </div>

                <h3 style="margin:0 0 10px;font-size:1rem;">${esc(t('color.select5'))}</h3>
                <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(56px, 1fr));gap:10px;margin-bottom:16px;">
                  ${challengePalette.map((hex, i) => `
                    <div style="text-align:center;">
                      <input type="color" value="${hex}" data-ch-color="${i}" style="width:100%;height:52px;border:none;border-radius:8px;background:none;cursor:pointer;" />
                      <div class="font-mono" style="font-size:0.72rem;margin-top:4px;">${hex}</div>
                    </div>
                  `).join('')}
                </div>
                <button id="btn-eval-palette" class="btn btn-primary">${esc(t('color.evalBtn'))}</button>
              </div>

              <div class="card">
                <h3 style="margin:0 0 12px;">${esc(t('color.evalTitle'))}</h3>
                ${challengeResult ? `
                  <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px;">
                    <span style="font-weight:700;">${esc(t('color.overallScore'))}</span>
                    <span class="font-mono" style="font-size:1.9rem;font-weight:800;color:var(--accent-yellow);">${challengeResult.score}/100</span>
                  </div>
                  <div class="progress-track" style="margin-bottom:16px;"><div class="progress-fill" style="width:${challengeResult.score}%;"></div></div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
                    ${Object.entries(challengeResult.metrics).map(([k, v]) => `
                      <div style="padding:10px;background:var(--bg-navy);border-radius:8px;border:1px solid var(--border-dark);">
                        <div style="font-size:0.74rem;color:var(--ink-slate);">${esc(k)}</div>
                        <div class="font-mono" style="font-weight:700;">${esc(v)}</div>
                      </div>
                    `).join('')}
                  </div>
                  <p style="margin:0;color:var(--ink-white-soft);">${esc(challengeResult.explanation)}</p>
                ` : `<div class="empty-state">${esc(t('color.evalEmpty'))}</div>`}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-ctab]').forEach((btn) => {
      btn.addEventListener('click', () => { activeTab = btn.dataset.ctab; renderColorLab(root); });
    });

    const wheelCanvas = document.getElementById('color-wheel-canvas');
    if (wheelCanvas) {
      drawColorWheel(wheelCanvas, hsl.l);
      const pickFromEvent = (e) => {
        const rect = wheelCanvas.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const dx = e.clientX - rect.left - cx;
        const dy = e.clientY - rect.top - cy;
        const r = Math.min(cx, Math.sqrt(dx * dx + dy * dy));
        const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        const sat = Math.round((r / cx) * 100);
        baseHex = hslToHex(angle, sat, hsl.l);
        const hexEl = document.getElementById('hex-text-input');
        const natEl = document.getElementById('native-color-input');
        if (hexEl) hexEl.value = baseHex;
        if (natEl) natEl.value = baseHex;
      };
      wheelCanvas.addEventListener('pointerdown', (e) => {
        wheelDragging = true;
        wheelCanvas.setPointerCapture(e.pointerId);
        pickFromEvent(e);
      });
      wheelCanvas.addEventListener('pointermove', (e) => { if (wheelDragging) pickFromEvent(e); });
      wheelCanvas.addEventListener('pointerup', () => {
        if (wheelDragging) { wheelDragging = false; renderColorLab(root); }
      });
    }

    const lightSlider = document.getElementById('lightness-slider');
    if (lightSlider) {
      lightSlider.addEventListener('input', (e) => {
        const lVal = Number(e.target.value);
        baseHex = hslToHex(hsl.h, hsl.s, lVal);
        if (wheelCanvas) drawColorWheel(wheelCanvas, lVal);
        const hexEl = document.getElementById('hex-text-input');
        const natEl = document.getElementById('native-color-input');
        if (hexEl) hexEl.value = baseHex;
        if (natEl) natEl.value = baseHex;
      });
      lightSlider.addEventListener('change', () => renderColorLab(root));
    }

    const nativeInput = document.getElementById('native-color-input');
    if (nativeInput) {
      nativeInput.addEventListener('input', (e) => {
        baseHex = e.target.value.toUpperCase();
        const hexEl = document.getElementById('hex-text-input');
        if (hexEl) hexEl.value = baseHex;
      });
      nativeInput.addEventListener('change', () => renderColorLab(root));
    }

    const hexInput = document.getElementById('hex-text-input');
    if (hexInput) hexInput.addEventListener('change', (e) => { baseHex = normalizeHex(e.target.value); renderColorLab(root); });

    const copyBase = document.getElementById('copy-base-hex');
    if (copyBase) copyBase.addEventListener('click', () => DC.utils.copyText(baseHex));

    root.querySelectorAll('[data-copy-hex]').forEach((el) => {
      el.addEventListener('click', () => DC.utils.copyText(el.dataset.copyHex));
    });

    root.querySelectorAll('[data-hmode]').forEach((btn) => {
      btn.addEventListener('click', () => { harmonyMode = btn.dataset.hmode; renderColorLab(root); });
    });

    const randBtn = document.getElementById('btn-random-color');
    if (randBtn) {
      randBtn.addEventListener('click', () => {
        baseHex = hslToHex(Math.floor(Math.random() * 360), 65 + Math.floor(Math.random() * 25), 45 + Math.floor(Math.random() * 20));
        renderColorLab(root);
      });
    }

    const saveBtn = document.getElementById('btn-save-palette');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        DC.store.savePalette(`${harmonyMode} (${baseHex})`, palette, harmonyMode);
        if (DC.sound) DC.sound.play('success');
        DC.utils.toast(t('color.savedToast'), 'success');
        renderColorLab(root);
      });
    }

    root.querySelectorAll('[data-del-pal]').forEach((btn) => {
      btn.addEventListener('click', () => { DC.store.deletePalette(btn.dataset.delPal); renderColorLab(root); });
    });

    root.querySelectorAll('[data-pcat]').forEach((btn) => {
      btn.addEventListener('click', () => { libraryCategory = btn.dataset.pcat; renderColorLab(root); });
    });

    root.querySelectorAll('[data-save-curated]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pal = getPalettes().find((p) => p.id === btn.dataset.saveCurated);
        if (pal) {
          DC.store.savePalette(pal.name, pal.colors, pal.category);
          DC.utils.toast(t('color.savedToast'), 'success');
        }
      });
    });

    root.querySelectorAll('[data-brief]').forEach((btn) => {
      btn.addEventListener('click', () => { activeBriefId = btn.dataset.brief; challengeResult = null; renderColorLab(root); });
    });

    root.querySelectorAll('[data-ch-color]').forEach((inp) => {
      inp.addEventListener('input', (e) => { challengePalette[Number(inp.dataset.chColor)] = e.target.value.toUpperCase(); });
      inp.addEventListener('change', () => renderColorLab(root));
    });

    const evalBtn = document.getElementById('btn-eval-palette');
    if (evalBtn) {
      evalBtn.addEventListener('click', () => {
        const bg = challengePalette[0];
        const ink = challengePalette[3];
        const accent = challengePalette[2];
        const contrastBgInk = getContrastRatio(bg, ink);
        const contrastBgAccent = getContrastRatio(bg, accent);
        const hslSats = challengePalette.map((c) => hexToHsl(c).s);
        const avgSat = Math.round(hslSats.reduce((a, b) => a + b, 0) / 5);
        const hueSpread = Math.max(...challengePalette.map((c) => hexToHsl(c).h)) - Math.min(...challengePalette.map((c) => hexToHsl(c).h));

        const contrastPts = contrastBgInk >= 7 ? 30 : contrastBgInk >= 4.5 ? 24 : 10;
        const harmonyPts = hueSpread <= 120 || contrastBgAccent >= 3 ? 25 : 16;
        const suitPts = avgSat <= brief.maxSaturationRecommended ? 25 : 12;
        const consPts = new Set(challengePalette).size === 5 ? 20 : 10;
        const score = contrastPts + harmonyPts + suitPts + consPts;

        challengeResult = {
          score,
          metrics: isAr
            ? {
                'تباين النص': `${contrastBgInk}:1 (${wcagRating(contrastBgInk)})`,
                'متوسط التشبع': `${avgSat}%`,
                'انتشار الصبغة': `${hueSpread}°`,
                'الملاءمة': suitPts >= 22 ? 'متوافق مع الموجز' : 'مشبع أكثر من اللازم'
              }
            : {
                'Text Contrast': `${contrastBgInk}:1 (${wcagRating(contrastBgInk)})`,
                'Avg Saturation': `${avgSat}%`,
                'Harmony Spread': `${hueSpread}°`,
                Suitability: suitPts >= 22 ? 'Aligned with brief' : 'Too saturated for mood'
              },
          explanation: isAr
            ? (score >= 80
                ? `لوحة قوية للموجز! تباين النص مع الخلفية (${contrastBgInk}:1) والاتزان اللوني يلائمان المطلوب.`
                : `تجربة جيدة — تأكد أن يصل تباين النص مع الخلفية إلى 4.5:1 على الأقل وضبط التشبع للمزاج المطلوب.`)
            : (score >= 80
                ? `Strong palette for "${brief.title}"! Your background-to-ink contrast (${contrastBgInk}:1) and tonal restraint fit cleanly.`
                : `Good experiment—check whether ink-on-background contrast reaches at least 4.5:1 and keep saturation balanced.`)
        };
        DC.store.recordChallengeResult(`color-brief-${brief.id}`, `Palette Brief: ${brief.title}`, score, 100);
        if (DC.sound) DC.sound.play('feedback');
        renderColorLab(root);
      });
    }
  }

  function drawColorWheel(canvas, lightness) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = w / 2;

    for (let angle = 0; angle < 360; angle += 1) {
      const start = ((angle - 1) * Math.PI) / 180;
      const end = ((angle + 1) * Math.PI) / 180;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `hsl(${angle}, 0%, ${lightness}%)`);
      grad.addColorStop(1, `hsl(${angle}, 100%, ${lightness}%)`);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  DC.pages = DC.pages || {};
  DC.pages.colorLab = renderColorLab;
})(window);
