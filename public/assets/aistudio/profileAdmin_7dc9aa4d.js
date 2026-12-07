/* ==========================================================================
   NEURON — DESIGN CORNER | My Progress, Sound Settings & Protected Admin (EN/AR)
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});
  const ADMIN_PASSCODE = 'NEURON-ADMIN-2026';

  let adminTab = 'lessons';

  function renderProgress(root) {
    const { esc, copyText } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { BADGES_AR, LEVELS_AR } = DC.i18nContentAr;

    const state = DC.store.getState();
    const allLessons = DC.academyData.getAllLessons();
    const allChallenges = DC.challengesData.getAllChallenges();
    const levelInfo = DC.store.getLevelInfo(state.points);
    const earnedBadges = DC.store.getEarnedBadges(state);
    const earnedIds = new Set(earnedBadges.map((b) => b.id));
    const favResources = DC.exploreData.getResources().filter((r) => state.favoriteResources.includes(r.id));
    const lvlTitle = isAr ? (LEVELS_AR[levelInfo.current.level] || levelInfo.current.title) : levelInfo.current.title;

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:22px;">
            <div>
              <span class="eyebrow">${esc(t('prog.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('prog.title'))}</h1>
              <p class="section-lead">${esc(t('prog.lead'))}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-secondary btn-sm" data-nav="admin">${esc(t('nav.admin'))}</button>
              <button id="btn-reset-progress" class="btn btn-ghost btn-sm" style="color:var(--status-error);">${esc(t('prog.resetBtn'))}</button>
            </div>
          </div>

          <!-- Alias + Level + Sound Toggle -->
          <div class="grid-2" style="margin-bottom:22px;">
            <div class="card" style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <div style="font-size:0.76rem;color:var(--accent-yellow);font-weight:700;margin-bottom:6px;">${esc(t('prog.aliasLabel'))}</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  <input id="inp-learner-name" class="input" value="${esc(state.learnerName)}" maxlength="32" style="flex:1;min-width:140px;" />
                  <button id="btn-save-name" class="btn btn-secondary btn-sm">${esc(t('prog.updateBtn'))}</button>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:10px;border-top:1px solid var(--border-dark);">
                <div>
                  <strong style="font-size:0.9rem;">${esc(t('prog.soundTitle'))}</strong>
                  <div style="font-size:0.78rem;color:var(--ink-slate);">${esc(t('prog.soundDesc'))}</div>
                </div>
                <button id="btn-toggle-sound" class="btn ${state.soundEnabled ? 'btn-primary' : 'btn-secondary'} btn-sm">
                  ${state.soundEnabled ? esc(t('nav.soundOn')) : esc(t('nav.soundOff'))}
                </button>
              </div>
            </div>

            <div class="card" style="display:flex;flex-direction:column;justify-content:center;">
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
                <strong style="font-size:1.15rem;">${esc(t('home.level'))} ${levelInfo.current.level}: ${esc(lvlTitle)}</strong>
                <span class="font-mono" style="color:var(--accent-yellow);font-weight:700;">${state.points} ${esc(t('home.pts'))}</span>
              </div>
              <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${levelInfo.progressPct}%;"></div></div>
              <div class="grid-3" style="gap:10px;margin-top:8px;">
                <div style="padding:10px;background:var(--bg-navy);border-radius:8px;text-align:center;">
                  <div class="font-mono" style="font-size:1.25rem;font-weight:800;color:var(--accent-yellow);">${state.completedLessons.length}/${allLessons.length}</div>
                  <div style="font-size:0.74rem;color:var(--ink-slate);">${esc(t('home.lessonsDone'))}</div>
                </div>
                <div style="padding:10px;background:var(--bg-navy);border-radius:8px;text-align:center;">
                  <div class="font-mono" style="font-size:1.25rem;font-weight:800;color:var(--accent-yellow);">${state.completedChallenges.length}/${allChallenges.length}</div>
                  <div style="font-size:0.74rem;color:var(--ink-slate);">${esc(t('home.challengesDone'))}</div>
                </div>
                <div style="padding:10px;background:var(--bg-navy);border-radius:8px;text-align:center;">
                  <div class="font-mono" style="font-size:1.25rem;font-weight:800;color:var(--ink-white);">${earnedBadges.length}/${DC.store.BADGES.length}</div>
                  <div style="font-size:0.74rem;color:var(--ink-slate);">${esc(t('home.badgesEarned'))}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Badges -->
          <div class="card" style="margin-bottom:22px;">
            <h2 style="margin:0 0 14px;font-size:1.15rem;">${esc(t('prog.badgesTitle'))}</h2>
            <div class="grid-3">
              ${DC.store.BADGES.map((b) => {
                const unlocked = earnedIds.has(b.id);
                const bAr = isAr && BADGES_AR[b.id];
                return `
                  <div style="padding:14px;border-radius:10px;background:var(--bg-navy);border:1px solid ${unlocked ? 'var(--accent-yellow)' : 'var(--border-dark)'};opacity:${unlocked ? '1' : '0.58'};">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <strong>${esc(bAr ? bAr[0] : b.name)}</strong>
                      <span class="tag ${unlocked ? 'tag-success' : ''}">${unlocked ? esc(t('prog.earned')) : esc(t('prog.locked'))}</span>
                    </div>
                    <p style="margin:0;font-size:0.82rem;color:var(--ink-white-soft);">${esc(bAr ? bAr[1] : b.desc)}</p>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:22px;">
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <h2 style="margin:0;font-size:1.12rem;">${esc(t('prog.savedPalettes'))}</h2>
                <button class="btn btn-ghost btn-sm" data-nav="color-lab">${esc(t('nav.colorLab'))} →</button>
              </div>
              ${state.savedPalettes.length === 0 ? `<div class="empty-state" style="padding:18px;">${esc(t('color.savedEmpty'))}</div>` : `
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${state.savedPalettes.map((p) => `
                    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px;background:var(--bg-navy);border-radius:8px;">
                      <div>
                        <div style="font-weight:700;font-size:0.86rem;">${esc(p.name)}</div>
                        <div style="font-size:0.74rem;color:var(--ink-slate);">${esc(p.harmony)}</div>
                      </div>
                      <div style="display:flex;gap:5px;">
                        ${p.colors.map((c) => `<span title="${c}" data-pcopy="${c}" style="width:20px;height:20px;border-radius:5px;background:${c};cursor:pointer;"></span>`).join('')}
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <h2 style="margin:0;font-size:1.12rem;">${esc(t('prog.bookmarkedRes'))}</h2>
                <button class="btn btn-ghost btn-sm" data-nav="resources">${esc(t('nav.resources'))} →</button>
              </div>
              ${favResources.length === 0 ? `<div class="empty-state" style="padding:18px;">${esc(t('ui.noResults'))}</div>` : `
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${favResources.map((r) => `
                    <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--bg-navy);border-radius:8px;border:1px solid var(--border-dark);">
                      <strong>${esc(r.name)}</strong>
                      <span style="color:var(--accent-yellow);">↗</span>
                    </a>
                  `).join('')}
                </div>
              `}
            </div>
          </div>

          <div class="grid-2">
            <div class="card">
              <h2 style="margin:0 0 12px;font-size:1.12rem;">${esc(t('prog.recentAct'))}</h2>
              ${state.recentActivities.length === 0 ? `<div class="empty-state" style="padding:18px;">${esc(t('prog.emptyAct'))}</div>` : `
                <ul style="margin:0;padding-inline-start:18px;display:flex;flex-direction:column;gap:8px;color:var(--ink-white-soft);font-size:0.86rem;">
                  ${state.recentActivities.slice(0, 10).map((a) => `
                    <li>${esc(a.label)} <span class="font-mono" style="font-size:0.74rem;color:var(--ink-slate);">· ${new Date(a.timestamp).toLocaleDateString()}</span></li>
                  `).join('')}
                </ul>
              `}
            </div>
            <div class="card">
              <h2 style="margin:0 0 12px;font-size:1.12rem;">${esc(t('prog.chalHistory'))}</h2>
              ${state.challengeHistory.length === 0 ? `<div class="empty-state" style="padding:18px;">${esc(t('prog.emptyChal'))}</div>` : `
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${state.challengeHistory.slice(0, 8).map((ch) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:var(--bg-navy);border-radius:8px;">
                      <span style="font-size:0.86rem;">${esc(ch.title)}</span>
                      <span class="font-mono tag ${ch.pct >= 60 ? 'tag-success' : 'tag-warning'}">${ch.pct}%</span>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-save-name').addEventListener('click', () => {
      const val = document.getElementById('inp-learner-name').value.trim();
      if (!val) return;
      DC.store.getState().learnerName = val;
      DC.store.saveState();
      DC.utils.toast(t('prog.updateBtn') + ' ✓', 'success');
    });

    document.getElementById('btn-toggle-sound').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      DC.store.saveState();
      if (state.soundEnabled && DC.sound) DC.sound.play('click');
      renderProgress(root);
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm(t('prog.resetBtn') + '?')) {
        DC.store.resetAllProgress();
        renderProgress(root);
      }
    });

    root.querySelectorAll('[data-pcopy]').forEach((el) => el.addEventListener('click', () => copyText(el.dataset.pcopy)));
  }

  /* ---------------- 2. PROTECTED ADMIN CONSOLE ---------------- */
  function renderAdmin(root) {
    const { esc } = DC.utils;
    const { t } = DC.i18n;
    const state = DC.store.getState();

    if (!state.adminUnlocked) {
      root.innerHTML = `
        <div class="surface-dark section">
          <div class="container" style="max-width:520px;">
            <div class="card" style="padding:30px;">
              <span class="tag tag-yellow" style="margin-bottom:10px;">${esc(t('admin.lockedTag'))}</span>
              <h1 style="font-family:var(--font-editorial);margin:4px 0 10px;">${esc(t('admin.title'))}</h1>
              <p style="color:var(--ink-white-soft);font-size:0.92rem;margin:0 0 18px;">${esc(t('admin.lockedDesc'))}</p>
              <form id="admin-login-form" style="display:flex;flex-direction:column;gap:12px;">
                <label for="admin-pass" style="font-size:0.82rem;font-weight:700;">${esc(t('admin.passLabel'))}</label>
                <input id="admin-pass" type="password" class="input" required />
                <button type="submit" class="btn btn-primary">${esc(t('admin.unlockBtn'))}</button>
              </form>
              <div style="margin-top:16px;padding:10px 12px;background:var(--bg-navy);border-radius:8px;font-size:0.78rem;color:var(--ink-slate);">
                ${esc(t('admin.demoHint'))} <code class="font-mono" style="color:var(--accent-yellow);">NEURON-ADMIN-2026</code>
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('admin-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('admin-pass').value.trim();
        if (code === ADMIN_PASSCODE) {
          state.adminUnlocked = true;
          DC.store.saveState();
          renderAdmin(root);
        } else {
          DC.utils.toast('Invalid passcode.', 'error');
        }
      });
      return;
    }

    const lessons = DC.academyData.getAllLessons();
    const cats = DC.academyData.getCategories();
    const works = DC.store.getCommunityWorks();

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('admin.lockedTag'))}</span>
              <h1 class="section-title">${esc(t('admin.title'))}</h1>
            </div>
            <button id="btn-admin-lock" class="btn btn-secondary btn-sm">${esc(t('admin.lockBtn'))}</button>
          </div>

          <div class="filter-bar" style="margin-bottom:20px;">
            ${[
              ['lessons', t('nav.academy')],
              ['challenges', t('nav.challenges')],
              ['poster', t('nav.posterLab')],
              ['palettes', t('nav.labs')],
              ['resources', t('nav.resources')],
              ['community', `${t('nav.community')} (${works.filter((w) => w.status === 'pending').length})`]
            ].map(([id, label]) => `
              <button class="filter-pill ${adminTab === id ? 'active' : ''}" data-atab="${id}">${esc(label)}</button>
            `).join('')}
          </div>

          <div id="admin-tab-body"></div>
        </div>
      </div>
    `;

    document.getElementById('btn-admin-lock').addEventListener('click', () => {
      state.adminUnlocked = false;
      DC.store.saveState();
      renderAdmin(root);
    });

    root.querySelectorAll('[data-atab]').forEach((b) => b.addEventListener('click', () => { adminTab = b.dataset.atab; renderAdmin(root); }));

    const body = document.getElementById('admin-tab-body');

    if (adminTab === 'lessons') {
      body.innerHTML = `
        <div class="grid-2" style="align-items:start;">
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Create Lesson</h2>
            <form id="adm-add-lesson" style="display:flex;flex-direction:column;gap:10px;">
              <select class="select" name="categoryId">${cats.map((c) => `<option value="${esc(c.id)}">${esc(c.code)} — ${esc(c.title)}</option>`).join('')}</select>
              <input class="input" name="title" required placeholder="Lesson Title" />
              <select class="select" name="level"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
              <input class="input" name="intro" required placeholder="Short Introduction" />
              <textarea class="textarea" name="explanation" required rows="3" placeholder="Detailed Explanation"></textarea>
              <button type="submit" class="btn btn-primary btn-sm">Publish Lesson</button>
            </form>
            <hr style="border-color:var(--border-dark);margin:18px 0;"/>
            <form id="adm-add-cat" style="display:flex;flex-wrap:wrap;gap:8px;">
              <input class="input" name="title" required placeholder="New Category Name" style="flex:1;min-width:140px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Add Category</button>
            </form>
          </div>
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Lessons (${lessons.length})</h2>
            <div style="max-height:420px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
              ${lessons.map((l) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;background:var(--bg-navy);border-radius:8px;">
                  <div>
                    <div style="font-weight:700;font-size:0.86rem;">${esc(l.id)} · ${esc(l.title)}</div>
                    <div style="font-size:0.74rem;color:var(--ink-slate);">${esc(l.level)}</div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button class="btn btn-ghost btn-sm" data-edit-lesson="${esc(l.id)}">Edit</button>
                    <button class="btn btn-ghost btn-sm" data-del-lesson="${esc(l.id)}" style="color:var(--status-error);">Delete</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
      document.getElementById('adm-add-lesson').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        state.adminContent.customLessons.push({
          id: `${f.categoryId.value}-C${Date.now().toString().slice(-3)}`,
          categoryId: f.categoryId.value, title: f.title.value.trim(), level: f.level.value,
          diagramType: 'composition', relatedRoute: 'playground', relatedLabel: 'Practice in Playground',
          intro: f.intro.value.trim(), explanation: f.explanation.value.trim(),
          applications: ['Club studio practice'], goodExample: 'Clear hierarchy.', badExample: 'Cluttered layout.',
          principles: ['Clarity first'], tips: ['Check thumbnail scale.'], mistakes: ['Overcrowding.'],
          quiz: [{ q: 'What drives visual communication?', options: ['Clarity & hierarchy', 'Decoration'], a: 0 }]
        });
        DC.store.saveState();
        DC.utils.toast('Lesson added!', 'success');
        renderAdmin(root);
      });
      document.getElementById('adm-add-cat').addEventListener('submit', (e) => {
        e.preventDefault();
        const id = 'X' + (state.adminContent.customCategories.length + 1);
        state.adminContent.customCategories.push({ id, code: `Category ${id}`, title: e.target.title.value.trim(), subtitle: 'Admin category', accent: '#F5C928' });
        DC.store.saveState();
        renderAdmin(root);
      });
      body.querySelectorAll('[data-edit-lesson]').forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.editLesson;
        const target = lessons.find((x) => x.id === id);
        const newTitle = target && prompt('Edit Lesson Title:', target.title);
        if (newTitle && newTitle.trim()) {
          state.adminContent.editedLessons[id] = { ...(state.adminContent.editedLessons[id] || {}), title: newTitle.trim() };
          DC.store.saveState();
          renderAdmin(root);
        }
      }));
      body.querySelectorAll('[data-del-lesson]').forEach((b) => b.addEventListener('click', () => {
        if (!state.adminContent.deletedLessonIds.includes(b.dataset.delLesson)) {
          state.adminContent.deletedLessonIds.push(b.dataset.delLesson);
          DC.store.saveState();
          renderAdmin(root);
        }
      }));
    } else if (adminTab === 'challenges') {
      const list = DC.challengesData.getAllChallenges();
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Create Challenge</h2>
            <form id="adm-add-challenge" style="display:flex;flex-direction:column;gap:10px;">
              <input class="input" name="title" required placeholder="Title" />
              <select class="select" name="category">${DC.challengesData.CHALLENGE_CATEGORIES.filter((c) => c !== 'All').map((c) => `<option>${esc(c)}</option>`).join('')}</select>
              <select class="select" name="difficulty"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select>
              <input class="input" name="prompt" required placeholder="Prompt" />
              <input class="input" name="opt0" required placeholder="Option A (Correct)" />
              <input class="input" name="opt1" required placeholder="Option B" />
              <input class="input" name="explanation" required placeholder="Explanation" />
              <button type="submit" class="btn btn-primary btn-sm">Add Challenge</button>
            </form>
          </div>
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Challenges (${list.length})</h2>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:380px;overflow-y:auto;">
              ${list.map((c) => `<div style="padding:10px;background:var(--bg-navy);border-radius:8px;"><strong>${esc(c.title)}</strong> <span class="tag">${esc(c.category)}</span></div>`).join('')}
            </div>
          </div>
        </div>
      `;
      document.getElementById('adm-add-challenge').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        state.adminContent.customChallenges.push({
          id: 'ch-custom-' + Date.now(), category: f.category.value, title: f.title.value.trim(), difficulty: f.difficulty.value,
          duration: '3 min', description: f.prompt.value.trim(), instructions: 'Select the best design answer.',
          type: 'choice', prompt: f.prompt.value.trim(), options: [f.opt0.value.trim(), f.opt1.value.trim()],
          correctIndex: 0, explanation: f.explanation.value.trim()
        });
        DC.store.saveState();
        renderAdmin(root);
      });
    } else if (adminTab === 'poster') {
      const exList = DC.posterData.getPosterExercises();
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Create Poster Exercise</h2>
            <form id="adm-add-poster" style="display:flex;flex-direction:column;gap:10px;">
              <input class="input" name="title" required placeholder="Exercise Title" />
              <select class="select" name="level"><option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Expert</option></select>
              <textarea class="textarea" name="brief" required rows="3" placeholder="Brief"></textarea>
              <input class="input" name="headline" required placeholder="Main Headline" />
              <button type="submit" class="btn btn-primary btn-sm">Add Exercise</button>
            </form>
          </div>
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Exercises (${exList.length})</h2>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${exList.map((ex) => `<div style="padding:10px;background:var(--bg-navy);border-radius:8px;"><strong>${esc(ex.title)}</strong> <span class="tag tag-yellow">${esc(ex.level)}</span></div>`).join('')}
            </div>
          </div>
        </div>
      `;
      document.getElementById('adm-add-poster').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        state.adminContent.customPosterExercises.push({
          id: 'poster-custom-' + Date.now(), number: 'Custom', title: f.title.value.trim(), level: f.level.value,
          brief: f.brief.value.trim(), hint: 'Maintain hierarchy and 6% margins.', bgColor: '#0B1933',
          elements: [
            { id: 'ce-head', role: 'primary', type: 'text', label: 'Headline', text: f.headline.value.trim(), x: 10, y: 18, w: 80, h: 14, fontSize: 32, fontWeight: 800, fontFamily: 'serif', color: '#FFFFFF', align: 'left' },
            { id: 'ce-date', role: 'meta', type: 'text', label: 'Date', text: 'TBA · NEURON', x: 10, y: 82, w: 48, h: 6, fontSize: 12, fontWeight: 700, fontFamily: 'mono', color: '#F5C928', align: 'left' }
          ]
        });
        DC.store.saveState();
        renderAdmin(root);
      });
    } else if (adminTab === 'palettes') {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Add Palette</h2>
            <form id="adm-add-pal" style="display:flex;flex-direction:column;gap:10px;">
              <input class="input" name="name" required placeholder="Palette Name" />
              <select class="select" name="category">${DC.labsData.PALETTE_CATEGORIES.filter((c) => c !== 'All').map((c) => `<option>${esc(c)}</option>`).join('')}</select>
              <input class="input font-mono" name="colors" required value="#0B1933, #142746, #F5C928, #FFFFFF, #17191F" />
              <input class="input" name="note" required placeholder="Description" />
              <button type="submit" class="btn btn-primary btn-sm">Add Palette</button>
            </form>
          </div>
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.12rem;">Add Font</h2>
            <form id="adm-add-font" style="display:flex;flex-direction:column;gap:10px;">
              <input class="input" name="name" required placeholder="Font Name" />
              <select class="select" name="category"><option>Serif</option><option>Sans-Serif</option><option>Display</option><option>Script</option><option>Monospace</option></select>
              <input class="input" name="personality" required placeholder="Personality" />
              <input class="input" name="sample" required placeholder="Sample text" />
              <button type="submit" class="btn btn-primary btn-sm">Add Font</button>
            </form>
          </div>
        </div>
      `;
      document.getElementById('adm-add-pal').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        state.adminContent.customPalettes.push({
          id: 'pal-adm-' + Date.now(), name: f.name.value.trim(), category: f.category.value,
          colors: f.colors.value.split(',').map((c) => DC.utils.normalizeHex(c)).slice(0, 5), note: f.note.value.trim()
        });
        DC.store.saveState();
        DC.utils.toast('Palette added!', 'success');
      });
      document.getElementById('adm-add-font').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        state.adminContent.customFonts.push({
          id: 'f-adm-' + Date.now(), name: f.name.value.trim(), css: `'${f.name.value.trim()}', sans-serif`,
          category: f.category.value, personality: f.personality.value.trim(), bestFor: 'Admin entry', sample: f.sample.value.trim()
        });
        DC.store.saveState();
        DC.utils.toast('Font added!', 'success');
      });
    } else if (adminTab === 'resources') {
      body.innerHTML = `
        <div class="card" style="max-width:540px;">
          <h2 style="margin:0 0 12px;font-size:1.12rem;">Add Resource</h2>
          <form id="adm-add-res" style="display:flex;flex-direction:column;gap:10px;">
            <input class="input" name="name" required placeholder="Name" />
            <select class="select" name="category">${DC.exploreData.RESOURCE_CATEGORIES.filter((c) => c !== 'All').map((c) => `<option>${esc(c)}</option>`).join('')}</select>
            <input class="input" name="url" type="url" required placeholder="https://..." />
            <textarea class="textarea" name="description" required rows="2" placeholder="Description"></textarea>
            <button type="submit" class="btn btn-primary btn-sm">Add Resource</button>
          </form>
        </div>
      `;
      document.getElementById('adm-add-res').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        state.adminContent.customResources.push({
          id: 'res-adm-' + Date.now(), name: f.name.value.trim(), category: f.category.value,
          url: f.url.value.trim(), description: f.description.value.trim(), usage: 'Admin entry'
        });
        DC.store.saveState();
        DC.utils.toast('Resource added!', 'success');
      });
    } else if (adminTab === 'community') {
      body.innerHTML = `
        <div class="card">
          <h2 style="margin:0 0 14px;font-size:1.12rem;">Moderation Queue</h2>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${works.map((w) => `
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding:12px;background:var(--bg-navy);border-radius:10px;">
                <div>
                  <strong>${esc(w.title)}</strong>
                  <span class="tag ${w.status === 'approved' ? 'tag-success' : 'tag-warning'}">${esc(w.status)}</span>
                  ${w.featured ? `<span class="tag tag-yellow">Featured</span>` : ''}
                  <div style="font-size:0.8rem;color:var(--ink-slate);">${esc(w.creator)} · ${esc(w.category)}</div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${w.status !== 'approved' ? `<button class="btn btn-primary btn-sm" data-mod-app="${esc(w.id)}">Approve</button>` : ''}
                  <button class="btn btn-secondary btn-sm" data-mod-feat="${esc(w.id)}">${w.featured ? 'Unfeature' : 'Feature'}</button>
                  <button class="btn btn-ghost btn-sm" data-mod-del="${esc(w.id)}" style="color:var(--status-error);">Delete</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      body.querySelectorAll('[data-mod-app]').forEach((b) => b.addEventListener('click', () => { DC.store.updateCommunityWork(b.dataset.modApp, { status: 'approved' }); renderAdmin(root); }));
      body.querySelectorAll('[data-mod-feat]').forEach((b) => b.addEventListener('click', () => { const w = works.find((x) => x.id === b.dataset.modFeat); if (w) { DC.store.updateCommunityWork(w.id, { featured: !w.featured }); renderAdmin(root); } }));
      body.querySelectorAll('[data-mod-del]').forEach((b) => b.addEventListener('click', () => { DC.store.deleteCommunityWork(b.dataset.modDel); renderAdmin(root); }));
    }
  }

  DC.pages = DC.pages || {};
  DC.pages.progress = renderProgress;
  DC.pages.admin = renderAdmin;
})(window);
