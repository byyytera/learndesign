import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contrastRatio,
  generateHarmonySwatches,
  normalizeHex,
  wcagGrade,
} from './colorMath';
import { computeModularScale, evaluateMeasureCharacters } from './typeScale';
import {
  awardChallengeCompletion,
  awardLessonCompletion,
  calculateLevel,
  DEFAULT_PROGRESS,
} from './progress';
import { evaluatePosterRubric } from './posterRubric';
import {
  getNextChallengeIndex,
  getNextLessonId,
  getPrevChallengeIndex,
  getPrevLessonId,
} from './progressionNav';
import { ACADEMY_LESSONS, ACADEMY_TRACKS } from '../data/academyData';
import { CHALLENGES, RESOURCE_CATEGORIES, RESOURCES } from '../data/exploreData';
import { DICTIONARY_TERMS } from '../data/dictionaryData';
import { getThemeCanvasPalette, resolveInitialTheme, toggleThemeMode } from './theme';
import {
  computeRouteDirection,
  getPreloaderDurationMs,
  shouldShowPreloaderOnEntry,
} from './motionTransitions';

test('normalizeHex expands 3-digit hex and enforces uppercase', () => {
  assert.equal(normalizeHex('#0af'), '#00AAFF');
  assert.equal(normalizeHex('2563eb'), '#2563EB');
  assert.equal(normalizeHex('invalid'), '#2563EB');
});

test('WCAG contrast calculation matches standard black/white and navy/gold', () => {
  assert.equal(contrastRatio('#FFFFFF', '#000000'), 21);
  assert.equal(wcagGrade(21), 'AAA');
  const navyGold = contrastRatio('#050D1E', '#FACC15');
  assert.ok(navyGold > 12, `Expected high contrast, got ${navyGold}`);
  assert.equal(wcagGrade(navyGold), 'AAA');
});

test('generateHarmonySwatches preserves 60-30-10 color allocation', () => {
  const swatches = generateHarmonySwatches('#2563EB', 'complementary');
  assert.equal(swatches.length, 5);
  const totalShare = swatches.reduce((acc, s) => acc + s.sharePercent, 0);
  assert.equal(totalShare, 100);
  assert.equal(swatches[0].role, 'dominant');
  assert.equal(swatches[0].sharePercent, 60);
});

test('computeModularScale builds strictly increasing sizes', () => {
  const scale = computeModularScale(16, 'major-third');
  assert.equal(scale.length, 5);
  assert.equal(scale[1].token, 'body');
  assert.equal(scale[1].px, 16);
  assert.equal(scale[2].px, 20);
  assert.ok(scale[4].px > scale[3].px && scale[3].px > scale[2].px);
});

test('evaluateMeasureCharacters detects narrow, optimal, and wide line lengths', () => {
  assert.equal(evaluateMeasureCharacters(35).status, 'too-narrow');
  assert.equal(evaluateMeasureCharacters(64).status, 'optimal');
  assert.equal(evaluateMeasureCharacters(92).status, 'too-wide');
});

test('progress and level system awards XP idempotently', () => {
  let state = DEFAULT_PROGRESS;
  assert.equal(state.soundEnabled, true);
  state = awardLessonCompletion(state, 'hierarchy-1', 50);
  assert.equal(state.xp, 50);
  // Repeating same lesson does not double-count XP
  state = awardLessonCompletion(state, 'hierarchy-1', 50);
  assert.equal(state.xp, 50);

  state = awardChallengeCompletion(state, 'chal-1', false, 60);
  assert.equal(state.xp, 50);

  state = awardChallengeCompletion(state, 'chal-1', true, 60);
  assert.equal(state.xp, 110);
  assert.equal(calculateLevel(state.xp).level, 2);
});

test('evaluatePosterRubric distinguishes strong studio composition from cramped flat draft', () => {
  const strong = evaluatePosterRubric({
    headlineScale: 46,
    subtitleScale: 14,
    outerPaddingPx: 32,
    alignment: 'left',
    bgHex: '#07132A',
    inkHex: '#F8FAFC',
    accentHex: '#FACC15',
    focalAnchorSize: 96,
  });
  assert.equal(strong.total, 100);
  assert.equal(strong.improvementsEn.length, 0);

  const weak = evaluatePosterRubric({
    headlineScale: 24,
    subtitleScale: 16,
    outerPaddingPx: 14,
    alignment: 'center',
    bgHex: '#1E3A8A',
    inkHex: '#60A5FA',
    accentHex: '#2563EB',
    focalAnchorSize: 40,
  });
  assert.ok(weak.total < 60, `Expected low rubric total, got ${weak.total}`);
  assert.ok(weak.improvementsEn.length >= 4);
  assert.ok(weak.improvementsAr.length >= 4);
});

test('curriculum integrity: 18 bilingual lessons across 6 tracks, 10 interactive challenges, 36 dictionary terms', () => {
  assert.equal(ACADEMY_TRACKS.length, 6);
  assert.equal(ACADEMY_LESSONS.length, 18);
  for (const track of ACADEMY_TRACKS) {
    const count = ACADEMY_LESSONS.filter((l) => l.trackId === track.id).length;
    assert.equal(count, 3, `Track ${track.id} should have 3 lessons`);
  }
  for (const lesson of ACADEMY_LESSONS) {
    assert.ok(
      Boolean(lesson.image) || Boolean(lesson.infographicType),
      `Lesson ${lesson.id} must specify either image or infographicType`
    );
    assert.ok(lesson.interactiveLabType, `Lesson ${lesson.id} must have interactiveLabType`);
    assert.ok(lesson.annotations.length >= 2, `Lesson ${lesson.id} must have annotations`);
  }

  assert.equal(CHALLENGES.length, 10);
  const modes = new Set(CHALLENGES.map((c) => c.mode));
  assert.deepEqual(modes, new Set(['diagnosis', 'repair', 'hotspot', 'order']));

  assert.equal(DICTIONARY_TERMS.length, 36);
});

test('progression navigation helpers advance cleanly and stop at list bounds', () => {
  const firstId = ACADEMY_LESSONS[0].id;
  const secondId = ACADEMY_LESSONS[1].id;
  const lastId = ACADEMY_LESSONS[ACADEMY_LESSONS.length - 1].id;

  assert.equal(getPrevLessonId(ACADEMY_LESSONS, firstId), null);
  assert.equal(getNextLessonId(ACADEMY_LESSONS, firstId), secondId);
  assert.equal(getPrevLessonId(ACADEMY_LESSONS, secondId), firstId);
  assert.equal(getNextLessonId(ACADEMY_LESSONS, lastId), null);

  assert.equal(getPrevChallengeIndex(CHALLENGES.length, 0), null);
  assert.equal(getNextChallengeIndex(CHALLENGES.length, 0), 1);
  assert.equal(getPrevChallengeIndex(CHALLENGES.length, 2), 1);
  assert.equal(getNextChallengeIndex(CHALLENGES.length, CHALLENGES.length - 1), null);
});

test('resource library is organized across 7 learning categories and excludes club links', () => {
  assert.equal(RESOURCE_CATEGORIES.length, 7);
  assert.ok(RESOURCES.length >= 24, `Expected >= 24 resources, got ${RESOURCES.length}`);

  for (const cat of RESOURCE_CATEGORIES) {
    const items = RESOURCES.filter((r) => r.group === cat.id);
    assert.ok(items.length >= 3, `Category ${cat.id} should have at least 3 curated resources`);
  }

  for (const res of RESOURCES) {
    assert.ok(!res.url.includes('instagram.com/neuronclub.dz'), 'Instagram link must not be in RESOURCES');
    assert.ok(!res.url.includes('neuron-ai-club.vercel.app'), 'Club portal link must not be in RESOURCES');
    assert.ok(res.url.startsWith('https://'), `Expected https URL for ${res.id}`);
  }
});

test('theme helpers resolve stored preference, toggle cleanly, and return distinct palettes', () => {
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(resolveInitialTheme('dark'), 'dark');
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'light');
  assert.equal(resolveInitialTheme('unknown'), 'dark');

  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');

  const darkPalette = getThemeCanvasPalette('dark');
  const lightPalette = getThemeCanvasPalette('light');
  assert.notEqual(darkPalette.radialGlow, lightPalette.radialGlow);
  assert.notEqual(darkPalette.gridStroke, lightPalette.gridStroke);
  assert.notEqual(darkPalette.handleFill, lightPalette.handleFill);
  assert.notEqual(darkPalette.handleAccent, lightPalette.handleAccent);
  assert.ok(lightPalette.goldLine.includes('VAL') && darkPalette.blueLine.includes('VAL'));
});

test('motion transition helpers compute entry preloader, autostart bypass, and directional axes', () => {
  assert.equal(shouldShowPreloaderOnEntry('', false), true);
  assert.equal(shouldShowPreloaderOnEntry('?autostart=1', false), false);
  assert.equal(shouldShowPreloaderOnEntry('?skipIntro=1', false), false);
  assert.equal(shouldShowPreloaderOnEntry('', true), false);

  assert.equal(getPreloaderDurationMs(false), 1450);
  assert.equal(getPreloaderDurationMs(true), 160);

  const forwardEn = computeRouteDirection('home', 'learn', 'en');
  const backwardEn = computeRouteDirection('explore', 'home', 'en');
  const forwardAr = computeRouteDirection('home', 'learn', 'ar');

  assert.equal(forwardEn.axis, 'forward');
  assert.equal(backwardEn.axis, 'backward');
  assert.ok(forwardEn.offsetX > 0);
  assert.ok(forwardAr.offsetX < 0);
  assert.equal(forwardAr.label, 'أكاديمية التصميم');
});

