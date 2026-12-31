export type ThemeId = 'obsidian' | 'catppuccin' | 'tokyonight' | 'gruvbox' | 'matrix';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  description: string;
  aliases: string[];
  swatches: [string, string, string];
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Minimal',
    description: 'Clean startup dark theme with crisp violet & sky accents',
    aliases: ['default', 'dark', 'minimal', 'linear'],
    swatches: ['#09090b', '#a78bfa', '#38bdf8'],
  },
  catppuccin: {
    id: 'catppuccin',
    name: 'Catppuccin Mocha',
    description: 'Soft pastel dark palette',
    aliases: ['mocha', 'cat'],
    swatches: ['#181825', '#cba6f7', '#a6e3a1'],
  },
  tokyonight: {
    id: 'tokyonight',
    name: 'Tokyo Night',
    description: 'Deep twilight indigo with electric blue accents',
    aliases: ['tokyo', 'night'],
    swatches: ['#13141f', '#7aa2f7', '#9ece6a'],
  },
  gruvbox: {
    id: 'gruvbox',
    name: 'Gruvbox Dark',
    description: 'Warm retro dark theme with amber & orange tones',
    aliases: ['gruv', 'warm', 'retro'],
    swatches: ['#1b1c1c', '#fe8019', '#fabd2f'],
  },
  matrix: {
    id: 'matrix',
    name: 'Matrix Green',
    description: 'Classic phosphor green hacker terminal',
    aliases: ['hacker', 'green', 'crt'],
    swatches: ['#050a06', '#00ff66', '#00e5a0'],
  },
};

export const THEME_ORDER: ThemeId[] = ['obsidian', 'catppuccin', 'tokyonight', 'gruvbox', 'matrix'];

export function resolveThemeId(input: string): ThemeId | null {
  const normalized = input.trim().toLowerCase();
  for (const id of THEME_ORDER) {
    if (id === normalized || THEMES[id].aliases.includes(normalized)) {
      return id;
    }
  }
  return null;
}
