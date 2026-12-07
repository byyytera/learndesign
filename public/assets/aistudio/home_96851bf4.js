/* ==========================================================================
   NEURON — LEARN DESIGN | Homepage & About Page (Bilingual EN/AR)
   Clean 5-destination architecture & NEURON Open Robotic Hand Hero.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  function renderHome(root) {
    const state = DC.store.getState();
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';

    const totalLessons = DC.academyData.getAllLessons().length;
    const completedCount = state.completedLessons.length;
    const challengeCount = state.completedChallenges.length;
    const levelInfo = DC.store.getLevelInfo(state.points);
    const earnedBadges = DC.store.getEarnedBadges(state);

    const rawDaily = DC.challengesData.getAllChallenges().find((c) => c.isDaily) || DC.challengesData.getAllChallenges()[0];
    const dailyAr = isAr && DC.i18nContentAr.CHALLENGES_AR[rawDaily.id];
    const dailyTitle = dailyAr ? dailyAr.title : rawDaily.title;
    const dailyDiff = dailyAr ? dailyAr.difficulty : rawDaily.difficulty;
    const dailyDur = dailyAr ? dailyAr.duration : rawDaily.duration;
    const dailyDesc = dailyAr ? dailyAr.description : rawDaily.description;

    const featuredInsp = DC.exploreData.INSPIRATION_ITEMS.slice(0, 3);
    const lvlTitle = isAr ? (DC.i18nContentAr.LEVELS_AR[levelInfo.current.level] || levelInfo.current.title) : levelInfo.current.title;

    root.innerHTML = `
      <div class="surface-dark">
        <!-- HERO SECTION -->
        <section class="hero-section">
          <div class="container hero-layout">
            <div>
              <span class="hero-brand-pill">${esc(t('home.eyebrow'))}</span>
              <h1 class="hero-headline">
                ${esc(t('home.heroTitle1'))} <span class="accent-word">${esc(t('home.heroTitle2'))}</span>
              </h1>
              <p class="hero-subtitle">
                ${esc(t('home.heroDesc'))}
              </p>
              <div class="hero-cta-row">
                <button class="btn btn-primary" data-nav="academy">${esc(t('home.ctaStart'))}</button>
                <button class="btn btn-secondary" data-nav="challenges">${esc(t('home.ctaChallenges'))}</button>
              </div>
            </div>

            <!-- SIGNATURE VISUAL: NEURON AI CLUB & Open Robotic Hand Interactive Stage -->
            <div class="neuron-hand-stage" id="neuron-hero-stage" data-gesture="idle" aria-label="NEURON futuristic open robotic hand presenting an illuminated electric-blue digital brain">
              <div class="neuron-blue-aura" aria-hidden="true"></div>

              <div class="neuron-above-title">
                <div class="neuron-logo-badge">
                  <span class="neuron-wordmark">NEURON</span>
                  <span class="neuron-club-sub">AI CLUB</span>
                  <span class="neuron-energy-stem" aria-hidden="true"></span>
                </div>
              </div>

              <div class="neuron-rig">
                <div class="neuron-subject-box">
                  <!-- Anchored Chrome Forearm Base -->
                  <img
                    src="assets/neuron-hand-hero.jpg"
                    alt=""
                    aria-hidden="true"
                    class="neuron-layer-img neuron-layer-forearm"
                  />
                  <!-- Articulated Robotic Hand & Fingers (pivots on wrist ball-joint) -->
                  <img
                    src="assets/neuron-hand-hero.jpg"
                    alt="Open upward metallic NEURON robotic hand presenting an illuminated electric-blue digital brain"
                    class="neuron-layer-img neuron-layer-hand"
                  />
                  <!-- Independent Levitating Digital Brain Hologram -->
                  <img
                    src="assets/neuron-hand-hero.jpg"
                    alt=""
                    aria-hidden="true"
                    class="neuron-layer-img neuron-layer-brain"
                  />
                  <!-- Specular Metallic Studio Light Sweep -->
                  <div class="neuron-specular-sweep" aria-hidden="true"></div>

                  <!-- Precision Aligned Holographic Telemetry & Finger Servo Energy Overlay -->
                  <svg class="neuron-hud-svg" viewBox="0 0 490 410" fill="none" aria-hidden="true">
                    <defs>
                      <radialGradient id="palmStarGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
                        <stop offset="35%" stop-color="#38BDF8" stop-opacity="0.65"/>
                        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
                      </radialGradient>
                      <linearGradient id="rayGrad" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.65"/>
                        <stop offset="100%" stop-color="#F5C928" stop-opacity="0.08"/>
                      </linearGradient>
                    </defs>

                    <!-- Orbital Telemetry Rings around Digital Brain -->
                    <g class="neuron-orbit-outer">
                      <circle cx="245" cy="104" r="96" stroke="rgba(56,189,248,0.34)" stroke-width="1" stroke-dasharray="5 7"/>
                      <circle cx="341" cy="104" r="3" fill="#7DD3FC"/>
                      <circle cx="149" cy="104" r="2.4" fill="#F5C928" opacity="0.88"/>
                    </g>
                    <g class="neuron-orbit-inner">
                      <circle cx="245" cy="104" r="74" stroke="rgba(245,201,40,0.24)" stroke-width="1" stroke-dasharray="2 8"/>
                    </g>

                    <!-- Ascending Neural Projection Conduits from Fingertips to Brain -->
                    <line class="energy-ray" x1="126" y1="208" x2="195" y2="132" stroke="url(#rayGrad)" stroke-width="1.2" stroke-opacity="0.5"/>
                    <line class="energy-ray" x1="194" y1="192" x2="220" y2="136" stroke="url(#rayGrad)" stroke-width="1.2" stroke-opacity="0.55"/>
                    <line class="energy-ray" x1="242" y1="184" x2="244" y2="138" stroke="url(#rayGrad)" stroke-width="1.3" stroke-opacity="0.6"/>
                    <line class="energy-ray" x1="288" y1="188" x2="268" y2="136" stroke="url(#rayGrad)" stroke-width="1.2" stroke-opacity="0.55"/>
                    <line class="energy-ray" x1="336" y1="202" x2="294" y2="132" stroke="url(#rayGrad)" stroke-width="1.2" stroke-opacity="0.5"/>

                    <!-- Palm Core Holographic Emitter -->
                    <g class="neuron-palm-core">
                      <circle cx="245" cy="226" r="26" fill="url(#palmStarGrad)" opacity="0.65"/>
                      <circle cx="245" cy="226" r="14" stroke="rgba(125,211,252,0.58)" stroke-width="1" stroke-dasharray="3 3"/>
                      <path d="M245 211 L247 224 L260 226 L247 228 L245 241 L243 228 L230 226 L243 224 Z" fill="#FFFFFF" opacity="0.74"/>
                    </g>

                    <!-- Sequential Articulated Fingertip Servo Nodes -->
                    <circle class="finger-node finger-node-1" cx="126" cy="208" r="3.4" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="0.8"/>
                    <circle class="finger-node finger-node-2" cx="194" cy="192" r="3.4" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="0.8"/>
                    <circle class="finger-node finger-node-3" cx="242" cy="184" r="3.4" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="0.8"/>
                    <circle class="finger-node finger-node-4" cx="288" cy="188" r="3.4" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="0.8"/>
                    <circle class="finger-node finger-node-5" cx="336" cy="202" r="3.4" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="0.8"/>
                  </svg>
                </div>
              </div>

              <!-- Interactive Gesture Controls -->
              <div class="neuron-stage-hud">
                <div class="neuron-hud-status">
                  <span class="neuron-hud-dot" aria-hidden="true"></span>
                  <span id="neuron-hud-label">SERVO STANDBY</span>
                </div>
                <div class="neuron-gesture-pills" role="group" aria-label="Robotic hand interface gestures">
                  <button type="button" class="neuron-gesture-btn active" data-neuron-gesture="idle">Idle</button>
                  <button type="button" class="neuron-gesture-btn" data-neuron-gesture="scan">Scan</button>
                  <button type="button" class="neuron-gesture-btn" data-neuron-gesture="pulse">Pulse</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 1. FIVE MAIN DESTINATIONS -->
        <section class="section">
          <div class="container">
            <div class="section-header-row reveal">
              <div>
                <span class="eyebrow">01 · ${esc(t('home.quickEyebrow'))}</span>
                <h2 class="section-title">${esc(t('home.quickTitle'))}</h2>
                <p class="section-lead">${esc(t('home.quickLead'))}</p>
              </div>
            </div>

            <div class="grid-5">
              ${[
                { num: '01', route: 'academy', title: t('nav.learn'), sub: t('nav.learnSub'), meta: `${totalLessons} + 36` },
                { num: '02', route: 'poster-lab', title: t('nav.create'), sub: t('nav.createSub'), meta: 'Playground · Poster' },
                { num: '03', route: 'color-lab', title: t('nav.labs'), sub: t('nav.labsSub'), meta: 'Color · Type' },
                { num: '04', route: 'challenges', title: t('nav.challenges'), sub: t('nav.challengesSub'), meta: '10 Tasks' },
                { num: '05', route: 'inspiration', title: t('nav.explore'), sub: t('nav.exploreSub'), meta: 'Gallery · Community' }
              ].map((dest) => `
                <article class="card card-interactive reveal" data-nav="${dest.route}" tabindex="0" role="button" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
                      <span class="tag tag-yellow">${esc(dest.meta)}</span>
                      <span class="font-mono" style="font-size:0.74rem;color:var(--ink-slate);">${dest.num}</span>
                    </div>
                    <h3 style="margin:4px 0 6px;font-family:var(--font-ui);font-size:1.14rem;color:var(--ink-white);">${esc(dest.title)}</h3>
                    <p style="margin:0;font-size:0.86rem;color:var(--ink-white-soft);">${esc(dest.sub)}</p>
                  </div>
                  <span style="padding-top:10px;border-top:1px solid var(--border-dark);font-family:var(--font-ui);font-weight:700;font-size:0.84rem;color:var(--accent-yellow);">${esc(t('home.openBtn'))} →</span>
                </article>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- 2. COMPACT DAILY CHALLENGE + 3. SMALL LEARNING PROGRESS -->
        <section class="section-tight" style="background:rgba(9, 21, 46, 0.65);border-top:1px solid var(--border-dark);border-bottom:1px solid var(--border-dark);">
          <div class="container grid-2">
            <!-- Compact Daily Challenge -->
            <div class="card reveal" style="background:var(--bg-surface-inset);">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
                <span class="tag tag-yellow">02 · ${esc(t('home.dailyTag'))}</span>
                <span class="font-mono" style="font-size:0.78rem;color:var(--ink-slate);">${esc(dailyDiff)} · ${esc(dailyDur)}</span>
              </div>
              <h2 style="font-family:var(--font-editorial);font-size:1.48rem;margin:0 0 8px;">${esc(dailyTitle)}</h2>
              <p style="color:var(--ink-white-soft);font-size:0.92rem;margin:0 0 16px;">${esc(dailyDesc)}</p>
              <button class="btn btn-primary btn-sm" data-nav="challenges" data-challenge="${esc(rawDaily.id)}">${esc(t('home.startChallenge'))}</button>
            </div>

            <!-- Small Learning Progress Indicator -->
            <div class="card reveal" style="background:var(--bg-surface-inset);display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
              <div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                  <span class="tag tag-blue">${esc(t('home.progressTag'))}</span>
                  <button class="btn btn-ghost btn-sm" data-nav="progress">${esc(t('home.viewDashboard'))} →</button>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px;">
                  <strong style="font-size:1.08rem;color:var(--ink-white);">${esc(t('home.level'))} ${levelInfo.current.level}: ${esc(lvlTitle)}</strong>
                  <span class="font-mono" style="color:var(--accent-yellow);font-weight:700;">${state.points} ${esc(t('home.pts'))}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${levelInfo.progressPct}%;"></div>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:10px 20px;font-size:0.84rem;color:var(--ink-white-soft);">
                <span><strong class="font-mono" style="color:var(--accent-yellow);">${completedCount}</strong> ${esc(t('home.lessonsDone'))}</span>
                <span><strong class="font-mono" style="color:var(--accent-yellow);">${challengeCount}</strong> ${esc(t('home.challengesDone'))}</span>
                <span><strong class="font-mono" style="color:var(--accent-yellow);">${earnedBadges.length}</strong> ${esc(t('home.badgesEarned'))}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. FEATURED DESIGN INSPIRATION -->
        <section class="section">
          <div class="container">
            <div class="section-header-row reveal">
              <div>
                <span class="eyebrow">03 · ${esc(t('home.inspEyebrow'))}</span>
                <h2 class="section-title">${esc(t('home.inspTitle'))}</h2>
              </div>
              <button class="btn btn-secondary btn-sm" data-nav="inspiration">${esc(t('home.inspAll'))}</button>
            </div>
            <div class="grid-3">
              ${featuredInsp.map((item) => {
                const arItem = isAr && DC.i18nContentAr.INSP_ITEMS_AR[item.id];
                const catLabel = isAr ? (DC.i18nContentAr.INSP_CATS_AR[item.category] || item.category) : item.category;
                const title = arItem ? arItem[0] : item.title;
                const comp = arItem ? arItem[1] : item.composition;
                return `
                  <article class="card card-interactive reveal" data-nav="inspiration" data-insp="${esc(item.id)}">
                    <div style="border-radius:10px;overflow:hidden;margin-bottom:14px;border:1px solid var(--border-dark);aspect-ratio:15/19;max-height:220px;">
                      ${DC.exploreData.renderInspirationSvg(item.svgTheme)}
                    </div>
                    <span class="tag tag-yellow">${esc(catLabel)}</span>
                    <h3 style="margin:8px 0 6px;font-size:1.08rem;color:var(--ink-white);">${esc(title)}</h3>
                    <p style="margin:0;font-size:0.86rem;color:var(--ink-white-soft);">${esc(comp)}</p>
                  </article>
                `;
              }).join('')}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderAbout(root) {
    const { esc } = DC.utils;
    const { t } = DC.i18n;
    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container" style="max-width:920px;">
          <span class="eyebrow">${esc(t('about.eyebrow'))}</span>
          <h1 class="section-title" style="font-size:clamp(1.9rem,3.6vw,2.8rem);">${esc(t('about.title'))}</h1>
          <p class="section-lead" style="margin-bottom:26px;">${esc(t('about.lead'))}</p>

          <div class="grid-2" style="margin-bottom:24px;">
            <div class="card">
              <span class="tag tag-yellow" style="margin-bottom:10px;">${esc(t('about.parentTag'))}</span>
              <h2 style="font-family:var(--font-editorial);margin:4px 0 10px;">${esc(t('about.parentTitle'))}</h2>
              <p style="margin:0;color:var(--ink-white-soft);">${esc(t('about.parentDesc'))}</p>
            </div>
            <div class="card">
              <span class="tag tag-blue" style="margin-bottom:10px;">${esc(t('about.platTag'))}</span>
              <h2 style="font-family:var(--font-editorial);margin:4px 0 10px;">LEARN DESIGN</h2>
              <p style="margin:0;color:var(--ink-white-soft);"><strong>${esc(t('about.platDesc'))}</strong></p>
            </div>
          </div>

          <div class="card">
            <span class="tag tag-yellow" style="margin-bottom:10px;">${esc(t('about.contactTag'))}</span>
            <p style="margin:0 0 14px;color:var(--ink-white-soft);">${esc(t('about.contactNote'))}</p>
            <div class="grid-2 font-mono" style="font-size:0.85rem;">
              <a href="https://www.instagram.com/neuronclub.dz/" target="_blank" rel="noopener noreferrer" class="inset-panel" style="display:flex;justify-content:space-between;align-items:center;color:var(--ink-white);overflow-wrap:anywhere;">
                <span>Instagram — NEURON Club (@neuronclub.dz)</span>
                <span style="color:var(--accent-yellow);">↗</span>
              </a>
              <a href="https://neuron-ai-club.vercel.app/ar/" target="_blank" rel="noopener noreferrer" class="inset-panel" style="display:flex;justify-content:space-between;align-items:center;color:var(--ink-white);overflow-wrap:anywhere;">
                <span>Website — NEURON AI Club</span>
                <span style="color:var(--accent-yellow);">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  DC.pages = DC.pages || {};
  DC.pages.home = renderHome;
  DC.pages.about = renderAbout;
})(window);
