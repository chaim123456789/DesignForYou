// M10 theme. The look of the app follows the saved profile style: "Warm timeless" gives the warm theme, "Dark luxury" gives the dark theme,
// anything else (no profile, "Not sure yet") gives the warm theme. Pure: no page, no storage, no network.
export const THEMES = ['warm', 'dark'];
export const DEFAULT_THEME = 'warm';
const BY_STYLE = { 'warm-timeless': 'warm', 'dark-luxury': 'dark' };

export function themeForProfile(profile) {
  const style = profile && typeof profile === 'object' ? profile.style : null;
  return typeof style === 'string' && Object.hasOwn(BY_STYLE, style) ? BY_STYLE[style] : DEFAULT_THEME;
}

// M11: the look of a workspace follows its project. Apartment (and the Home sample, which is the Apartment living room) is warm, Villa is dark.
// A copy of a sample keeps the theme of that sample (stored as the `theme` field of the copy). Any other project uses the profile style.
const SAMPLE_THEMES = { apartment: 'warm', 'sample-living': 'warm', villa: 'dark' };
export const sampleTheme = (id) => (typeof id === 'string' && Object.hasOwn(SAMPLE_THEMES, id) ? SAMPLE_THEMES[id] : null);

export function themeForProject(project, profile) {
  const fixed = project && typeof project === 'object' ? sampleTheme(project.id) : null;
  if (fixed) return fixed;
  if (project && typeof project === 'object' && typeof project.theme === 'string' && THEMES.includes(project.theme)) return project.theme;
  return themeForProfile(profile);
}
