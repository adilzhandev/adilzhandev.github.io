import React, { useState, useMemo } from 'react';
import {
  Search,
  Github,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FolderGit2,
} from 'lucide-react';
import {
  GITHUB_REPOS,
  REPO_CATEGORIES,
  REPO_CATEGORY_LABELS,
  LANGUAGE_COLORS,
  RepoCategory,
} from '../data/githubRepos';
import { Lang, UI, t } from '../data/i18n';

const INITIAL_VISIBLE = 9;

interface GitHubProjectsGridProps {
  lang: Lang;
}

export const GitHubProjectsGrid: React.FC<GitHubProjectsGridProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | RepoCategory>('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: GITHUB_REPOS.length };
    for (const r of GITHUB_REPOS) {
      counts[r.category] = (counts[r.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GITHUB_REPOS.filter((repo) => {
      const matchesCat = activeCategory === 'All' || repo.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.title.en.toLowerCase().includes(q) ||
        repo.title.ru.toLowerCase().includes(q) ||
        repo.title.kk.toLowerCase().includes(q) ||
        repo.description[lang].toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query, lang]);

  const shouldCollapse = activeCategory === 'All' && !query.trim() && !expanded;
  const visibleRepos = shouldCollapse ? filtered.slice(0, INITIAL_VISIBLE) : filtered;
  const hasMore = shouldCollapse && filtered.length > INITIAL_VISIBLE;

  return (
    <div className="pt-8 space-y-6">
      {/* Sub-header + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div
            className="inline-flex items-center gap-2 font-mono-code text-xs"
            style={{ color: 'var(--accent-secondary)' }}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{t(UI.projects.archiveBadge, lang)}</span>
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {t(UI.projects.archiveHeading, lang)}
          </h3>
        </div>

        {/* Search Input */}
        <div
          className="flex items-center gap-2 px-3.5 py-2 rounded-full border w-full md:w-72"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-subtle)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI.projects.filterPlaceholder, lang)}
            aria-label={t(UI.projects.filterPlaceholder, lang)}
            className="w-full bg-transparent outline-none text-xs sm:text-sm"
            style={{ color: 'var(--text-primary)' }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[11px] font-mono-code cursor-pointer hover:underline"
              style={{ color: 'var(--text-subtle)' }}
            >
              {t(UI.projects.clear, lang)}
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {REPO_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpanded(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer"
              style={{
                backgroundColor: active
                  ? 'color-mix(in srgb, var(--accent-primary) 16%, transparent)'
                  : 'var(--bg-pill)',
                borderColor: active ? 'var(--border-accent)' : 'var(--border-subtle)',
                color: active ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <span>{t(REPO_CATEGORY_LABELS[cat], lang)}</span>
              <span
                className="font-mono-code text-[10px] px-1.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  color: active ? 'var(--accent-primary)' : 'var(--text-subtle)',
                }}
              >
                {categoryCounts[cat] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact Cards Grid */}
      {visibleRepos.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          {t(UI.projects.noMatches, lang)} &quot;{query}&quot;
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleRepos.map((repo) => (
            <article
              key={repo.name}
              className="min-w-0 rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/18"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="space-y-2.5 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] shrink-0" style={{ color: 'var(--text-secondary)' }}>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: LANGUAGE_COLORS[repo.language] }}
                    />
                    {repo.language}
                  </span>

                  {repo.highlight ? (
                    <span
                      className="font-mono-code text-[10px] px-2 py-0.5 rounded-full border truncate"
                      style={{
                        backgroundColor: 'var(--bg-pill)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {t(repo.highlight, lang)}
                    </span>
                  ) : (
                    <span className="font-mono-code text-[10px] truncate" style={{ color: 'var(--text-subtle)' }}>
                      {t(REPO_CATEGORY_LABELS[repo.category], lang)}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <h4
                    className="font-display text-base font-bold tracking-tight truncate"
                    style={{ color: 'var(--text-primary)' }}
                    title={t(repo.title, lang)}
                  >
                    {t(repo.title, lang)}
                  </h4>
                  <div
                    className="font-mono-code text-[11px] truncate mt-0.5"
                    style={{ color: 'var(--text-subtle)' }}
                  >
                    /{repo.name}
                  </div>
                </div>

                <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                  {t(repo.description, lang)}
                </p>
              </div>

              <div
                className="flex items-center justify-between gap-2 pt-3 border-t text-xs"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Github className="w-3.5 h-3.5" />
                  {t(UI.projects.code, lang)}
                </a>

                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono-code text-[11px] font-medium transition-colors hover:border-white/25"
                    style={{
                      backgroundColor: 'rgba(52, 211, 153, 0.08)',
                      borderColor: 'rgba(52, 211, 153, 0.25)',
                      color: 'var(--accent-green)',
                    }}
                  >
                    {t(UI.projects.liveDemo, lang)}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Expand / Collapse All Toggle */}
      {activeCategory === 'All' && !query.trim() && filtered.length > INITIAL_VISIBLE && (
        <div className="flex justify-center pt-2">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-all cursor-pointer hover:border-white/25"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {hasMore ? (
              <>
                {t(UI.projects.showAllPrefix, lang)} {filtered.length} {t(UI.projects.showAllSuffix, lang)}
                <ChevronDown className="w-4 h-4" />
              </>
            ) : (
              <>
                {t(UI.projects.showFewer, lang)}
                <ChevronUp className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
