/* ==========================================================================
   NEURON — LEARN DESIGN | Learn Hub: Design Academy (63 Lessons, EN/AR)
   Unified dark editorial reading surface, collapsible sections & bilingual support.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  let activeCat = 'A';
  let activeLevel = 'All';
  let searchQuery = '';
  let activeLessonId = 'A-01';
  let quizSelection = {};
  let quizSubmitted = false;

  function renderAcademy(root, params = {}) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';

    const categories = DC.academyData.getCategories().map((c) => DC.i18nAcademyAr.localizeCategory(c));
    const rawLessons = DC.academyData.getAllLessons();
    const allLessons = rawLessons.map((l) => DC.i18nAcademyAr.localizeLesson(l));

    if (params.lessonId && allLessons.some((l) => l.id === params.lessonId)) {
      activeLessonId = params.lessonId;
      const found = allLessons.find((l) => l.id === activeLessonId);
      if (found) activeCat = found.categoryId;
    }

    const state = DC.store.getState();
    const completedSet = new Set(state.completedLessons);

    const filteredLessons = allLessons.filter((l, idx) => {
      const raw = rawLessons[idx];
      const matchCat = searchQuery.trim() ? true : l.categoryId === activeCat;
      const matchLevel = activeLevel === 'All' || l.level === activeLevel;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.intro.toLowerCase().includes(q) ||
        raw.title.toLowerCase().includes(q);
      return matchCat && matchLevel && matchSearch;
    });

    let currentLesson =
      allLessons.find((l) => l.id === activeLessonId) ||
      filteredLessons[0] ||
      allLessons[0];
    if (
      filteredLessons.length > 0 &&
      !filteredLessons.some((l) => l.id === currentLesson.id)
    ) {
      currentLesson = filteredLessons[0];
      activeLessonId = currentLesson.id;
    }

    const catObj = categories.find((c) => c.id === activeCat) || categories[0];
    const totalDone = completedSet.size;
    const totalPct = Math.round((totalDone / Math.max(1, allLessons.length)) * 100);
    const levelLabel = (lvl) =>
      lvl === 'Beginner' ? t('ui.beginner') : lvl === 'Intermediate' ? t('ui.intermediate') : lvl === 'Advanced' ? t('ui.advanced') : lvl;

    root.innerHTML = `
      <div class="surface-editorial section">
        <div class="container">
          <!-- LEARN HUB SWITCHER -->
          <div class="hub-subnav" role="tablist" aria-label="${esc(t('nav.learn'))}">
            <button class="hub-subtab active" data-nav="academy" role="tab" aria-selected="true">${esc(t('nav.academy'))}</button>
            <button class="hub-subtab" data-nav="dictionary" role="tab" aria-selected="false">${esc(t('nav.dictionary'))}</button>
          </div>

          <div class="section-header-row" style="margin-bottom:20px;">
            <div>
              <span class="eyebrow">${esc(t('learn.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('nav.academy'))}</h1>
              <p class="section-lead">${esc(t('learn.lead'))}</p>
            </div>
            <div class="card" style="padding:14px 18px;min-width:min(240px, 100%);width:100%;max-width:300px;">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;font-weight:700;margin-bottom:8px;color:var(--ink-white);">
                <span>${esc(t('academy.progress'))}</span>
                <span class="font-mono" style="color:var(--accent-yellow);">${totalDone} / ${allLessons.length} (${totalPct}%)</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${totalPct}%;"></div></div>
            </div>
          </div>

          <!-- Search & Level Filter -->
          <div class="card" style="padding:14px 16px;margin-bottom:20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
            <div style="flex:1;min-width:min(220px, 100%);">
              <label for="academy-search" class="sr-only">${esc(t('ui.search'))}</label>
              <input id="academy-search" class="input" type="search" placeholder="${esc(t('academy.searchPh'))}" value="${esc(searchQuery)}" />
            </div>
            <div class="filter-bar">
              ${['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => `
                <button class="filter-pill ${activeLevel === lvl ? 'active' : ''}" data-level="${lvl}">
                  ${lvl === 'All' ? esc(t('academy.allPaths')) : esc(levelLabel(lvl))}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Category Tabs -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(195px, 100%),1fr));gap:10px;margin-bottom:22px;">
            ${categories.map((cat) => {
              const catLessons = allLessons.filter((l) => l.categoryId === cat.id);
              const catDone = catLessons.filter((l) => completedSet.has(l.id)).length;
              return `
                <button class="category-tab ${activeCat === cat.id && !searchQuery.trim() ? 'active' : ''}" data-cat="${esc(cat.id)}">
                  <div>
                    <div class="category-tab-code">${esc(cat.code)}</div>
                    <div>${esc(cat.title)}</div>
                  </div>
                  <span class="font-mono" style="font-size:0.76rem;color:var(--accent-yellow);">${catDone}/${catLessons.length}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="academy-layout">
            <!-- Sidebar Lesson List -->
            <aside class="academy-sidebar">
              <div class="academy-sidebar-heading">
                ${searchQuery.trim() ? `${esc(t('ui.search'))} (${filteredLessons.length})` : `${esc(catObj.title)} (${filteredLessons.length})`}
              </div>
              <div class="academy-list-scroll">
                ${filteredLessons.length === 0 ? `<div class="empty-state">${esc(t('ui.noResults'))}</div>` : filteredLessons.map((l) => {
                  const done = completedSet.has(l.id);
                  const isCurr = currentLesson && currentLesson.id === l.id;
                  return `
                    <button class="category-tab ${isCurr ? 'active' : ''}" data-lesson="${esc(l.id)}" style="padding:10px 12px;font-weight:600;font-size:0.85rem;">
                      <span style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span class="font-mono" style="font-size:0.72rem;color:${isCurr ? 'var(--accent-yellow)' : 'var(--ink-slate)'};flex-shrink:0;">${esc(l.id)}</span>
                        <span>${esc(l.title)}</span>
                      </span>
                      <span style="color:${done ? 'var(--status-success-ink)' : 'inherit'};font-weight:700;flex-shrink:0;">${done ? '✓' : ''}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </aside>

            <!-- Active Lesson Reader -->
            ${currentLesson ? renderLessonReader(currentLesson, completedSet.has(currentLesson.id), allLessons, levelLabel, isAr) : `<div class="empty-state">${esc(t('ui.noResults'))}</div>`}
          </div>
        </div>
      </div>
    `;

    // Wire events
    const searchInput = document.getElementById('academy-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderAcademy(root);
        const r = document.getElementById('academy-search');
        if (r) { r.focus(); r.setSelectionRange(r.value.length, r.value.length); }
      });
    }

    root.querySelectorAll('[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => { activeLevel = btn.dataset.level; renderAcademy(root); });
    });

    root.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        searchQuery = '';
        quizSelection = {};
        quizSubmitted = false;
        const firstInCat = allLessons.find((l) => l.categoryId === activeCat);
        if (firstInCat) activeLessonId = firstInCat.id;
        if (DC.sound) DC.sound.play('click');
        renderAcademy(root);
      });
    });

    root.querySelectorAll('[data-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLessonId = btn.dataset.lesson;
        quizSelection = {};
        quizSubmitted = false;
        if (DC.sound) DC.sound.play('click');
        renderAcademy(root);
        window.scrollTo({ top: 100, behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizSubmitted) return;
        quizSelection[Number(btn.dataset.qi)] = Number(btn.dataset.oi);
        renderAcademy(root);
      });
    });

    const submitQuizBtn = document.getElementById('btn-submit-lesson-quiz');
    if (submitQuizBtn) {
      submitQuizBtn.addEventListener('click', () => {
        quizSubmitted = true;
        const correct = currentLesson.quiz.filter((q, idx) => quizSelection[idx] === q.a).length;
        if (correct === currentLesson.quiz.length) {
          if (DC.sound) DC.sound.play('success');
          DC.utils.toast(t('academy.quizPerfect'), 'success');
        } else {
          if (DC.sound) DC.sound.play('feedback');
          DC.utils.toast(`${correct}/${currentLesson.quiz.length} — ${t('academy.quizPartial')}`, 'info');
        }
        renderAcademy(root);
      });
    }

    const completeBtn = document.getElementById('btn-toggle-complete');
    if (completeBtn && currentLesson) {
      completeBtn.addEventListener('click', () => {
        const nowDone = DC.store.toggleLessonComplete(currentLesson.id, currentLesson.title);
        if (DC.sound) DC.sound.play(nowDone ? 'success' : 'click');
        DC.utils.toast(nowDone ? t('academy.toastDone') : t('academy.toastUndone'), nowDone ? 'success' : 'info');
        renderAcademy(root);
      });
    }
  }

  function renderLessonReader(lesson, isDone, allLessons, levelLabel) {
    const { esc, renderConceptSvg } = DC.utils;
    const { t } = DC.i18n;
    const idx = allLessons.findIndex((l) => l.id === lesson.id);
    const nextLesson = idx >= 0 && idx < allLessons.length - 1 ? allLessons[idx + 1] : null;

    return `
      <article class="lesson-reader content-swap">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px;">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag tag-yellow font-mono">${esc(lesson.id)}</span>
            <span class="tag tag-blue">${esc(levelLabel(lesson.level))}</span>
            ${isDone ? `<span class="tag tag-success">${esc(t('ui.completed'))} ✓</span>` : ''}
          </div>
          <button id="btn-toggle-complete" class="btn ${isDone ? 'btn-secondary' : 'btn-primary'} btn-sm">
            ${isDone ? esc(t('academy.markedDone')) : esc(t('academy.markDone'))}
          </button>
        </div>

        <h2 style="font-family:var(--font-editorial);font-size:clamp(1.5rem, 4vw, 2.05rem);line-height:1.18;margin:0 0 12px;">${esc(lesson.title)}</h2>
        <p class="lesson-intro">${esc(lesson.intro)}</p>

        <div style="margin-bottom:22px;">
          <div class="lesson-meta-label">${esc(t('academy.diagram'))}</div>
          <div class="lesson-diagram-frame">${renderConceptSvg(lesson.diagramType + ' ' + lesson.title)}</div>
        </div>

        <h3 style="margin:0 0 8px;">${esc(t('academy.explanation'))}</h3>
        <p class="lesson-prose">${esc(lesson.explanation)}</p>

        <h3 style="margin:0 0 8px;">${esc(t('academy.goodBad'))}</h3>
        <div class="comparison-grid">
          <div class="compare-box good">
            <strong class="compare-title">${esc(t('academy.good'))}</strong>
            <p>${esc(lesson.goodExample)}</p>
          </div>
          <div class="compare-box bad">
            <strong class="compare-title">${esc(t('academy.bad'))}</strong>
            <p>${esc(lesson.badExample)}</p>
          </div>
        </div>

        <!-- Clean Collapsible Details for Calm Reading -->
        <details class="lesson-accordion" open>
          <summary>
            <span>${esc(t('academy.principles'))} &amp; ${esc(t('academy.apps'))}</span>
            <span class="accordion-chevron" aria-hidden="true">▾</span>
          </summary>
          <div class="lesson-accordion-body grid-2">
            <div>
              <strong>${esc(t('academy.principles'))}</strong>
              <ul class="lesson-list">
                ${lesson.principles.map((p) => `<li>${esc(p)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <strong>${esc(t('academy.apps'))}</strong>
              <ul class="lesson-list">
                ${lesson.applications.map((a) => `<li>${esc(a)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </details>

        <details class="lesson-accordion">
          <summary>
            <span>${esc(t('academy.tips'))} &amp; ${esc(t('academy.mistakes'))}</span>
            <span class="accordion-chevron" aria-hidden="true">▾</span>
          </summary>
          <div class="lesson-accordion-body grid-2">
            <div>
              <strong>${esc(t('academy.tips'))}</strong>
              <ul class="lesson-list">
                ${lesson.tips.map((tp) => `<li>${esc(tp)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <strong>${esc(t('academy.mistakes'))}</strong>
              <ul class="lesson-list">
                ${lesson.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </details>

        <!-- Knowledge Quiz -->
        <div class="quiz-panel">
          <h3 style="margin:0 0 14px;">${esc(t('academy.quiz'))}</h3>
          ${lesson.quiz.map((item, qi) => `
            <div style="margin-bottom:14px;">
              <p class="quiz-question">${qi + 1}. ${esc(item.q)}</p>
              ${item.options.map((opt, oi) => {
                const selected = quizSelection[qi] === oi;
                let cls = selected ? 'selected' : '';
                if (quizSubmitted) {
                  if (oi === item.a) cls = 'correct';
                  else if (selected) cls = 'wrong';
                }
                return `<button class="quiz-option ${cls}" data-quiz-opt="1" data-qi="${qi}" data-oi="${oi}">${esc(opt)}</button>`;
              }).join('')}
            </div>
          `).join('')}
          <button id="btn-submit-lesson-quiz" class="btn btn-primary btn-sm">${esc(t('academy.checkAnswers'))}</button>
        </div>

        <div class="lesson-footer-nav">
          <button class="btn btn-secondary btn-sm" data-nav="${esc(lesson.relatedRoute)}">
            ${esc(t('academy.practiceCta'))}: ${esc(lesson.relatedLabel)} →
          </button>
          ${nextLesson ? `<button class="btn btn-primary btn-sm" data-lesson="${esc(nextLesson.id)}">${esc(t('academy.nextLesson'))}: ${esc(nextLesson.title)} →</button>` : ''}
        </div>
      </article>
    `;
  }

  DC.pages = DC.pages || {};
  DC.pages.academy = renderAcademy;
})(window);
