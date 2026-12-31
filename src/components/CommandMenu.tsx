import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  Terminal,
  Palette,
  Compass,
  ExternalLink,
  CornerDownLeft,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GITHUB_REPOS } from '../data/githubRepos';
import { THEMES, THEME_ORDER, ThemeId } from '../data/themes';

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onRunTerminalCommand: (cmd: string) => void;
  onSelectTheme: (theme: ThemeId) => void;
}

interface MenuItem {
  id: string;
  group: 'Navigate' | 'Terminal' | 'Themes' | 'Links';
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  open,
  onClose,
  onNavigateSection,
  onRunTerminalCommand,
  onSelectTheme,
}) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: MenuItem[] = useMemo(() => {
    const navItems: MenuItem[] = [
      {
        id: 'nav:projects',
        group: 'Navigate',
        title: 'Selected Projects',
        subtitle: 'Graph Algorithms, Data Structures, School Management, Tapsyrma AI',
        keywords: 'projects java algorithms tapsyrma github',
        action: () => {
          onNavigateSection('projects');
          onClose();
        },
      },
      {
        id: 'nav:experience',
        group: 'Navigate',
        title: 'Experience',
        subtitle: 'a1qa QA Automation Intern & Abay Academy Math Teacher',
        keywords: 'experience work a1qa qa abay academy',
        action: () => {
          onNavigateSection('experience');
          onClose();
        },
      },
      {
        id: 'nav:education',
        group: 'Navigate',
        title: 'Education & Certifications',
        subtitle: 'Astana IT University · Cisco Linux Essentials · HackAlem AI',
        keywords: 'education aitu gpa cisco linux hackalem certs',
        action: () => {
          onNavigateSection('education');
          onClose();
        },
      },
      {
        id: 'nav:about',
        group: 'Navigate',
        title: 'About & Tech Stack',
        subtitle: 'Java 17, Spring Boot, SQL, JUnit 5 & currently learning',
        keywords: 'about skills stack spring docker hibernate',
        action: () => {
          onNavigateSection('about');
          onClose();
        },
      },
      {
        id: 'nav:contact',
        group: 'Navigate',
        title: 'Contact',
        subtitle: 'Open to Java Backend Internships in Astana or remote',
        keywords: 'contact hire intern linkedin github',
        action: () => {
          onNavigateSection('contact');
          onClose();
        },
      },
    ];

    const cliItems: MenuItem[] = [
      {
        id: 'cli:repos',
        group: 'Terminal',
        title: 'Run `repos`',
        subtitle: `List all ${GITHUB_REPOS.length} public GitHub repositories right in CLI`,
        keywords: 'repos github projects list go java',
        action: () => {
          onClose();
          onRunTerminalCommand('repos');
        },
      },
      {
        id: 'cli:mvn',
        group: 'Terminal',
        title: 'Run `mvn test`',
        subtitle: 'Animated JUnit 5 & a1qa test suite simulation',
        keywords: 'mvn maven junit test run',
        action: () => {
          onClose();
          onRunTerminalCommand('mvn test');
        },
      },
      {
        id: 'cli:git',
        group: 'Terminal',
        title: 'Run `git log`',
        subtitle: 'Display career & university timeline as a commit graph',
        keywords: 'git log history timeline',
        action: () => {
          onClose();
          onRunTerminalCommand('git log');
        },
      },
      {
        id: 'cli:neofetch',
        group: 'Terminal',
        title: 'Run `neofetch`',
        subtitle: 'Show ASCII Java card and developer specs',
        keywords: 'neofetch ascii specs',
        action: () => {
          onClose();
          onRunTerminalCommand('neofetch');
        },
      },
      {
        id: 'cli:hire',
        group: 'Terminal',
        title: 'Run `sudo hire-me`',
        subtitle: 'Internship quick card & easter egg',
        keywords: 'sudo hire me easter egg',
        action: () => {
          onClose();
          onRunTerminalCommand('sudo hire-me');
        },
      },
    ];

    const themeItems: MenuItem[] = THEME_ORDER.map((id) => ({
      id: `theme:${id}`,
      group: 'Themes',
      title: `Theme · ${THEMES[id].name}`,
      subtitle: THEMES[id].description,
      keywords: `theme color ${id} ${THEMES[id].name} ${THEMES[id].aliases.join(' ')}`,
      action: () => {
        onSelectTheme(id);
        onClose();
      },
    }));

    const linkItems: MenuItem[] = [
      {
        id: 'link:github',
        group: 'Links',
        title: 'Open GitHub',
        subtitle: PROFILE.links.github,
        keywords: 'github code repos',
        action: () => {
          window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link:linkedin',
        group: 'Links',
        title: 'Open LinkedIn',
        subtitle: PROFILE.links.linkedin,
        keywords: 'linkedin profile message',
        action: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navItems, ...cliItems, ...themeItems, ...linkItems];
  }, [onNavigateSection, onRunTerminalCommand, onSelectTheme, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.subtitle.toLowerCase().includes(q) ||
        it.keywords.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        filtered[selected].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selected, onClose]);

  if (!open) return null;

  const iconFor = (g: MenuItem['group']) => {
    switch (g) {
      case 'Navigate':
        return <Compass className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} />;
      case 'Terminal':
        return <Terminal className="w-4 h-4" style={{ color: 'var(--accent-green)' }} />;
      case 'Themes':
        return <Palette className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />;
      case 'Links':
        return <ExternalLink className="w-4 h-4" style={{ color: 'var(--accent-peach)' }} />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-hover)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, run a command, or switch theme..."
            className="w-full bg-transparent outline-none text-sm"
            style={{ color: 'var(--text-primary)' }}
          />
          <kbd
            className="font-mono-code text-[10px] px-1.5 py-0.5 rounded border shrink-0"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-subtle)',
            }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: 'var(--text-subtle)' }}>
              No results for &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selected;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setSelected(idx)}
                  onClick={item.action}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? 'var(--bg-pill-hover)' : 'transparent',
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {iconFor(item.group)}
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                        {item.title}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--text-subtle)' }}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="font-mono-code text-[10px] px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-pill)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {item.group}
                    </span>
                    {isSelected && <CornerDownLeft className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
