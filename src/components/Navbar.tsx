import React from 'react';
import { Terminal, Search, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onOpenCommandMenu: () => void;
  onOpenTerminalModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandMenu,
  onOpenTerminalModal,
}) => {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 80%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="font-display font-bold text-lg tracking-tight flex items-center gap-1 group"
          style={{ color: 'var(--text-primary)' }}
        >
          <span>adilzhan</span>
          <span
            className="w-1.5 h-1.5 rounded-full inline-block mt-1 transition-transform group-hover:scale-125"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />
        </a>

        {/* Clean Center Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {[
            { href: '#projects', label: 'Projects' },
            { href: '#experience', label: 'Experience' },
            { href: '#about', label: 'About' },
            { href: '#contact', label: 'Contact' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:opacity-100 opacity-75"
              style={{ color: 'var(--text-primary)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Command Palette + Terminal Drawer + Social */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandMenu}
            title="Command Menu (Ctrl+K)"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-all cursor-pointer hover:border-white/20"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd
              className="font-mono-code text-[10px] px-1.5 py-0.5 rounded-md"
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
            title="Open Interactive Terminal (Ctrl+`)"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono-code text-xs font-medium transition-all cursor-pointer hover:brightness-115"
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
            className="hidden sm:block h-4 w-px mx-1"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full transition-colors hover:bg-white/5"
            style={{ color: 'var(--text-muted)' }}
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full transition-colors hover:bg-white/5"
            style={{ color: 'var(--text-muted)' }}
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
