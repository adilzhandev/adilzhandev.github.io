import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Play,
  Terminal,
  MapPin,
  GraduationCap,
  Award,
  Sparkles,
  Copy,
  Check,
  X,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from './data/profile';
import { THEMES, THEME_ORDER, ThemeId } from './data/themes';
import { Lang, LANG_ORDER, UI, t } from './data/i18n';
import { Navbar } from './components/Navbar';
import { HeroTerminal, HeroTerminalHandle } from './components/HeroTerminal';
import { CommandMenu } from './components/CommandMenu';
import { GitHubProjectsGrid } from './components/GitHubProjectsGrid';
import { PortraitCard } from './components/PortraitCard';
import { GraphCursorTrail } from './components/GraphCursorTrail';
import { ScrollProgressBar, Reveal, SpotlightCard, AnimatedNumber } from './components/Motion';

const THEME_STORAGE_KEY = 'adilzhandev-minimal-theme';
const LANG_STORAGE_KEY = 'adilzhandev-lang';

function loadInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (saved && THEME_ORDER.includes(saved)) return saved;
  } catch {
    // ignore
  }
  return 'obsidian';
}

function loadInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
    if (saved && LANG_ORDER.includes(saved)) return saved;
  } catch {
    // ignore
  }
  return 'en';
}

export function App() {
  const [theme, setTheme] = useState<ThemeId>(loadInitialTheme);
  const [lastDarkTheme, setLastDarkTheme] = useState<ThemeId>(() => {
    const init = loadInitialTheme();
    return THEMES[init].isLight ? 'obsidian' : init;
  });
  const [lang, setLang] = useState<Lang>(loadInitialLang);
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [terminalModalOpen, setTerminalModalOpen] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [cursorTrailEnabled, setCursorTrailEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [copiedCert, setCopiedCert] = useState<string | null>(null);

  const heroTerminalRef = useRef<HeroTerminalHandle>(null);
  const modalTerminalRef = useRef<HeroTerminalHandle>(null);

  const handleSetTheme = useCallback((next: ThemeId) => {
    setTheme(next);
    if (!THEMES[next].isLight) {
      setLastDarkTheme(next);
    }
  }, []);

  const handleToggleLightDark = useCallback(() => {
    if (THEMES[theme].isLight) {
      setTheme(lastDarkTheme);
    } else {
      setLastDarkTheme(theme);
      setTheme('light');
    }
  }, [theme, lastDarkTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = t(UI.pageTitle, lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Track active nav section accurately regardless of section height (works even for tall Projects archive)
  useEffect(() => {
    const ids = ['projects', 'experience', 'about', 'contact'];
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      if (window.scrollY < 260) {
        setActiveSection(null);
        return;
      }
      // If scrolled near the very bottom, highlight Contact
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }
      const triggerY = 180;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setTerminalModalOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleRunInTerminal = useCallback((cmd: string, openModal = true) => {
    if (openModal) {
      setTerminalModalOpen(true);
      setTimeout(() => {
        modalTerminalRef.current?.runCommand(cmd);
      }, 60);
    } else {
      heroTerminalRef.current?.runCommand(cmd);
    }
  }, []);

  const handleTriggerGlitch = useCallback(() => {
    setGlitchActive(true);
    setTimeout(() => setGlitchActive(false), 900);
  }, []);

  const copyCertId = (id: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedCert(id);
    setTimeout(() => setCopiedCert(null), 1800);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandMenuOpen((p) => !p);
      } else if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        setTerminalModalOpen((p) => !p);
      } else if (e.key === 'Escape' && terminalModalOpen) {
        setTerminalModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalModalOpen]);

  return (
    <div
      id="top"
      className={`min-h-screen relative overflow-x-clip ${glitchActive ? 'glitch-active' : ''}`}
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Top Gradient Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Interactive Graph Constellation Cursor Trail (desktop only) */}
      <GraphCursorTrail theme={theme} enabled={cursorTrailEnabled} />

      {/* Subtle Breathing Ambient Top Glow + Fading Dot Grid */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none fixed inset-x-0 top-0 h-[560px] z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% -10%, var(--glow-top), transparent 72%), radial-gradient(ellipse 40% 40% at 85% 15%, var(--glow-side), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[620px] z-0"
      />

      {/* Sticky Glass Navbar */}
      <Navbar
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onToggleLightDark={handleToggleLightDark}
        activeSection={activeSection}
        onOpenCommandMenu={() => setCommandMenuOpen(true)}
        onOpenTerminalModal={() => setTerminalModalOpen(true)}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* ================= HERO SECTION ================= */}
        <section className="pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left: Human, Confident Intro */}
          <div className="min-w-0 lg:col-span-6 space-y-6 sm:space-y-7">
            {/* Availability Pill */}
            <div
              className="animate-hero-in inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] sm:text-xs font-medium max-w-full"
              style={{
                animationDelay: '40ms',
                backgroundColor: 'var(--bg-pill)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--accent-green)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: 'var(--accent-green)' }}
                />
              </span>
              <span className="truncate">{t(UI.hero.availability, lang)}</span>
            </div>

            {/* Display Heading */}
            <div className="space-y-4 animate-hero-in" style={{ animationDelay: '120ms' }}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.3rem] font-extrabold tracking-tight leading-[1.2]">
                {t(UI.hero.greetingPrefix, lang)}{' '}
                <span
                  className="animate-gradient-text bg-clip-text text-transparent pb-2 -mb-2 pr-1.5 -mr-1.5 box-decoration-clone"
                  style={{
                    backgroundImage:
                      'linear-gradient(110deg, var(--text-primary) 15%, var(--accent-primary) 55%, var(--accent-secondary) 85%, var(--accent-primary) 100%)',
                  }}
                >
                  {t(UI.hero.fullName, lang)}
                </span>
                .
              </h1>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: 'var(--text-muted)' }}
              >
                {lang === 'kk' ? (
                  <>
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {PROFILE.university}
                    </span>
                    -де {t(UI.hero.subtitleBeforeUni, lang)}
                    {t(UI.hero.subtitleAfterUni, lang)}
                  </>
                ) : (
                  <>
                    {t(UI.hero.subtitleBeforeUni, lang)}{' '}
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      {PROFILE.university}
                    </span>
                    {t(UI.hero.subtitleAfterUni, lang)}
                  </>
                )}
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="animate-hero-in flex flex-wrap items-center gap-3 pt-1" style={{ animationDelay: '210ms' }}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.97]"
                style={{
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg-page)',
                }}
              >
                {t(UI.hero.viewProjects, lang)}
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-colors hover:border-white/20"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-colors hover:border-white/20"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Linkedin className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} />
                LinkedIn
              </a>
            </div>

            {/* Subtle Proof Strip */}
            <div
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-xs font-mono-code"
              style={{ color: 'var(--text-subtle)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                {t(PROFILE.location, lang)}
              </span>
              <span>·</span>
              <span>{t(UI.hero.proofRepos, lang)}</span>
              <span>·</span>
              <span>{t(UI.hero.proofA1qa, lang)}</span>
            </div>
          </div>

          {/* Right: Sleek Interactive Hero Terminal Card */}
          <div className="animate-hero-in min-w-0 lg:col-span-6 relative" style={{ animationDelay: '240ms' }}>
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl blur-2xl opacity-55 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, var(--glow-top), transparent 65%), radial-gradient(circle at 80% 80%, var(--glow-side), transparent 65%)',
              }}
            />
            <div className="relative">
              <HeroTerminal
                ref={heroTerminalRef}
                lang={lang}
                onLangChange={setLang}
                theme={theme}
                onThemeChange={handleSetTheme}
                cursorTrailEnabled={cursorTrailEnabled}
                onToggleCursorTrail={setCursorTrailEnabled}
                onNavigateSection={handleNavigateSection}
                onTriggerGlitch={handleTriggerGlitch}
                onToggleModal={() => setTerminalModalOpen(true)}
              />
            </div>
          </div>
        </section>

        {/* ================= IMPACT NUMBERS ================= */}
        <section className="pb-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PROFILE.heroMetrics.map((m, idx) => (
              <Reveal key={m.value} delay={idx * 70}>
                <SpotlightCard className="min-w-0 h-full rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5">
                  <div
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <AnimatedNumber value={m.value} />
                  </div>
                  <div className="text-sm font-medium mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {t(m.label, lang)}
                  </div>
                  <div className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-subtle)' }}>
                    {t(m.detail, lang)}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= SELECTED PROJECTS ================= */}
        <section id="projects" className="scroll-mt-24 pb-28 space-y-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <span
                  className="font-mono-code text-xs uppercase tracking-widest"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {t(UI.projects.eyebrow, lang)}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {t(UI.projects.heading, lang)}
                </h2>
                <p className="text-sm sm:text-base max-w-xl" style={{ color: 'var(--text-muted)' }}>
                  {t(UI.projects.subtitle, lang)}
                </p>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline shrink-0"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {t(UI.projects.allReposLink, lang)}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROFILE.projects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 80} className="min-w-0 flex">
                <SpotlightCard
                  as="article"
                  className="min-w-0 w-full group rounded-2xl border p-5 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1"
                >
                <div className="space-y-4 min-w-0">
                  {/* Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-code text-[11px] px-2.5 py-1 rounded-full border shrink-0 whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--bg-pill)',
                        borderColor: 'var(--border-subtle)',
                        color: project.isJavaMaven ? 'var(--accent-peach)' : 'var(--accent-secondary)',
                      }}
                    >
                      {t(project.category, lang)}
                    </span>
                    <span className="text-xs truncate min-w-0" style={{ color: 'var(--text-subtle)' }}>
                      {t(project.context, lang)}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-2">
                    <h3
                      className="font-display text-xl font-bold tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {t(project.name, lang)}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {t(project.description, lang)}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="px-2.5 py-1 rounded-lg border text-xs"
                        style={{
                          backgroundColor: 'var(--bg-subtle-surface)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        <span style={{ color: 'var(--text-subtle)' }}>{t(m.label, lang)}: </span>
                        <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          {t(m.value, lang)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Key Points */}
                  <ul className="space-y-1.5 pt-1">
                    {project.highlights.slice(0, 3).map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        />
                        <span>{t(h, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer: Tech Pills + Links */}
                <div className="space-y-4 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md"
                        style={{
                          backgroundColor: 'var(--bg-pill)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <Github className="w-4 h-4" />
                        {t(UI.projects.viewSource, lang)}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                      </a>
                    ) : (
                      <span className="text-xs font-mono-code" style={{ color: 'var(--text-subtle)' }}>
                        {t(UI.projects.hackathonNote, lang)}
                      </span>
                    )}

                    {project.isJavaMaven && (
                      <button
                        onClick={() => handleRunInTerminal('mvn test', true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono-code text-[11px] transition-all cursor-pointer active:scale-[0.96]"
                        style={{
                          backgroundColor: 'var(--bg-pill)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--accent-green)',
                        }}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        {t(UI.projects.runMvn, lang)}
                      </button>
                    )}
                  </div>
                </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          {/* Filterable Archive of All 27 Public GitHub Repositories */}
          <GitHubProjectsGrid lang={lang} />
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section id="experience" className="scroll-mt-24 pb-24 space-y-10">
          <Reveal>
            <div className="space-y-2">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--accent-primary)' }}
              >
                {t(UI.experience.eyebrow, lang)}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {t(UI.experience.heading, lang)}
              </h2>
            </div>
          </Reveal>

          <div className="space-y-5">
            {PROFILE.experience.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 90}>
                <SpotlightCard className="rounded-2xl border p-5 sm:p-7 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Metadata */}
                  <div className="min-w-0 lg:col-span-4 space-y-2">
                    <div className="font-mono-code text-xs" style={{ color: 'var(--accent-primary)' }}>
                      {t(exp.dates, lang)}
                    </div>
                    <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {t(exp.role, lang)}
                    </h3>
                    <div className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {exp.company}{' '}
                      <span style={{ color: 'var(--text-subtle)' }}>· {t(exp.type, lang)}</span>
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-subtle)' }}>
                      {t(exp.location, lang)}
                    </div>

                    {/* Key Metrics */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.metrics.map((m, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs"
                          style={{
                            backgroundColor: 'rgba(52, 211, 153, 0.06)',
                            borderColor: 'rgba(52, 211, 153, 0.22)',
                            color: 'var(--accent-green)',
                          }}
                        >
                          <span className="font-semibold">{t(m.value, lang)}</span>
                          <span className="opacity-75 text-[11px]">{t(m.label, lang)}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Details */}
                  <div className="min-w-0 lg:col-span-8 space-y-4">
                    <ul className="space-y-2.5">
                      {exp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                          />
                          <span>{t(h, lang)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.skills.slice(0, 8).map((s) => (
                        <span
                          key={s}
                          className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md"
                          style={{
                            backgroundColor: 'var(--bg-pill)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= EDUCATION & CERTIFICATIONS ================= */}
        <section id="education" className="scroll-mt-24 pb-28">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Education Card */}
              <SpotlightCard
                className="min-w-0 lg:col-span-6 rounded-2xl border p-5 sm:p-7 flex flex-col justify-between gap-6"
              >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>
                    <GraduationCap className="w-4 h-4" />
                    {t(UI.education.label, lang)}
                  </div>
                  <span className="font-mono-code text-xs" style={{ color: 'var(--text-subtle)' }}>
                    {t(PROFILE.studyDates, lang)}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {PROFILE.university}
                  </h3>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                    {t(PROFILE.degree, lang)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="min-w-0 rounded-xl border p-3.5 sm:p-4"
                    style={{ backgroundColor: 'var(--bg-subtle-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-xs" style={{ color: 'var(--text-subtle)' }}>
                      {t(UI.education.academicGpa, lang)}
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-bold mt-1 whitespace-nowrap tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      {PROFILE.gpa}
                    </div>
                  </div>
                  <div
                    className="min-w-0 rounded-xl border p-3.5 sm:p-4"
                    style={{ backgroundColor: 'var(--bg-subtle-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-xs" style={{ color: 'var(--text-subtle)' }}>
                      {t(UI.education.socialGpa, lang)}
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-bold mt-1 whitespace-nowrap tabular-nums" style={{ color: 'var(--accent-green)' }}>
                      {PROFILE.socialGpa}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-medium" style={{ color: 'var(--text-subtle)' }}>
                    {t(UI.education.campusLife, lang)}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PROFILE.activities.map((a, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-xs border"
                        style={{
                          backgroundColor: 'var(--bg-pill)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {t(a, lang)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t flex flex-wrap gap-x-5 gap-y-1 text-xs" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                {PROFILE.languages.map((l) => (
                  <span key={l.code}>
                    <strong style={{ color: 'var(--text-primary)' }}>{t(l.name, lang)}</strong> ({t(l.shortLevel, lang)})
                  </span>
                ))}
              </div>
              </SpotlightCard>

              {/* Certifications Card */}
              <SpotlightCard
                className="min-w-0 lg:col-span-6 rounded-2xl border p-5 sm:p-7 space-y-5"
              >
              <div className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider" style={{ color: 'var(--accent-amber)' }}>
                <Award className="w-4 h-4" />
                {t(UI.education.certsLabel, lang)}
              </div>

              <div className="space-y-4">
                {PROFILE.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border p-4 sm:p-5 space-y-3 transition-colors hover:border-white/15"
                    style={{
                      backgroundColor: 'var(--bg-subtle-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono-code" style={{ color: 'var(--text-subtle)' }}>
                          {cert.issuer} · {t(cert.issued, lang)}
                        </div>
                        <h4 className="font-display text-lg font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                          {cert.name}
                        </h4>
                      </div>
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-medium shrink-0 transition-colors hover:border-white/25"
                        style={{
                          backgroundColor: 'var(--bg-pill)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--accent-secondary)',
                        }}
                      >
                        {t(UI.education.verify, lang)}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {t(cert.summary, lang)}
                    </p>

                    {cert.credentialId && (
                      <button
                        onClick={() => copyCertId(cert.id, cert.credentialId!)}
                        className="inline-flex items-center gap-1.5 font-mono-code text-[11px] px-2.5 py-1 rounded-md border cursor-pointer hover:border-white/20"
                        style={{
                          backgroundColor: 'var(--bg-pill)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span>ID: {cert.credentialId}</span>
                        {copiedCert === cert.id ? (
                          <Check className="w-3 h-3" style={{ color: 'var(--accent-green)' }} />
                        ) : (
                          <Copy className="w-3 h-3 opacity-60" />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>
              </SpotlightCard>
            </div>
          </Reveal>
        </section>

        {/* ================= ABOUT & TECH STACK ================= */}
        <section id="about" className="scroll-mt-24 pb-28 space-y-10">
          <Reveal>
            <div className="space-y-2">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--accent-primary)' }}
              >
                {t(UI.about.eyebrow, lang)}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {t(UI.about.heading, lang)}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Studio Portrait Photo */}
            <div className="min-w-0 lg:col-span-5 space-y-6">
              <PortraitCard lang={lang} />
            </div>

            {/* Right: Bio + Currently Learning + Clean Skill Bento */}
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {PROFILE.aboutParagraphs.map((p, i) => (
                  <p key={i}>{t(p, lang)}</p>
                ))}
              </div>

              <div
                className="rounded-2xl border p-5 space-y-3"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-accent)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <div className="inline-flex items-center gap-2 text-xs font-mono-code font-medium" style={{ color: 'var(--accent-primary)' }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  {t(UI.about.currentlyLearning, lang)}
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.currentlyLearning.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border"
                      style={{
                        backgroundColor: 'var(--bg-pill)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROFILE.skillGroups
                  .filter((g) => g.key !== 'currentlyLearning')
                  .map((group) => (
                    <SpotlightCard
                      key={group.key}
                      className="rounded-2xl border p-5 space-y-3.5 transition-all duration-300"
                    >
                      <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {t(group.category, lang)}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg text-xs border"
                            style={{
                              backgroundColor: 'var(--bg-pill)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  ))}
              </div>
            </div>
            </div>
          </Reveal>
        </section>

        {/* ================= CONTACT CTA ================= */}
        <section id="contact" className="scroll-mt-24 pb-20">
          <Reveal>
            <SpotlightCard
              className="rounded-3xl border p-8 sm:p-12 text-center space-y-6"
            >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(ellipse 65% 75% at 50% 0%, var(--glow-top), transparent 72%)',
              }}
            />

            <div className="relative space-y-3 max-w-xl mx-auto">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--accent-green)' }}
              >
                {t(UI.contact.eyebrow, lang)}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {t(UI.contact.heading, lang)}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t(UI.contact.body, lang)}
              </p>
            </div>

            <div className="relative flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all hover:opacity-90"
                style={{
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg-page)',
                }}
              >
                <Mail className="w-4 h-4" />
                {PROFILE.links.email}
              </a>
              <a
                href={PROFILE.links.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-medium font-mono-code transition-colors hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Phone className="w-4 h-4" style={{ color: 'var(--accent-green)' }} />
                {PROFILE.links.phone}
              </a>
            </div>

            <div className="relative flex flex-wrap items-center justify-center gap-3">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Linkedin className="w-4 h-4" style={{ color: 'var(--accent-secondary)' }} />
                {t(UI.contact.linkedinCta, lang)}
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-colors"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <Github className="w-4 h-4" />
                github.com/adilzhandev
              </a>
              <button
                onClick={() => handleRunInTerminal('sudo hire-me', true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border font-mono-code text-xs transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-pill)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                <Terminal className="w-3.5 h-3.5" />
                sudo hire-me
              </button>
            </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </main>

      {/* ================= MINIMAL FOOTER ================= */}
      <footer
        className="relative z-10 border-t py-8"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'var(--text-subtle)' }}>
          <div>
            © 2026 {t(UI.hero.fullName, lang)} ·{' '}
            <span className="font-mono-code">@{PROFILE.handle}</span>
          </div>

          {/* Subtle Palette Swatches */}
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-[11px] mr-1">{t(UI.footer.theme, lang)}</span>
            {THEME_ORDER.map((id) => (
              <button
                key={id}
                onClick={() => handleSetTheme(id)}
                title={THEMES[id].name}
                aria-label={`Switch to ${THEMES[id].name}`}
                className="w-4 h-4 rounded-full border transition-transform cursor-pointer hover:scale-115"
                style={{
                  backgroundColor: THEMES[id].isLight ? '#ffffff' : THEMES[id].swatches[1],
                  borderColor:
                    theme === id
                      ? 'var(--accent-primary)'
                      : THEMES[id].isLight
                        ? 'rgba(15,23,42,0.28)'
                        : 'transparent',
                  boxShadow: theme === id ? '0 0 0 2px var(--bg-page), 0 0 0 3.5px var(--accent-primary)' : undefined,
                  transform: theme === id ? 'scale(1.1)' : undefined,
                }}
              />
            ))}
          </div>
        </div>
      </footer>

      {/* ================= EXPANDABLE TERMINAL MODAL ================= */}
      {terminalModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Terminal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={() => setTerminalModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setTerminalModalOpen(false)}
              aria-label={t(UI.footer.closeEsc, lang)}
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono-code cursor-pointer hover:border-white/25"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <X className="w-3.5 h-3.5" />
              {t(UI.footer.closeEsc, lang)}
            </button>
            <HeroTerminal
              ref={modalTerminalRef}
              lang={lang}
              onLangChange={setLang}
              theme={theme}
              onThemeChange={handleSetTheme}
              cursorTrailEnabled={cursorTrailEnabled}
              onToggleCursorTrail={setCursorTrailEnabled}
              onNavigateSection={handleNavigateSection}
              onTriggerGlitch={handleTriggerGlitch}
              isModal={true}
              onToggleModal={() => setTerminalModalOpen(false)}
            />
          </div>
        </div>
      )}

      {/* ================= COMMAND MENU (Ctrl+K) ================= */}
      <CommandMenu
        lang={lang}
        onLangChange={setLang}
        open={commandMenuOpen}
        onClose={() => setCommandMenuOpen(false)}
        onNavigateSection={handleNavigateSection}
        onRunTerminalCommand={(cmd) => handleRunInTerminal(cmd, true)}
        onSelectTheme={handleSetTheme}
      />
    </div>
  );
}

export default App;
