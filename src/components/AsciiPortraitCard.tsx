import React, { useState } from 'react';
import { Copy, Check, Sparkles } from 'lucide-react';
import { ASCII_PORTRAIT_DARK, ASCII_PORTRAIT_LIGHT } from '../data/asciiPortrait';
import { THEMES, ThemeId } from '../data/themes';
import { Lang } from '../data/i18n';

interface AsciiPortraitCardProps {
  theme: ThemeId;
  lang: Lang;
}

export const AsciiPortraitCard: React.FC<AsciiPortraitCardProps> = ({ theme, lang }) => {
  const [gradientTint, setGradientTint] = useState(false);
  const [copied, setCopied] = useState(false);

  const isLight = Boolean(THEMES[theme].isLight);
  const lines = isLight ? ASCII_PORTRAIT_LIGHT : ASCII_PORTRAIT_DARK;
  const asciiText = lines.join('\n');

  const handleCopy = () => {
    navigator.clipboard?.writeText(asciiText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const copyLabel = copied
    ? lang === 'ru'
      ? 'Скопировано'
      : lang === 'kk'
        ? 'Көшірілді'
        : 'Copied'
    : lang === 'ru'
      ? 'Копировать'
      : lang === 'kk'
        ? 'Көшіру'
        : 'Copy';

  const tintLabel = gradientTint
    ? lang === 'ru'
      ? 'Моно'
      : lang === 'kk'
        ? 'Моно'
        : 'Mono'
    : lang === 'ru'
      ? 'Градиент'
      : lang === 'kk'
        ? 'Градиент'
        : 'Gradient';

  return (
    <div
      className="surface-card rounded-2xl border overflow-hidden transition-colors min-w-0 max-w-full"
    >
      {/* Card Header */}
      <div
        className="px-4 py-2.5 border-b flex items-center justify-between gap-2 font-mono-code text-[11px]"
        style={{
          backgroundColor: 'var(--bg-terminal-bar)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent-primary)' }} />
          <span className="truncate font-medium" style={{ color: 'var(--text-secondary)' }}>
            adilzhan.ascii
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--text-subtle)' }}>
            · 104×77
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setGradientTint((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: gradientTint ? 'var(--accent-primary)' : 'var(--text-muted)',
            }}
          >
            <Sparkles className="w-2.5 h-2.5" />
            {tintLabel}
          </button>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-pill)',
              borderColor: 'var(--border-subtle)',
              color: copied ? 'var(--accent-green)' : 'var(--text-muted)',
            }}
          >
            {copied ? <Check className="w-2.5 h-2.5" /> : <Copy className="w-2.5 h-2.5" />}
            {copyLabel}
          </button>
        </div>
      </div>

      {/* Crisp Adaptive ASCII Canvas */}
      <div
        className="p-3 sm:p-4 flex items-center justify-center overflow-hidden select-text"
        style={{ backgroundColor: 'var(--bg-terminal)' }}
      >
        <pre
          aria-label="ASCII portrait of Adilzhan Kuandykov"
          className={`font-mono-code m-0 whitespace-pre text-[4.1px] sm:text-[5.4px] lg:text-[4.9px] leading-[1.06] tracking-normal ${
            gradientTint ? 'bg-clip-text text-transparent' : ''
          }`}
          style={
            gradientTint
              ? {
                  backgroundImage: isLight
                    ? 'linear-gradient(155deg, #09090b 10%, #6d28d9 58%, #0284c7 100%)'
                    : 'linear-gradient(155deg, #fafafa 10%, var(--accent-primary) 60%, var(--accent-secondary) 100%)',
                }
              : { color: 'var(--text-primary)' }
          }
        >
          {asciiText}
        </pre>
      </div>
    </div>
  );
};
