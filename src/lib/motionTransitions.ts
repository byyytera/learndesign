import { MainRoute } from '../components/Header';
import { Lang } from '../data/i18n';

export const ROUTE_ORDER: MainRoute[] = [
  'home',
  'learn',
  'create',
  'labs',
  'challenges',
  'explore',
  'progress',
  'admin',
];

export interface RouteTransitionDirection {
  axis: 'forward' | 'backward';
  offsetY: number;
  offsetX: number;
  label: string;
}

export function shouldShowPreloaderOnEntry(
  searchString: string,
  prefersReducedMotion = false
): boolean {
  if (prefersReducedMotion) return false;
  try {
    const params = new URLSearchParams(searchString);
    if (params.get('autostart') === '1' || params.get('skipIntro') === '1') {
      return false;
    }
  } catch {
    return true;
  }
  return true;
}

export function getPreloaderDurationMs(prefersReducedMotion = false): number {
  return prefersReducedMotion ? 160 : 1450;
}

export function computeRouteDirection(
  fromRoute: MainRoute,
  toRoute: MainRoute,
  lang: Lang
): RouteTransitionDirection {
  const fromIdx = ROUTE_ORDER.indexOf(fromRoute);
  const toIdx = ROUTE_ORDER.indexOf(toRoute);
  const forward = toIdx >= fromIdx;
  const dirMultiplier = lang === 'ar' ? -1 : 1;
  const horizontalSign = (forward ? 1 : -1) * dirMultiplier;

  const titles: Record<MainRoute, { en: string; ar: string }> = {
    home: { en: 'Studio Overview', ar: 'واجهة الاستوديو' },
    learn: { en: 'Design Academy', ar: 'أكاديمية التصميم' },
    create: { en: 'Poster Studio', ar: 'استوديو الملصقات' },
    labs: { en: 'Interactive Labs', ar: 'المختبرات التفاعلية' },
    challenges: { en: 'Design Challenges', ar: 'تحديات التصميم' },
    explore: { en: 'Explore & Resources', ar: 'الاستكشاف والمصادر' },
    progress: { en: 'Learner Progress', ar: 'سجل التقدّم' },
    admin: { en: 'Studio Preferences', ar: 'تفضيلات الاستوديو' },
  };

  return {
    axis: forward ? 'forward' : 'backward',
    offsetY: forward ? 12 : -10,
    offsetX: horizontalSign * 16,
    label: titles[toRoute]?.[lang] ?? 'LEARN DESIGN',
  };
}
