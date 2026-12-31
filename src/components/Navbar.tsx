import React from 'react';
import { Terminal, Search, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Lang, LANG_ORDER, LANG_META, UI, t } from '../data/i18n';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onOpenCommandMenu: () => void;
  onOpenTerminalModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLangChange,
  onOpenCommandMenu,
  onOpenTerminalModal,
}) => {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 82%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="font-display font-bold text-lg tracking-tight flex items-center gap-1 group shrink-0"
          style={{ color: 'var(--text-primary)' }}
        >
          <span>adilzhan</span>
          <span
            className="w-1.5 h-1.5 rounded-full inline-block mt-1 transition-transform group-hover:scale-125"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />
        </a>

        {/* Clean Center Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {[
            { href: '#projects', label: t(UI.nav.projects, lang) },
            { href: '#experience', label: t(UI.nav.experience, lang) },
            { href: '#about', label: t(UI.nav.about, lang) },
            { href: '#contact', label: t(UI.nav.contact, lang) },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:opacity-100 opacity-75 whitespace-nowrap"
              style={{ color: 'var(--text-primary)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Language Switcher + Search + CLI + Social */}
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

          <button
            onClick={onOpenCommandMenu}
            title={t(UI.nav.searchTitle, lang)}
            className="inline-flex items-center gap-2 p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs transition-all cursor-pointer hover:border-white/20"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t(UI.nav.search, lang)}</span>
            <kbd
              className="hidden sm:inline font-mono-code text-[10px] px-1.5 py-0.5 rounded-md"
              style={{
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: 'var(--text-secondary)',
              }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onOpenTerminalModal}
            title={t(UI.nav.cliTitle, lang)}
            className="inline-flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full border font-mono-code text-xs font-medium transition-all cursor-pointer hover:brightness-115"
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
            className="hidden sm:inline-flex p-2 rounded-full transition-colors hover:bg-white/5"
            style={{ color: 'var(--text-muted)' }}
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:inline-flex p-2 rounded-full transition-colors hover:bg-white/5"
            style={{ color: 'var(--text-muted)' }}
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
