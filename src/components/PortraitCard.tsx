import React from 'react';
import { MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Lang, UI, t } from '../data/i18n';

interface PortraitCardProps {
  lang: Lang;
}

export const PortraitCard: React.FC<PortraitCardProps> = ({ lang }) => {
  return (
    <div className="surface-card group rounded-2xl border overflow-hidden transition-all min-w-0 max-w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <img
          src="/adilzhan-photo.jpg"
          alt={t(UI.hero.fullName, lang)}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Subtle bottom gradient for crisp caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              'linear-gradient(to top, rgba(9, 9, 11, 0.84) 0%, rgba(9, 9, 11, 0.42) 55%, transparent 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="font-display text-base sm:text-lg font-bold text-white leading-tight truncate">
              {t(UI.hero.fullName, lang)}
            </div>
            <div className="text-xs text-zinc-200/90 mt-0.5 flex items-center gap-1.5 truncate">
              <MapPin className="w-3 h-3 shrink-0 text-violet-300" />
              <span className="truncate">
                {PROFILE.universityShort} · {t(PROFILE.location, lang)}
              </span>
            </div>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono-code font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Java 17
          </span>
        </div>
      </div>
    </div>
  );
};
