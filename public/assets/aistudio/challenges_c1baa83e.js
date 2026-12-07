/* ==========================================================================
   NEURON — DESIGN CORNER | Design Challenges & Gamification (EN / AR)
   All 10 challenge entries preserved with bilingual support & sound feedback.
   ========================================================================== */

(function (global) {
  const DC = (global.DesignCorner = global.DesignCorner || {});

  let activeCategory = 'All';
  let activeChallengeId = 'ch-daily-1';
  let choicePick = null;
  let multiPicks = {};
  let hotspotPicks = new Set();
  let orderPicks = [];
  let submittedResult = null;

  function selectChallenge(id) {
    activeChallengeId = id;
    choicePick = null;
    multiPicks = {};
    hotspotPicks = new Set();
    orderPicks = [];
    submittedResult = null;
  }

  function renderChallenges(root, params = {}) {
    const { esc } = DC.utils;
    const { t, getLang } = DC.i18n;
    const isAr = getLang() === 'ar';
    const { CHALLENGE_CATEGORIES, getAllChallenges } = DC.challengesData;
    const { CHALLENGES_AR, LEVELS_AR } = DC.i18nContentAr;

    const all = getAllChallenges();
    if (params.challengeId && all.some((c) => c.id === params.challengeId)) {
      selectChallenge(params.challengeId);
    }

    const filtered = all.filter((c) => activeCategory === 'All' || c.category === activeCategory);
    let current = all.find((c) => c.id === activeChallengeId) || filtered[0] || all[0];
    if (filtered.length > 0 && !filtered.some((c) => c.id === current.id)) {
      current = filtered[0];
      selectChallenge(current.id);
    }

    const state = DC.store.getState();
    const levelInfo = DC.store.getLevelInfo(state.points);
    const earnedBadges = DC.store.getEarnedBadges(state);
    const completedSet = new Set(state.completedChallenges);
    const currIdx = all.findIndex((c) => c.id === current.id);
    const nextCh = currIdx >= 0 && currIdx < all.length - 1 ? all[currIdx + 1] : null;

    const catDisplay = (cat) => {
      if (cat === 'All') return t('ui.all');
      if (!isAr) return cat;
      const found = all.find((c) => c.category === cat);
      return found && CHALLENGES_AR[found.id] ? CHALLENGES_AR[found.id].category : cat;
    };

    const curAr = isAr && CHALLENGES_AR[current.id];
    const lvlTitle = isAr ? (LEVELS_AR[levelInfo.current.level] || levelInfo.current.title) : levelInfo.current.title;

    root.innerHTML = `
      <div class="surface-dark section">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:18px;">
            <div>
              <span class="eyebrow">${esc(t('chal.eyebrow'))}</span>
              <h1 class="section-title">${esc(t('chal.title'))}</h1>
              <p class="section-lead">${esc(t('chal.lead'))}</p>
            </div>
            <div class="card" style="padding:14px 18px;min-width:min(250px, 100%);width:100%;max-width:340px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="font-size:0.9rem;">${esc(t('home.level'))} ${levelInfo.current.level}: ${esc(lvlTitle)}</strong>
                <span class="font-mono" style="color:var(--accent-yellow);font-weight:700;">${state.points} ${esc(t('home.pts'))}</span>
              </div>
              <div class="progress-track" style="margin-bottom:8px;"><div class="progress-fill" style="width:${levelInfo.progressPct}%;"></div></div>
              <div style="font-size:0.76rem;color:var(--ink-slate);">
                ${completedSet.size}/${all.length} ${esc(t('home.challengesDone'))} · ${earnedBadges.length}/${DC.store.BADGES.length} ${esc(t('home.badgesEarned'))}
              </div>
            </div>
          </div>

          <div class="filter-bar" style="margin-bottom:20px;">
            ${CHALLENGE_CATEGORIES.map((cat) => `
              <button class="filter-pill ${activeCategory === cat ? 'active' : ''}" data-chcat="${esc(cat)}">${esc(catDisplay(cat))}</button>
            `).join('')}
          </div>

          <div class="academy-layout">
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${filtered.map((c) => {
                const done = completedSet.has(c.id);
                const active = current.id === c.id;
                const cAr = isAr && CHALLENGES_AR[c.id];
                return `
                  <button class="card" data-chid="${esc(c.id)}" style="padding:12px 14px;text-align:start;cursor:pointer;border-color:${active ? 'var(--accent-yellow)' : 'var(--border-dark)'};background:${active ? 'rgba(245,201,40,0.12)' : 'var(--bg-navy-alt)'};">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                      <span class="tag tag-yellow" style="font-size:0.65rem;">${esc(cAr ? cAr.category : c.category)}</span>
                      <span style="font-size:0.78rem;color:${done ? '#4AD99D' : 'var(--ink-slate)'};">${done ? '✓ ' + esc(t('chal.cleared')) : esc(cAr ? cAr.difficulty : c.difficulty)}</span>
                    </div>
                    <div style="font-weight:700;font-size:0.9rem;">${esc(cAr ? cAr.title : c.title)}</div>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="card content-swap" style="padding:clamp(16px, 3vw, 26px);">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
                <div style="display:flex;gap:8px;">
                  <span class="tag tag-yellow">${esc(curAr ? curAr.category : current.category)}</span>
                  <span class="tag">${esc(curAr ? curAr.difficulty : current.difficulty)} · ${esc(curAr ? curAr.duration : current.duration)}</span>
                </div>
                ${completedSet.has(current.id) ? `<span class="tag tag-success">${esc(t('ui.completed'))} ✓</span>` : ''}
              </div>

              <h2 style="font-family:var(--font-editorial);font-size:clamp(1.38rem, 3.8vw, 1.85rem);margin:0 0 8px;">${esc(curAr ? curAr.title : current.title)}</h2>
              <p style="margin:0 0 18px;color:var(--ink-white-soft);">${esc(curAr ? curAr.instructions : current.instructions)}</p>

              ${renderChallengeVisual(current)}
              ${renderChallengeInteractive(current, curAr, esc, t)}

              ${submittedResult ? `
                <div style="margin-top:20px;padding:16px;border-radius:12px;background:var(--bg-navy);border:1px solid ${submittedResult.pct >= 60 ? 'var(--status-success)' : 'var(--accent-yellow)'};">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <strong style="font-size:1.05rem;">${submittedResult.pct >= 60 ? esc(t('chal.passed')) : esc(t('chal.keepGoing'))}</strong>
                    <span class="font-mono" style="font-size:1.35rem;font-weight:800;color:var(--accent-yellow);">${submittedResult.score}/${submittedResult.maxScore} (${submittedResult.pct}%)</span>
                  </div>
                  <p style="margin:0 0 14px;color:var(--ink-white-soft);font-size:0.9rem;">${esc(curAr ? curAr.explanation : current.explanation)}</p>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button id="ch-btn-retry" class="btn btn-secondary btn-sm">${esc(t('chal.retryCh'))}</button>
                    ${nextCh ? `<button id="ch-btn-next" class="btn btn-primary btn-sm">${esc(t('chal.nextCh'))} →</button>` : ''}
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-chcat]').forEach((b) => b.addEventListener('click', () => { activeCategory = b.dataset.chcat; renderChallenges(root); }));
    root.querySelectorAll('[data-chid]').forEach((b) => b.addEventListener('click', () => { selectChallenge(b.dataset.chid); renderChallenges(root); }));
    root.querySelectorAll('[data-chopt]').forEach((b) => b.addEventListener('click', () => { if (!submittedResult) { choicePick = Number(b.dataset.chopt); renderChallenges(root); } }));
    root.querySelectorAll('[data-mq]').forEach((b) => b.addEventListener('click', () => { if (!submittedResult) { multiPicks[Number(b.dataset.qi)] = Number(b.dataset.oi); renderChallenges(root); } }));
    root.querySelectorAll('[data-hotspot]').forEach((b) => b.addEventListener('click', () => {
      if (submittedResult) return;
      const id = b.dataset.hotspot;
      if (hotspotPicks.has(id)) hotspotPicks.delete(id); else hotspotPicks.add(id);
      renderChallenges(root);
    }));
    root.querySelectorAll('[data-order-item]').forEach((b) => b.addEventListener('click', () => {
      if (submittedResult) return;
      const id = b.dataset.orderItem;
      if (orderPicks.includes(id)) orderPicks = orderPicks.filter((x) => x !== id); else orderPicks.push(id);
      renderChallenges(root);
    }));

    const subBtn = document.getElementById('ch-btn-submit');
    if (subBtn) {
      subBtn.addEventListener('click', () => {
        let score = 0;
        let maxScore = 100;

        if (current.type === 'choice') {
          if (choicePick === null) { DC.utils.toast(t('chal.pickFirst'), 'warning'); return; }
          score = choicePick === current.correctIndex ? 100 : 25;
        } else if (current.type === 'multi-quiz') {
          maxScore = current.questions.length;
          score = current.questions.filter((q, idx) => multiPicks[idx] === q.a).length;
        } else if (current.type === 'hotspot') {
          const totalMistakes = current.targets.filter((x) => x.isMistake).length;
          maxScore = totalMistakes;
          let hits = 0;
          current.targets.forEach((x) => {
            if (x.isMistake && hotspotPicks.has(x.id)) hits++;
            if (!x.isMistake && hotspotPicks.has(x.id)) hits = Math.max(0, hits - 1);
          });
          score = hits;
        } else if (current.type === 'order') {
          if (orderPicks.length < current.items.length) { DC.utils.toast(t('chal.rankAll'), 'warning'); return; }
          maxScore = current.items.length;
          score = current.items.filter((it) => orderPicks[it.rank] === it.id).length;
        } else if (current.type === 'poster-bridge') {
          const best = Math.max(0, ...Object.values(DC.store.getState().posterBestScores || {}));
          if (best < current.minScore) {
            DC.utils.toast(`${t('poster.best')}: ${best}% (${current.minScore}%+)`, 'warning');
            return;
          }
          score = best;
        }

        const res = DC.store.recordChallengeResult(current.id, current.title, score, maxScore);
        submittedResult = { score, maxScore, pct: res.pct };
        if (DC.sound) DC.sound.play(res.pct >= 60 ? 'success' : 'feedback');
        DC.utils.toast(`${res.pct}%`, res.pct >= 60 ? 'success' : 'info');
        renderChallenges(root);
      });
    }

    document.getElementById('ch-btn-retry')?.addEventListener('click', () => { selectChallenge(current.id); renderChallenges(root); });
    const next = document.getElementById('ch-btn-next');
    if (next && nextCh) next.addEventListener('click', () => { selectChallenge(nextCh.id); renderChallenges(root); });
  }

  function renderChallengeVisual(ch) {
    if (ch.visualType === 'daily-card') {
      return `
        <div style="padding:18px;border-radius:12px;background:#1C3559;border:3px dashed #F5C928;text-align:center;margin-bottom:16px;direction:ltr;">
          <div style="font-size:15px;color:#6E8BB5;">NEURON AI SUMMIT</div>
          <div style="font-size:15px;color:#6E8BB5;">May 25 · Hall A · Free</div>
          <div style="font-size:15px;color:#6E8BB5;">Join us for talks and demos</div>
        </div>
      `;
    }
    if (ch.visualType === 'style-swiss') {
      return `<div style="max-width:320px;margin-bottom:16px;border-radius:12px;overflow:hidden;border:1px solid var(--border-dark);">${DC.exploreData.renderInspirationSvg('swiss-poster')}</div>`;
    }
    if (ch.visualType === 'color-audit') {
      return `
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;direction:ltr;">
          ${['#142746', '#F5C928', '#3C4858'].map((c) => `
            <div style="padding:12px 16px;border-radius:10px;background:#0B1933;border:1px solid var(--border-dark);color:${c};font-weight:700;">
              Sample Text on #0B1933 (${c})
            </div>
          `).join('')}
        </div>
      `;
    }
    if (ch.visualType === 'layout-wires') {
      return `
        <div class="grid-3" style="margin-bottom:16px;gap:12px;">
          <div style="padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
            <div style="font-size:0.74rem;margin-bottom:6px;color:var(--accent-yellow);">A</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div style="height:24px;background:#1A3156;grid-column:span 2;border-radius:4px;"></div>
              <div style="height:32px;background:#F5C928;opacity:0.75;border-radius:4px;"></div>
              <div style="height:32px;background:#FFFFFF;opacity:0.7;border-radius:4px;"></div>
            </div>
          </div>
          <div style="padding:12px;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);">
            <div style="font-size:0.74rem;margin-bottom:6px;color:var(--ink-slate);">B</div>
            <div style="position:relative;height:64px;">
              <div style="position:absolute;left:2%;top:4px;width:58%;height:20px;background:#1A3156;"></div>
              <div style="position:absolute;left:42%;top:20px;width:54%;height:24px;background:#D64550;opacity:0.7;"></div>
            </div>
          </div>
          <div style="padding:0;background:var(--bg-navy);border-radius:10px;border:1px solid var(--border-dark);overflow:hidden;">
            <div style="font-size:0.74rem;padding:4px 8px;color:var(--ink-slate);">C</div>
            <div style="height:52px;background:#1A3156;width:100%;"></div>
          </div>
        </div>
      `;
    }
    return '';
  }

  function renderChallengeInteractive(ch, curAr, esc, t) {
    if (ch.type === 'choice') {
      const prompt = curAr && curAr.prompt ? curAr.prompt : ch.prompt;
      const opts = curAr && curAr.options ? curAr.options : ch.options;
      return `
        <p style="font-weight:700;margin:0 0 12px;">${esc(prompt)}</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
          ${opts.map((opt, idx) => {
            const isSel = choicePick === idx;
            let border = isSel ? 'var(--accent-yellow)' : 'var(--border-dark)';
            let bg = isSel ? 'rgba(245,201,40,0.14)' : 'var(--bg-navy)';
            if (submittedResult) {
              if (idx === ch.correctIndex) { border = 'var(--status-success)'; bg = 'rgba(30,158,107,0.16)'; }
              else if (isSel) { border = 'var(--status-error)'; bg = 'rgba(214,69,80,0.16)'; }
            }
            return `<button data-chopt="${idx}" style="text-align:start;padding:12px 15px;border-radius:10px;border:1px solid ${border};background:${bg};cursor:pointer;">${esc(opt)}</button>`;
          }).join('')}
        </div>
        <button id="ch-btn-submit" class="btn btn-primary">${esc(t('chal.submitAns'))}</button>
      `;
    }

    if (ch.type === 'multi-quiz') {
      return `
        ${ch.questions.map((q, qi) => {
          const qAr = curAr && curAr.questions && curAr.questions[qi];
          const qText = qAr ? qAr[0] : q.q;
          const qOpts = qAr ? qAr[1] : q.options;
          return `
            <div style="margin-bottom:14px;">
              <p style="font-weight:700;margin:0 0 8px;">${qi + 1}. ${esc(qText)}</p>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${qOpts.map((opt, oi) => {
                  const isSel = multiPicks[qi] === oi;
                  let border = isSel ? 'var(--accent-yellow)' : 'var(--border-dark)';
                  let bg = isSel ? 'rgba(245,201,40,0.14)' : 'var(--bg-navy)';
                  if (submittedResult) {
                    if (oi === q.a) { border = 'var(--status-success)'; bg = 'rgba(30,158,107,0.16)'; }
                    else if (isSel) { border = 'var(--status-error)'; bg = 'rgba(214,69,80,0.16)'; }
                  }
                  return `<button data-mq="1" data-qi="${qi}" data-oi="${oi}" style="text-align:start;padding:10px 14px;border-radius:9px;border:1px solid ${border};background:${bg};cursor:pointer;">${esc(opt)}</button>`;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
        <button id="ch-btn-submit" class="btn btn-primary">${esc(t('chal.gradeQuiz'))}</button>
      `;
    }

    if (ch.type === 'hotspot') {
      return `
        <div style="position:relative;width:100%;max-width:440px;height:clamp(260px, 72vw, 340px);background:#1A3156;border-radius:12px;border:1px solid var(--border-dark);margin-bottom:16px;overflow:hidden;direction:ltr;">
          ${ch.targets.map((trg) => {
            const picked = hotspotPicks.has(trg.id);
            let outline = picked ? '2px solid var(--accent-yellow)' : '1px dashed rgba(255,255,255,0.22)';
            if (submittedResult) outline = trg.isMistake ? '2px solid var(--status-success)' : '1px solid var(--ink-slate)';
            const lbl = curAr && curAr.targets && curAr.targets[trg.id] ? curAr.targets[trg.id] : trg.label;
            return `
              <button data-hotspot="${esc(trg.id)}" style="position:absolute;left:${trg.x}%;top:${trg.y}%;width:${trg.w}%;height:${trg.h}%;border:${outline};border-radius:8px;background:${picked ? 'rgba(245,201,40,0.16)' : 'rgba(11,25,51,0.38)'};cursor:pointer;padding:6px;text-align:start;font-size:0.82rem;color:${trg.id === 'h-contrast' ? '#58759C' : '#FFFFFF'};font-family:${trg.id === 'h-script' ? "'Dancing Script', cursive" : 'inherit'};">
                ${esc(lbl)}
              </button>
            `;
          }).join('')}
        </div>
        <button id="ch-btn-submit" class="btn btn-primary">${esc(t('chal.checkMistakes'))} (${hotspotPicks.size} ${esc(t('chal.selectedCount'))})</button>
      `;
    }

    if (ch.type === 'order') {
      return `
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
          ${ch.items.map((it) => {
            const pos = orderPicks.indexOf(it.id);
            const txt = curAr && curAr.items && curAr.items[it.id] ? curAr.items[it.id] : it.text;
            return `
              <button data-order-item="${esc(it.id)}" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:12px 15px;border-radius:10px;border:1px solid ${pos !== -1 ? 'var(--accent-yellow)' : 'var(--border-dark)'};background:${pos !== -1 ? 'rgba(245,201,40,0.14)' : 'var(--bg-navy)'};cursor:pointer;text-align:start;">
                <span>${esc(txt)}</span>
                <span class="tag ${pos !== -1 ? 'tag-yellow' : ''}">${pos !== -1 ? '#' + (pos + 1) : esc(t('chal.clickToRank'))}</span>
              </button>
            `;
          }).join('')}
        </div>
        <button id="ch-btn-submit" class="btn btn-primary">${esc(t('chal.verifyOrder'))}</button>
      `;
    }

    if (ch.type === 'poster-bridge') {
      const best = Math.max(0, ...Object.values(DC.store.getState().posterBestScores || {}));
      return `
        <div style="padding:16px;background:var(--bg-navy);border-radius:12px;border:1px solid var(--border-dark);margin-bottom:16px;">
          <div style="font-size:0.9rem;margin-bottom:10px;">${esc(t('poster.best'))}: <strong class="font-mono" style="color:var(--accent-yellow);">${best}%</strong> (${ch.minScore}%+)</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" data-nav="poster-lab">${esc(t('chal.openPoster'))} →</button>
            <button id="ch-btn-submit" class="btn btn-primary btn-sm">${esc(t('chal.verifyPoster'))}</button>
          </div>
        </div>
      `;
    }

    return '';
  }

  DC.pages = DC.pages || {};
  DC.pages.challenges = renderChallenges;
})(window);
