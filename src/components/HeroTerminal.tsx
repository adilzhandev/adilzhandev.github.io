import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Maximize2, Minimize2, RotateCcw, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GITHUB_REPOS } from '../data/githubRepos';
import { THEMES, THEME_ORDER, ThemeId, resolveThemeId } from '../data/themes';
import { Lang, LANG_META, UI, t, resolveLang } from '../data/i18n';
import {
  VfsDir,
  VIRTUAL_FILES,
  normalizeVfsPath,
  resolveFileId,
  listDirEntries,
  getPlaintextFileContent,
  generateAsciiTree,
} from '../data/vfs';

export interface HeroTerminalHandle {
  runCommand: (cmd: string) => void;
  focusInput: () => void;
}

interface HeroTerminalProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  onNavigateSection: (sectionId: string) => void;
  onTriggerGlitch: () => void;
  isModal?: boolean;
  onToggleModal?: () => void;
}

interface HistoryEntry {
  id: number;
  cwd: VfsDir;
  command?: string;
  isWelcome?: boolean;
  output: React.ReactNode;
}

const ALL_COMMANDS = [
  'help',
  'mvn',
  'java',
  'git',
  'neofetch',
  'man',
  'ls',
  'll',
  'cd',
  'pwd',
  'cat',
  'tree',
  'grep',
  'repos',
  'gh',
  'lang',
  'projects',
  'experience',
  'education',
  'skills',
  'certs',
  'contact',
  'about',
  'theme',
  'whoami',
  'uname',
  'echo',
  'clear',
  'sudo',
  'hire-me',
  'sl',
  'vim',
];

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function suggestCommand(unknown: string): string | null {
  let best: string | null = null;
  let minDist = 3;
  for (const cmd of ALL_COMMANDS) {
    const d = levenshtein(unknown.toLowerCase(), cmd);
    if (d < minDist) {
      minDist = d;
      best = cmd;
    }
  }
  return best;
}

const STEAM_TRAIN = `
      ====        ________                ___________
  _D _|  |_______/        \\__I_I_____===__|_________|
   |(_)---  |   H\\________/ |   |        =|___ ___|
   /     |  |   H  |  |     |   |         ||_| |_||
  |      |  |   H  |__--------------------| [___] |
  | ________|___H__/__|_____/[][]~\\_______|       |
  |/ |   |-----------I_____I [][] []  D   |=======|__
__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__
 |/-=|___|=    ||    ||    ||    |_____/~\\___/
  \\_/      \\O=====O=====O=====O_/      \\_/
`;

function createWelcomeEntry(lang: Lang): HistoryEntry {
  return {
    id: 1,
    cwd: '',
    isWelcome: true,
    command: 'whoami --status',
    output: (
      <div className="space-y-1.5 text-xs leading-relaxed">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            {t(UI.hero.fullName, lang)}
          </span>
          <span style={{ color: 'var(--text-subtle)' }}>·</span>
          <span style={{ color: 'var(--accent-primary)' }}>{t(PROFILE.role, lang)}</span>
        </div>
        <div style={{ color: 'var(--text-muted)' }}>
          Java 17 · Spring Boot · SQL · JUnit 5 · Linux · {PROFILE.universityShort} ({t(PROFILE.yearLabel, lang)})
        </div>
        <div style={{ color: 'var(--text-subtle)' }}>
          {t(UI.terminal.readyHintBefore, lang)}{' '}
          <span style={{ color: 'var(--accent-green)' }}>help</span>.
        </div>
      </div>
    ),
  };
}

export const HeroTerminal = forwardRef<HeroTerminalHandle, HeroTerminalProps>(
  (
    {
      lang,
      onLangChange,
      theme,
      onThemeChange,
      onNavigateSection,
      onTriggerGlitch,
      isModal = false,
      onToggleModal,
    },
    ref
  ) => {
    const [cwd, setCwd] = useState<VfsDir>('');
    const [input, setInput] = useState('');
    const [cmdHistory, setCmdHistory] = useState<string[]>([]);
    const [historyPtr, setHistoryPtr] = useState(-1);
    const [runningAsync, setRunningAsync] = useState(false);
    const [vimTrapOpen, setVimTrapOpen] = useState(false);
    const [vimCmd, setVimCmd] = useState('');
    const [entries, setEntries] = useState<HistoryEntry[]>(() => [createWelcomeEntry(lang)]);

    const nextIdRef = useRef(2);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const vimInputRef = useRef<HTMLInputElement>(null);

    const promptPath = cwd ? `~/${cwd}` : '~';

    // Keep the welcome block dynamically translated when user toggles EN/RU/KZ
    useEffect(() => {
      setEntries((prev) =>
        prev.map((entry) => (entry.isWelcome ? createWelcomeEntry(lang) : entry))
      );
    }, [lang]);

    useEffect(() => {
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      });
    }, [entries, vimTrapOpen]);

    useEffect(() => {
      if (vimTrapOpen) {
        setTimeout(() => vimInputRef.current?.focus(), 20);
      }
    }, [vimTrapOpen]);

    const pushEntry = (
      command: string | undefined,
      output: React.ReactNode,
      entryCwd: VfsDir = cwd
    ) => {
      const id = nextIdRef.current++;
      setEntries((prev) => [...prev, { id, cwd: entryCwd, command, output }]);
      return id;
    };

    const updateEntryOutput = (id: number, output: React.ReactNode) => {
      setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, output } : e)));
    };

    const runMavenAnimation = (rawCmd: string, currentCwd: VfsDir) => {
      setRunningAsync(true);
      const lines: { text: string; color?: string; bold?: boolean }[] = [
        { text: '[INFO] --- surefire:3.2.5:test @ adilzhandev ---', color: 'var(--accent-secondary)' },
        { text: '✓ GraphAlgorithmsSuiteTest     104/104 passed  (0.84s · 100k-node DAG)', color: 'var(--accent-green)' },
        { text: '✓ CustomCollectionsTest         30/30  passed  (0.31s · JOL memory)', color: 'var(--accent-green)' },
        { text: '✓ EditDistanceKmpTest           14/14  passed  (0.11s · DP & KMP)', color: 'var(--accent-green)' },
        { text: '✓ SchoolManagementPatterns      13/13  suites  (0.19s · 6 GoF patterns)', color: 'var(--accent-green)' },
        { text: '✓ A1qaAutomationAudit           95% bugs found (100% Critical & Major)', color: 'var(--accent-primary)' },
        { text: 'BUILD SUCCESS — 161+ tests green · Java 17 · Open to internships', color: 'var(--accent-green)', bold: true },
      ];

      const renderSlice = (count: number) => (
        <div className="space-y-1 text-xs">
          {lines.slice(0, count).map((l, idx) => (
            <div
              key={idx}
              className={l.bold ? 'font-semibold pt-1' : ''}
              style={{ color: l.color ?? 'var(--text-secondary)' }}
            >
              {l.text}
            </div>
          ))}
        </div>
      );

      const id = pushEntry(rawCmd, renderSlice(1), currentCwd);
      let step = 1;
      const timer = setInterval(() => {
        step++;
        updateEntryOutput(id, renderSlice(step));
        if (step >= lines.length) {
          clearInterval(timer);
          setRunningAsync(false);
        }
      }, 140);
    };

    const executeCommand = (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) return;

      setCmdHistory((prev) => [trimmed, ...prev.slice(0, 40)]);
      setHistoryPtr(-1);
      setInput('');

      const parts = trimmed.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);
      const rest = args.join(' ');

      if (cmd === 'clear' || cmd === 'cls') {
        setEntries([]);
        return;
      }

      if (cmd === 'help' || cmd === '?') {
        pushEntry(
          trimmed,
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs py-0.5">
            {UI.terminal.helpCommands.map((item) => (
              <div key={item.cmd} className="flex items-baseline gap-2">
                <span className="font-medium shrink-0" style={{ color: 'var(--accent-primary)' }}>
                  {item.cmd}
                </span>
                <span style={{ color: 'var(--text-subtle)' }}>— {t(item.desc, lang)}</span>
              </div>
            ))}
          </div>
        );
        return;
      }

      if (cmd === 'lang' || cmd === 'language') {
        if (!rest) {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-amber)' }}>
              {t(UI.terminal.langUsage, lang)}
            </div>
          );
          return;
        }
        const resolved = resolveLang(rest);
        if (!resolved) {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-rose)' }}>
              {t(UI.terminal.langUsage, lang)}
            </div>
          );
          return;
        }
        onLangChange(resolved);
        pushEntry(
          trimmed,
          <div className="text-xs" style={{ color: 'var(--accent-green)' }}>
            {t(UI.terminal.langSwitched, resolved)}{' '}
            <span className="font-semibold">{LANG_META[resolved].nativeName}</span>.
          </div>
        );
        return;
      }

      if (cmd === 'mvn') {
        if (!args[0] || args[0].toLowerCase() === 'test') {
          runMavenAnimation(trimmed, cwd);
        } else {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              mvn <span style={{ color: 'var(--accent-green)' }}>test</span>
            </div>
          );
        }
        return;
      }

      if (cmd === 'java') {
        pushEntry(
          trimmed,
          <div className="space-y-1 text-xs">
            <div style={{ color: 'var(--text-subtle)' }}>openjdk 17.0.12 LTS · Adilzhan.main()</div>
            <div style={{ color: 'var(--accent-green)' }}>
              → {t(UI.hero.fullName, lang)} — {t(PROFILE.role, lang)} @ {PROFILE.universityShort}
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              → {t(UI.about.currentlyLearning, lang)}: {PROFILE.currentlyLearning.join(', ')}
            </div>
            <div style={{ color: 'var(--accent-secondary)' }}>{PROFILE.links.github}</div>
          </div>
        );
        return;
      }

      if (cmd === 'neofetch' || cmd === 'fastfetch') {
        pushEntry(
          trimmed,
          <div className="flex gap-4 items-start text-xs py-1">
            <pre className="leading-snug shrink-0 hidden sm:block" style={{ color: 'var(--accent-peach)' }}>
              {[
                '   ( (     ',
                '    ) )    ',
                ' ........  ',
                ' |      |] ',
                ' \\      /  ',
                "  `----'   ",
              ].join('\n')}
            </pre>
            <div className="space-y-0.5 min-w-0">
              <div className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                adilzhan@aitu
              </div>
              <div>
                <span style={{ color: 'var(--text-subtle)' }}>Name: </span>
                <span>{t(UI.hero.fullName, lang)}</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-subtle)' }}>Role: </span>
                <span>{t(PROFILE.role, lang)}</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-subtle)' }}>Uni: </span>
                <span>{PROFILE.university} ({PROFILE.gpa} GPA)</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-subtle)' }}>Stack: </span>
                <span>Java 17 · Spring Boot · Go · SQL · JUnit 5 · Linux</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-subtle)' }}>Now: </span>
                <span style={{ color: 'var(--accent-green)' }}>{PROFILE.currentlyLearning.join(' · ')}</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-subtle)' }}>Lang: </span>
                <span>{LANG_META[lang].nativeName} · {THEMES[theme].name}</span>
              </div>
            </div>
          </div>
        );
        return;
      }

      if (cmd === 'git') {
        const sub = args[0]?.toLowerCase();
        if (!sub || sub === 'log') {
          pushEntry(
            trimmed,
            <div className="space-y-1.5 text-xs py-0.5">
              {PROFILE.gitTimeline.map((c) => (
                <div key={c.hash} className="flex gap-2">
                  <span style={{ color: 'var(--accent-primary)' }}>*</span>
                  <div className="min-w-0">
                    <span className="font-medium mr-2" style={{ color: 'var(--accent-amber)' }}>
                      {c.hash}
                    </span>
                    <span className="mr-2" style={{ color: 'var(--text-subtle)' }}>
                      [{t(c.date, lang)}]
                    </span>
                    <span style={{ color: 'var(--text-primary)' }}>{t(c.message, lang)}</span>
                  </div>
                </div>
              ))}
            </div>
          );
          return;
        }
        if (sub === 'status') {
          pushEntry(
            trimmed,
            <div className="space-y-0.5 text-xs">
              <div>
                On branch <span style={{ color: 'var(--accent-secondary)' }}>main</span>
              </div>
              <div style={{ color: 'var(--accent-green)' }}>
                openToWork = true ({t(PROFILE.workPreference, lang)})
              </div>
              <div style={{ color: 'var(--text-muted)' }}>
                {t(UI.about.currentlyLearning, lang)}: {PROFILE.currentlyLearning.join(', ')}
              </div>
            </div>
          );
          return;
        }
        pushEntry(
          trimmed,
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            git <span style={{ color: 'var(--accent-primary)' }}>log</span> |{' '}
            <span style={{ color: 'var(--accent-primary)' }}>status</span>
          </div>
        );
        return;
      }

      if (cmd === 'pwd') {
        pushEntry(trimmed, <div className="text-xs">/home/adilzhan/portfolio{cwd ? `/${cwd}` : ''}</div>);
        return;
      }

      if (cmd === 'ls' || cmd === 'll') {
        const targetArg = args.find((a) => !a.startsWith('-'));
        let targetDir: VfsDir = cwd;
        if (targetArg) {
          const norm = normalizeVfsPath(cwd, targetArg);
          if (norm === '' || norm === 'src' || norm === 'projects') {
            targetDir = norm;
          } else {
            pushEntry(
              trimmed,
              <div className="text-xs" style={{ color: 'var(--accent-rose)' }}>
                ls: cannot access &apos;{targetArg}&apos;: No such directory
              </div>
            );
            return;
          }
        }
        const entriesList = listDirEntries(targetDir);
        pushEntry(
          trimmed,
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {entriesList.map((e) => (
              <button
                key={e.name}
                onClick={(ev) => {
                  ev.stopPropagation();
                  executeCommand(e.fileId ? `cat ${e.name}` : `cd ${e.name}`);
                }}
                className="hover:underline cursor-pointer"
                style={{ color: e.type === 'dir' ? 'var(--accent-secondary)' : 'var(--text-primary)' }}
              >
                {e.name}
              </button>
            ))}
          </div>
        );
        return;
      }

      if (cmd === 'cd') {
        if (!rest || rest === '~' || rest === '/') {
          setCwd('');
          pushEntry(trimmed, null);
          return;
        }
        const norm = normalizeVfsPath(cwd, rest);
        if (norm === '' || norm === 'src' || norm === 'projects') {
          setCwd(norm);
          pushEntry(trimmed, null);
        } else {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-rose)' }}>
              cd: no such directory: {rest} (src, projects, ..)
            </div>
          );
        }
        return;
      }

      if (cmd === 'tree') {
        pushEntry(
          trimmed,
          <pre className="text-xs leading-snug" style={{ color: 'var(--accent-secondary)' }}>
            {generateAsciiTree()}
          </pre>
        );
        return;
      }

      if (cmd === 'cat') {
        if (!rest) {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-amber)' }}>
              cat &lt;file&gt; (README.md, src/Adilzhan.java, src/Skills.json)
            </div>
          );
          return;
        }
        const fileId = resolveFileId(cwd, rest);
        if (!fileId) {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-rose)' }}>
              cat: {rest}: No such file (tree)
            </div>
          );
          return;
        }
        pushEntry(
          trimmed,
          <pre className="text-xs whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {getPlaintextFileContent(fileId, lang)}
          </pre>
        );
        return;
      }

      if (cmd === 'grep') {
        if (!rest) {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-amber)' }}>
              grep &lt;keyword&gt; (JUnit, Spring, a1qa)
            </div>
          );
          return;
        }
        const needle = rest.toLowerCase();
        const matches: { file: string; line: string }[] = [];
        for (const f of VIRTUAL_FILES) {
          for (const line of getPlaintextFileContent(f.id, lang).split('\n')) {
            if (line.toLowerCase().includes(needle)) {
              matches.push({ file: f.id, line: line.trim() });
              if (matches.length >= 8) break;
            }
          }
          if (matches.length >= 8) break;
        }
        pushEntry(
          trimmed,
          matches.length === 0 ? (
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              0 matches: &quot;{rest}&quot;
            </div>
          ) : (
            <div className="space-y-1 text-xs">
              {matches.map((m, i) => (
                <div key={i} className="truncate">
                  <span className="mr-2 font-medium" style={{ color: 'var(--accent-primary)' }}>
                    {m.file}:
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>{m.line}</span>
                </div>
              ))}
            </div>
          )
        );
        return;
      }

      if (cmd === 'man') {
        pushEntry(
          trimmed,
          <div className="space-y-1 text-xs leading-relaxed">
            <div className="font-semibold" style={{ color: 'var(--accent-amber)' }}>
              ADILZHAN(1) — {t(PROFILE.role, lang)}
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>{t(PROFILE.aboutParagraphs[0], lang)}</div>
          </div>
        );
        return;
      }

      if (cmd === 'repos' || (cmd === 'gh' && (!args[0] || args[0].toLowerCase() === 'repos'))) {
        const filterTerm = (cmd === 'gh' ? args.slice(1).join(' ') : rest).trim().toLowerCase();
        const matched = GITHUB_REPOS.filter((r) => {
          if (!filterTerm) return true;
          return (
            r.name.toLowerCase().includes(filterTerm) ||
            r.language.toLowerCase().includes(filterTerm) ||
            r.category.toLowerCase().includes(filterTerm) ||
            r.description[lang].toLowerCase().includes(filterTerm)
          );
        });
        const shown = matched.slice(0, 10);
        pushEntry(
          trimmed,
          matched.length === 0 ? (
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t(UI.projects.noMatches, lang)} &quot;{filterTerm}&quot;
            </div>
          ) : (
            <div className="space-y-1 text-xs py-0.5">
              <div style={{ color: 'var(--text-subtle)' }}>
                {t(UI.terminal.showingRepos, lang)} {shown.length} {t(UI.terminal.ofRepos, lang)}{' '}
                {matched.length} {t(UI.terminal.publicRepos, lang)}
                {filterTerm ? ` ("${filterTerm}")` : ''}:
              </div>
              {shown.map((r) => (
                <div key={r.name} className="flex flex-wrap items-baseline gap-x-2">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:underline"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {r.name}
                  </a>
                  <span style={{ color: 'var(--accent-peach)' }}>[{r.language}]</span>
                  {r.liveUrl && (
                    <a
                      href={r.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                      style={{ color: 'var(--accent-green)' }}
                    >
                      demo↗
                    </a>
                  )}
                </div>
              ))}
              {matched.length > shown.length && (
                <div style={{ color: 'var(--text-muted)' }}>
                  ...+{matched.length - shown.length} {t(UI.terminal.moreReposHint, lang)}
                </div>
              )}
            </div>
          )
        );
        return;
      }

      const sectionMap: Record<string, { section: string; label: string }> = {
        projects: { section: 'projects', label: t(UI.nav.projects, lang) },
        experience: { section: 'experience', label: t(UI.nav.experience, lang) },
        education: { section: 'education', label: t(UI.education.label, lang) },
        certs: { section: 'education', label: t(UI.education.certsLabel, lang) },
        about: { section: 'about', label: t(UI.nav.about, lang) },
        skills: { section: 'about', label: t(UI.about.heading, lang) },
        contact: { section: 'contact', label: t(UI.nav.contact, lang) },
      };

      if (sectionMap[cmd]) {
        const target = sectionMap[cmd];
        onNavigateSection(target.section);
        pushEntry(
          trimmed,
          <div className="text-xs" style={{ color: 'var(--accent-green)' }}>
            {t(UI.terminal.jumpedTo, lang)} <span className="font-semibold">{target.label}</span>
          </div>
        );
        return;
      }

      if (cmd === 'theme' || cmd === 'themes') {
        if (!rest) {
          pushEntry(
            trimmed,
            <div className="space-y-1.5 text-xs">
              <div>
                {t(UI.terminal.activeTheme, lang)}{' '}
                <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  {THEMES[theme].name}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {THEME_ORDER.map((id) => (
                  <button
                    key={id}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      executeCommand(`theme ${id}`);
                    }}
                    className="px-2 py-0.5 rounded border cursor-pointer hover:border-white/25"
                    style={{
                      backgroundColor: 'var(--bg-pill)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>
          );
          return;
        }
        const resolved = resolveThemeId(rest);
        if (!resolved) {
          pushEntry(
            trimmed,
            <div className="text-xs" style={{ color: 'var(--accent-rose)' }}>
              {THEME_ORDER.join(', ')}
            </div>
          );
          return;
        }
        onThemeChange(resolved);
        pushEntry(
          trimmed,
          <div className="text-xs" style={{ color: 'var(--accent-green)' }}>
            {t(UI.terminal.themeSwitched, lang)}{' '}
            <span className="font-semibold">{THEMES[resolved].name}</span>.
          </div>
        );
        return;
      }

      if (cmd === 'whoami') {
        pushEntry(
          trimmed,
          <div className="text-xs">
            {PROFILE.handle} — {t(UI.hero.fullName, lang)} ({t(PROFILE.role, lang)})
          </div>
        );
        return;
      }

      if (cmd === 'uname') {
        pushEntry(trimmed, <div className="text-xs">Linux aitu-devbox 6.12-cisco-essentials x86_64 Java/17.0.12</div>);
        return;
      }

      if (cmd === 'echo') {
        pushEntry(trimmed, <div className="text-xs">{rest}</div>);
        return;
      }

      if (cmd === 'sl') {
        pushEntry(
          trimmed,
          <div className="overflow-hidden py-1">
            <div className="text-[10px]" style={{ color: 'var(--accent-amber)' }}>
              {t(UI.terminal.trainMsg, lang)}
            </div>
            <pre className="text-[9px] leading-none animate-train whitespace-pre" style={{ color: 'var(--accent-peach)' }}>
              {STEAM_TRAIN}
            </pre>
          </div>
        );
        return;
      }

      if (cmd === 'vim' || cmd === 'vi') {
        setVimTrapOpen(true);
        setVimCmd('');
        pushEntry(
          trimmed,
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {t(UI.terminal.vimEscaped, lang)}
          </div>
        );
        return;
      }

      if (cmd === 'hire-me' || (cmd === 'sudo' && rest.toLowerCase() === 'hire-me')) {
        pushEntry(
          trimmed,
          <div
            className="rounded-lg border p-3 my-1 space-y-1.5 text-xs"
            style={{
              backgroundColor: 'rgba(52, 211, 153, 0.06)',
              borderColor: 'rgba(52, 211, 153, 0.35)',
            }}
          >
            <div className="font-semibold" style={{ color: 'var(--accent-green)' }}>
              {t(UI.terminal.hireGranted, lang)}
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              {t(PROFILE.workPreference, lang)} · Java 17 · Spring Boot · SQL · JUnit 5
            </div>
            <div className="flex flex-wrap gap-3 pt-0.5">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {t(UI.contact.linkedinCta, lang)} →
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-medium"
                style={{ color: 'var(--accent-primary)' }}
              >
                GitHub →
              </a>
            </div>
          </div>
        );
        return;
      }

      if (cmd === 'sudo' && rest.includes('rm') && rest.includes('-rf')) {
        onTriggerGlitch();
        pushEntry(
          trimmed,
          <div className="space-y-0.5 text-xs">
            <div style={{ color: 'var(--accent-rose)' }}>rm: attempting to wipe ~/portfolio...</div>
            <div className="font-semibold" style={{ color: 'var(--accent-amber)' }}>
              {t(UI.terminal.blockedRm, lang)}
            </div>
          </div>
        );
        return;
      }

      if (cmd === 'sudo') {
        pushEntry(
          trimmed,
          <div className="text-xs" style={{ color: 'var(--accent-rose)' }}>
            {t(UI.terminal.sudoDenied, lang)}
          </div>
        );
        return;
      }

      const suggestion = suggestCommand(cmd);
      pushEntry(
        trimmed,
        <div className="text-xs space-y-0.5">
          <div style={{ color: 'var(--accent-rose)' }}>
            {t(UI.terminal.notFound, lang)} {cmd}
          </div>
          {suggestion ? (
            <div style={{ color: 'var(--text-muted)' }}>
              {t(UI.terminal.didYouMean, lang)}{' '}
              <button
                onClick={(ev) => {
                  ev.stopPropagation();
                  executeCommand(suggestion);
                }}
                className="underline cursor-pointer font-medium"
                style={{ color: 'var(--accent-primary)' }}
              >
                {suggestion}
              </button>
              ?
            </div>
          ) : (
            <div style={{ color: 'var(--text-muted)' }}>{t(UI.terminal.typeHelp, lang)}</div>
          )}
        </div>
      );
    };

    useImperativeHandle(ref, () => ({
      runCommand: (cmd: string) => {
        executeCommand(cmd);
        setTimeout(() => inputRef.current?.focus(), 40);
      },
      focusInput: () => {
        inputRef.current?.focus();
      },
    }));

    const handleAutocomplete = () => {
      const tokens = input.split(/\s+/);
      if (tokens.length <= 1) {
        const prefix = tokens[0].toLowerCase();
        if (!prefix) return;
        const match = ALL_COMMANDS.find((c) => c.startsWith(prefix));
        if (match) setInput(match + ' ');
        return;
      }
      const cmd = tokens[0].toLowerCase();
      const partial = tokens[tokens.length - 1].toLowerCase();
      if (cmd === 'theme') {
        const found = THEME_ORDER.find((id) => id.startsWith(partial));
        if (found) setInput(`theme ${found}`);
        return;
      }
      if (cmd === 'lang') {
        const found = ['en', 'ru', 'kz'].find((id) => id.startsWith(partial));
        if (found) setInput(`lang ${found}`);
        return;
      }
      const candidates = [
        ...listDirEntries(cwd).map((e) => e.name),
        ...VIRTUAL_FILES.map((f) => f.id),
      ];
      const match = candidates.find((c) => c.toLowerCase().startsWith(partial));
      if (match) {
        tokens[tokens.length - 1] = match;
        setInput(tokens.join(' '));
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!runningAsync) executeCommand(input);
      } else if (e.key === 'Tab') {
        e.preventDefault();
        handleAutocomplete();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!cmdHistory.length) return;
        const next = Math.min(historyPtr + 1, cmdHistory.length - 1);
        setHistoryPtr(next);
        setInput(cmdHistory[next]);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyPtr <= 0) {
          setHistoryPtr(-1);
          setInput('');
        } else {
          const next = historyPtr - 1;
          setHistoryPtr(next);
          setInput(cmdHistory[next]);
        }
      } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setEntries([]);
      }
    };

    const handleVimKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setVimTrapOpen(false);
        setTimeout(() => inputRef.current?.focus(), 20);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const val = vimCmd.trim();
        if (val === ':q' || val === ':q!' || val === ':wq' || val === ':x') {
          setVimTrapOpen(false);
          setTimeout(() => inputRef.current?.focus(), 20);
        } else {
          setVimCmd('');
        }
      }
    };

    return (
      <div
        className={`rounded-2xl border overflow-hidden flex flex-col font-mono-code shadow-2xl transition-all min-w-0 max-w-full ${
          isModal ? 'h-[72vh] w-full' : 'h-[390px] sm:h-[420px] w-full'
        }`}
        style={{
          backgroundColor: 'var(--bg-terminal)',
          borderColor: 'var(--border-hover)',
          boxShadow: '0 24px 64px -16px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255,255,255,0.03)',
        }}
        onClick={() => {
          if (!vimTrapOpen) inputRef.current?.focus();
        }}
      >
        {/* Sleek Window Title Bar */}
        <div
          className="h-10 shrink-0 px-4 flex items-center justify-between border-b select-none"
          style={{
            backgroundColor: 'var(--bg-terminal-bar)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90" />
            <span className="ml-2 text-[11px]" style={{ color: 'var(--text-subtle)' }}>
              adilzhan@aitu — {promptPath}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEntries([createWelcomeEntry(lang)]);
                setCwd('');
              }}
              title={t(UI.terminal.resetTitle, lang)}
              className="p-1.5 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
              style={{ color: 'var(--text-subtle)' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            {onToggleModal && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleModal();
                }}
                title={isModal ? t(UI.terminal.closeTitle, lang) : t(UI.terminal.expandTitle, lang)}
                className="p-1.5 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
                style={{ color: 'var(--text-subtle)' }}
              >
                {isModal ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Output & Prompt */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden px-3.5 sm:px-4 py-3.5 space-y-3 text-[11px] sm:text-[13px] break-words"
        >
          {vimTrapOpen ? (
            <div className="h-full flex flex-col justify-between text-xs">
              <div className="space-y-1">
                <div style={{ color: 'var(--accent-secondary)' }}>~</div>
                <div className="py-6 text-center space-y-1">
                  <div className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    VIM — Vi IMproved
                  </div>
                  <div style={{ color: 'var(--text-muted)' }}>{t(UI.terminal.vimHint, lang)}</div>
                </div>
                <div style={{ color: 'var(--accent-secondary)' }}>~</div>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <span style={{ color: 'var(--accent-green)' }}>-- NORMAL --</span>
                <input
                  ref={vimInputRef}
                  value={vimCmd}
                  onChange={(e) => setVimCmd(e.target.value)}
                  onKeyDown={handleVimKey}
                  placeholder=":q!"
                  className="flex-1 bg-transparent outline-none"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
            </div>
          ) : (
            <>
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  {entry.command && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span style={{ color: 'var(--accent-primary)' }}>❯</span>
                      <span style={{ color: 'var(--text-subtle)' }}>
                        {entry.cwd ? `~/${entry.cwd}` : '~'}
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>{entry.command}</span>
                    </div>
                  )}
                  {entry.output && <div className="pl-3.5">{entry.output}</div>}
                </div>
              ))}

              {/* Active Prompt Line */}
              <div className="flex items-center gap-1.5 pt-0.5">
                <span style={{ color: 'var(--accent-green)' }}>❯</span>
                <span className="shrink-0" style={{ color: 'var(--text-subtle)' }}>
                  {promptPath}
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={runningAsync}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  aria-label="Terminal command input"
                  placeholder={runningAsync ? t(UI.terminal.runningTests, lang) : t(UI.terminal.placeholder, lang)}
                  className="flex-1 min-w-0 bg-transparent outline-none"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
            </>
          )}
        </div>

        {/* Clickable Quick Command Pills Footer */}
        <div
          className="shrink-0 px-3 sm:px-3.5 py-2.5 border-t flex flex-wrap items-center gap-1.5 select-none"
          style={{
            backgroundColor: 'var(--bg-terminal-bar)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <Sparkles className="w-3 h-3 shrink-0 mr-0.5" style={{ color: 'var(--accent-primary)' }} />
          {['mvn test', 'repos', 'git log', 'neofetch', 'sudo hire-me', 'help'].map((cmd) => (
            <button
              key={cmd}
              onClick={(e) => {
                e.stopPropagation();
                if (!runningAsync) executeCommand(cmd);
              }}
              className="px-2 sm:px-2.5 py-1 rounded-full border text-[10px] sm:text-[11px] shrink-0 transition-all cursor-pointer hover:border-white/25"
              style={{
                backgroundColor: 'var(--bg-pill)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    );
  }
);

HeroTerminal.displayName = 'HeroTerminal';
