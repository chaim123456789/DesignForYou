// M10 theme. The look of the app follows the saved profile style: "Warm timeless" gives the warm theme, "Dark luxury" gives the dark theme,
// anything else (no profile, "Not sure yet") gives the warm theme. Pure: no page, no storage, no network.
export const THEMES = ['warm', 'dark'];
export const DEFAULT_THEME = 'warm';
const BY_STYLE = { 'warm-timeless': 'warm', 'dark-luxury': 'dark' };

export function themeForProfile(profile) {
  const style = profile && typeof profile === 'object' ? profile.style : null;
  return typeof style === 'string' && Object.hasOwn(BY_STYLE, style) ? BY_STYLE[style] : DEFAULT_THEME;
}
