import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  Terminal,
  Palette,
  Compass,
  ExternalLink,
  CornerDownLeft,
  Globe,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GITHUB_REPOS } from '../data/githubRepos';
import { THEMES, THEME_ORDER, ThemeId } from '../data/themes';
import { Lang, LANG_ORDER, LANG_META, UI, t } from '../data/i18n';

interface CommandMenuProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  open: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onRunTerminalCommand: (cmd: string) => void;
  onSelectTheme: (theme: ThemeId) => void;
}

type GroupKey = 'Navigate' | 'Terminal' | 'Language' | 'Themes' | 'Links';

interface MenuItem {
  id: string;
  group: GroupKey;
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({
  lang,
  onLangChange,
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
        title: t(UI.projects.heading, lang),
        subtitle: `4 flagship + ${GITHUB_REPOS.length} GitHub repos`,
        keywords: 'projects проекты жобалар java algorithms tapsyrma github',
        action: () => {
          onNavigateSection('projects');
          onClose();
        },
      },
      {
        id: 'nav:experience',
        group: 'Navigate',
        title: t(UI.experience.heading, lang),
        subtitle: 'a1qa · Abay Academy',
        keywords: 'experience опыт тәжірибе work a1qa qa abay academy',
        action: () => {
          onNavigateSection('experience');
          onClose();
        },
      },
      {
        id: 'nav:education',
        group: 'Navigate',
        title: `${t(UI.education.label, lang)} & ${t(UI.education.certsLabel, lang)}`,
        subtitle: 'Astana IT University · Cisco Linux Essentials · HackAlem AI',
        keywords: 'education образование білім aitu gpa cisco linux hackalem certs',
        action: () => {
          onNavigateSection('education');
          onClose();
        },
      },
      {
        id: 'nav:about',
        group: 'Navigate',
        title: t(UI.about.heading, lang),
        subtitle: 'Java 17, Spring Boot, Go, SQL, JUnit 5',
        keywords: 'about skills stack обо мне стек мен туралы spring docker hibernate',
        action: () => {
          onNavigateSection('about');
          onClose();
        },
      },
      {
        id: 'nav:contact',
        group: 'Navigate',
        title: t(UI.nav.contact, lang),
        subtitle: t(PROFILE.workPreference, lang),
        keywords: 'contact контакты байланыс hire intern linkedin github',
        action: () => {
          onNavigateSection('contact');
          onClose();
        },
      },
    ];

    const cliItems: MenuItem[] = [
      {
        id: 'cli:help',
        group: 'Terminal',
        title: 'help',
        subtitle: t(UI.terminal.helpHint, lang),
        keywords: 'help команды помощь көмек all commands',
        action: () => {
          onClose();
          onRunTerminalCommand('help');
        },
      },
      {
        id: 'cli:summary',
        group: 'Terminal',
        title: 'summary',
        subtitle: t(UI.terminal.helpProfile[0].desc, lang),
        keywords: 'summary cv resume резюме түйіндеме about',
        action: () => {
          onClose();
          onRunTerminalCommand('summary');
        },
      },
      {
        id: 'cli:api',
        group: 'Terminal',
        title: 'api (curl api/me)',
        subtitle: t(UI.terminal.helpBackend[0].desc, lang),
        keywords: 'api curl json rest backend profile',
        action: () => {
          onClose();
          onRunTerminalCommand('api');
        },
      },
      {
        id: 'cli:spring',
        group: 'Terminal',
        title: 'spring',
        subtitle: t(UI.terminal.helpBackend[1].desc, lang),
        keywords: 'spring boot java tomcat run',
        action: () => {
          onClose();
          onRunTerminalCommand('spring');
        },
      },
      {
        id: 'cli:docker',
        group: 'Terminal',
        title: 'docker ps',
        subtitle: t(UI.terminal.helpBackend[2].desc, lang),
        keywords: 'docker ps containers status learning',
        action: () => {
          onClose();
          onRunTerminalCommand('docker ps');
        },
      },
      {
        id: 'cli:facts',
        group: 'Terminal',
        title: 'facts',
        subtitle: t(UI.terminal.helpProfile[9].desc, lang),
        keywords: 'facts hobbies chess basketball math facts факты',
        action: () => {
          onClose();
          onRunTerminalCommand('facts');
        },
      },
      {
        id: 'cli:repos',
        group: 'Terminal',
        title: 'repos',
        subtitle: t(UI.terminal.helpCommands[1].desc, lang),
        keywords: 'repos github projects list go java',
        action: () => {
          onClose();
          onRunTerminalCommand('repos');
        },
      },
      {
        id: 'cli:mvn',
        group: 'Terminal',
        title: 'mvn test',
        subtitle: t(UI.terminal.helpCommands[0].desc, lang),
        keywords: 'mvn maven junit test run',
        action: () => {
          onClose();
          onRunTerminalCommand('mvn test');
        },
      },
      {
        id: 'cli:git',
        group: 'Terminal',
        title: 'git log',
        subtitle: t(UI.terminal.helpCommands[2].desc, lang),
        keywords: 'git log history timeline',
        action: () => {
          onClose();
          onRunTerminalCommand('git log');
        },
      },
    ];

    const langItems: MenuItem[] = LANG_ORDER.map((id) => ({
      id: `lang:${id}`,
      group: 'Language',
      title: `${LANG_META[id].nativeName} (${LANG_META[id].shortLabel})`,
      subtitle: `lang ${LANG_META[id].shortLabel.toLowerCase()}`,
      keywords: `language язык тіл ${LANG_META[id].aliases.join(' ')}`,
      action: () => {
        onLangChange(id);
        onClose();
      },
    }));

    const themeItems: MenuItem[] = THEME_ORDER.map((id) => ({
      id: `theme:${id}`,
      group: 'Themes',
      title: THEMES[id].name,
      subtitle: THEMES[id].description,
      keywords: `theme color тема тақырып ${id} ${THEMES[id].name} ${THEMES[id].aliases.join(' ')}`,
      action: () => {
        onSelectTheme(id);
        onClose();
      },
    }));

    const linkItems: MenuItem[] = [
      {
        id: 'link:email',
        group: 'Links',
        title: `Email · ${PROFILE.links.email}`,
        subtitle: 'mailto:251581@astanait.edu.kz',
        keywords: 'email mail почта пошта astanait contact',
        action: () => {
          window.location.href = `mailto:${PROFILE.links.email}`;
          onClose();
        },
      },
      {
        id: 'link:phone',
        group: 'Links',
        title: `Phone · ${PROFILE.links.phone}`,
        subtitle: 'Call / WhatsApp / Telegram',
        keywords: 'phone call телефон нөмір contact +77772706329',
        action: () => {
          window.location.href = PROFILE.links.phoneHref;
          onClose();
        },
      },
      {
        id: 'link:github',
        group: 'Links',
        title: 'GitHub',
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
        title: 'LinkedIn',
        subtitle: PROFILE.links.linkedin,
        keywords: 'linkedin profile message',
        action: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navItems, ...cliItems, ...langItems, ...themeItems, ...linkItems];
  }, [lang, onLangChange, onNavigateSection, onRunTerminalCommand, onSelectTheme, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.subtitle.toLowerCase().includes(q) ||
        it.keywords.toLowerCase().includes(q) ||
        t(UI.commandMenu.groups[it.group], lang).toLowerCase().includes(q)
    );
  }, [items, query, lang]);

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

  const iconFor = (g: GroupKey) => {
    switch (g) {
      case 'Navigate':
        return <Compass className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} />;
      case 'Terminal':
        return <Terminal className="w-4 h-4" style={{ color: 'var(--accent-green)' }} />;
      case 'Language':
        return <Globe className="w-4 h-4" style={{ color: 'var(--accent-amber)' }} />;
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
            placeholder={t(UI.commandMenu.placeholder, lang)}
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
              {t(UI.commandMenu.noResults, lang)} &quot;{query}&quot;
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
                      {t(UI.commandMenu.groups[item.group], lang)}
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
