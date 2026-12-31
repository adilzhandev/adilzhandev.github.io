import React from 'react';
import { Terminal, Search, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Lang, LANG_ORDER, LANG_META, UI, t } from '../data/i18n';
import { THEMES, ThemeId } from '../data/themes';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: ThemeId;
  onToggleLightDark: () => void;
  activeSection: string | null;
  onOpenCommandMenu: () => void;
  onOpenTerminalModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLangChange,
  theme,
  onToggleLightDark,
  activeSection,
  onOpenCommandMenu,
  onOpenTerminalModal,
}) => {
  const isLight = Boolean(THEMES[theme].isLight);
  const toggleLabel = isLight
    ? lang === 'ru'
      ? 'Переключить на тёмную тему'
      : lang === 'kk'
        ? 'Қараңғы тақырыпқа ауысу'
        : 'Switch to dark theme'
    : lang === 'ru'
      ? 'Переключить на светлую тему'
      : lang === 'kk'
        ? 'Ашық тақырыпқа ауысу'
        : 'Switch to light theme';

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 84%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="font-display font-bold text-base sm:text-lg tracking-tight flex items-center gap-1 group shrink-0"
          style={{ color: 'var(--text-primary)' }}
        >
          <span>adilzhandev</span>
          <span
            className="w-1.5 h-1.5 rounded-full inline-block mt-1 transition-transform group-hover:scale-125"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />
        </a>

        {/* Clean Center Navigation with Active Section Indicator */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {[
            { id: 'projects', href: '#projects', label: t(UI.nav.projects, lang) },
            { id: 'experience', href: '#experience', label: t(UI.nav.experience, lang) },
            { id: 'about', href: '#about', label: t(UI.nav.about, lang) },
            { id: 'contact', href: '#contact', label: t(UI.nav.contact, lang) },
          ].map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-all whitespace-nowrap"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-all duration-300 origin-center"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    opacity: isActive ? 1 : 0,
                  }}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Language Switcher + Light/Dark Toggle + Search + CLI + Social */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Segmented Language Switcher (EN | RU | KZ) */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 rounded-full border font-mono-code text-[11px]"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {LANG_ORDER.map((id) => {
              const active = lang === id;
              return (
                <button
                  key={id}
                  onClick={() => onLangChange(id)}
                  aria-pressed={active}
                  title={LANG_META[id].nativeName}
                  className="px-2 py-1 rounded-full transition-all cursor-pointer leading-none font-medium"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? 'var(--bg-page)' : 'var(--text-muted)',
                  }}
                >
                  {LANG_META[id].shortLabel}
                </button>
              );
            })}
          </div>

          {/* Crisp Light / Dark Theme Toggle */}
          <button
            onClick={onToggleLightDark}
            title={toggleLabel}
            aria-label={toggleLabel}
            className="inline-flex items-center justify-center p-2 rounded-full border transition-all cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: isLight ? 'var(--accent-primary)' : 'var(--accent-amber)',
            }}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onOpenCommandMenu}
            title={t(UI.nav.searchTitle, lang)}
            className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs transition-all cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t(UI.nav.search, lang)}</span>
          </button>

          <button
            onClick={onOpenTerminalModal}
            title={t(UI.nav.cliTitle, lang)}
            className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full border font-mono-code text-xs font-medium transition-all cursor-pointer hover:brightness-110"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--accent-primary) 12%, transparent)',
              borderColor: 'var(--border-accent)',
              color: 'var(--accent-primary)',
            }}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CLI</span>
          </button>

          <div
            className="hidden md:block h-4 w-px mx-0.5"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden sm:inline-flex p-2 rounded-full transition-colors hover:opacity-100 opacity-75"
            style={{ color: 'var(--text-primary)' }}
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:inline-flex p-2 rounded-full transition-colors hover:opacity-100 opacity-75"
            style={{ color: 'var(--text-primary)' }}
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
