export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'learn_design_theme_v1';

export function resolveInitialTheme(
  savedValue: string | null | undefined,
  systemPrefersLight = false
): ThemeMode {
  if (savedValue === 'light') return 'light';
  if (savedValue === 'dark') return 'dark';
  return systemPrefersLight ? 'light' : 'dark';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export interface ThemeCanvasPalette {
  radialGlow: string;
  gridStroke: string;
  goldLine: string;
  blueLine: string;
  goldParticle: string;
  blueParticle: string;
  handleFill: string;
  handleAccent: string;
  orbitGold: string;
  orbitBlue: string;
}

export function getThemeCanvasPalette(theme: ThemeMode): ThemeCanvasPalette {
  if (theme === 'light') {
    return {
      radialGlow:
        'radial-gradient(ellipse 68% 60% at 72% 40%, rgba(37, 99, 235, 0.10) 0%, rgba(226, 234, 248, 0.55) 48%, rgba(246, 247, 251, 0.98) 100%)',
      gridStroke: 'rgba(15, 23, 42, 0.055)',
      goldLine: 'rgba(180, 83, 9, VAL)',
      blueLine: 'rgba(37, 99, 235, VAL)',
      goldParticle: 'rgba(217, 119, 6, VAL)',
      blueParticle: 'rgba(37, 99, 235, VAL)',
      handleFill: '#F6F7FB',
      handleAccent: '#2563EB',
      orbitGold: 'rgba(217, 119, 6, 0.24)',
      orbitBlue: 'rgba(37, 99, 235, 0.20)',
    };
  }

  return {
    radialGlow:
      'radial-gradient(ellipse 68% 60% at 72% 40%, rgba(37, 99, 235, 0.24) 0%, rgba(9, 21, 46, 0.52) 48%, rgba(3, 7, 23, 0.98) 100%)',
    gridStroke: 'rgba(148, 163, 184, 0.06)',
    goldLine: 'rgba(250, 204, 21, VAL)',
    blueLine: 'rgba(56, 189, 248, VAL)',
    goldParticle: 'rgba(250, 204, 21, VAL)',
    blueParticle: 'rgba(186, 230, 253, VAL)',
    handleFill: '#030717',
    handleAccent: '#38BDF8',
    orbitGold: 'rgba(250, 204, 21, 0.22)',
    orbitBlue: 'rgba(56, 189, 248, 0.16)',
  };
}
