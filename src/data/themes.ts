export type ThemeId = 'obsidian' | 'light' | 'catppuccin' | 'tokyonight' | 'gruvbox' | 'matrix';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  description: string;
  isLight?: boolean;
  aliases: string[];
  swatches: [string, string, string];
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Minimal',
    description: 'Clean dark minimal theme with violet & sky accents',
    aliases: ['default', 'dark', 'minimal', 'linear'],
    swatches: ['#09090b', '#a78bfa', '#38bdf8'],
  },
  light: {
    id: 'light',
    name: 'Light Minimal',
    description: 'Crisp airy white theme with deep ink & jewel accents',
    isLight: true,
    aliases: ['white', 'day', 'paper', 'bright', 'белая', 'светлая', 'ақ'],
    swatches: ['#fafafa', '#f4f4f5', '#7c3aed'],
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

export const THEME_ORDER: ThemeId[] = [
  'obsidian',
  'light',
  'catppuccin',
  'tokyonight',
  'gruvbox',
  'matrix',
];

export function resolveThemeId(input: string): ThemeId | null {
  const normalized = input.trim().toLowerCase();
  for (const id of THEME_ORDER) {
    if (id === normalized || THEMES[id].aliases.includes(normalized)) {
      return id;
    }
  }
  return null;
}
