import React from 'react';
import { ArrowRight, GitBranch, Sparkles } from 'lucide-react';
import { EraMeta, StyleEntry } from '../types/style';
import { StyleMotionArtwork } from './StyleMotionArtwork';
import { useI18n } from '../i18n/I18nContext';

interface TimelineViewProps {
  eras: EraMeta[];
  styles: StyleEntry[];
  onSelectStyle: (style: StyleEntry) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  alwaysAnimate: boolean;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  eras,
  styles,
  onSelectStyle,
  compareIds,
  onToggleCompare,
  alwaysAnimate,
}) => {
  const { t, getEraMeta, getStyleTitle, getStyleTagline, getStyleOrigin } = useI18n();
  const byId = React.useMemo(() => new Map(styles.map((s) => [s.id, s])), [styles]);

  return (
    <div className="space-y-10">
      {/* Quick Era Jump Bar */}
      <div className="sticky top-[68px] z-20 -mx-4 px-4 py-3 bg-[#F6F4EF]/90 dark:bg-[#121211]/90 backdrop-blur-md border-b border-stone-300/60 dark:border-stone-800">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="shrink-0 text-xs font-semibold text-stone-500 dark:text-stone-400 me-1">
            {t.jumpEra}
          </span>
          {eras.map((era) => {
            const count = styles.filter((s) => s.era === era.id).length;
            if (count === 0) return null;
            const em = getEraMeta(era.id);
            return (
              <a
                key={era.id}
                href={`#era-${era.id}`}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-1 text-xs font-medium text-stone-700 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-300 transition-colors"
              >
                <span>{em.name}</span>
                <span className="text-[10px] text-stone-400">{count}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Chronological Spine (RTL-aware via logical start properties) */}
      <div className="relative ps-6 sm:ps-10 space-y-14 before:absolute before:start-2 sm:before:start-3.5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-amber-600/60 before:via-stone-400/50 before:to-indigo-500/60">
        {eras.map((era, eraIdx) => {
          const eraStyles = styles
            .filter((s) => s.era === era.id)
            .sort((a, b) => a.yearStart - b.yearStart);
          if (eraStyles.length === 0) return null;
          const em = getEraMeta(era.id);

          return (
            <section key={era.id} id={`era-${era.id}`} className="relative scroll-mt-32">
              {/* Era Node Marker */}
              <div className="absolute -start-6 sm:-start-10 top-1 flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full border-2 border-stone-900 dark:border-amber-400 bg-[#F6F4EF] dark:bg-[#121211] text-[10px] font-bold">
                {eraIdx + 1}
              </div>

              <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-stone-300/70 dark:border-stone-800 pb-3">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    <span>{em.range}</span>
                    <span>·</span>
                    <span>
                      {eraStyles.length} {t.stylesCountSuffix}
                    </span>
                  </div>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                    {em.name}
                  </h2>
                </div>
                <p className="max-w-xl text-sm text-stone-600 dark:text-stone-400">{em.desc}</p>
              </div>

              {/* Cards in Chronological Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {eraStyles.map((style) => {
                  const isCompared = compareIds.includes(style.id);
                  const titleObj = getStyleTitle(style);
                  const parentNames = style.parents
                    .slice(0, 2)
                    .map((pid) => {
                      const p = byId.get(pid);
                      return p ? getStyleTitle(p).primary : null;
                    })
                    .filter(Boolean);
                  const childNames = style.children
                    .slice(0, 2)
                    .map((cid) => {
                      const c = byId.get(cid);
                      return c ? getStyleTitle(c).primary : null;
                    })
                    .filter(Boolean);

                  return (
                    <article
                      key={style.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#191816] shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectStyle(style)}
                        className="text-start focus:outline-none"
                      >
                        <StyleMotionArtwork
                          style={style}
                          alwaysAnimate={alwaysAnimate}
                          aspectClass="aspect-[4/3]"
                        />
                      </button>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectStyle(style)}
                            className="text-start min-w-0"
                          >
                            <h3
                              dir="auto"
                              className="truncate font-serif text-base font-bold leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors"
                            >
                              {titleObj.primary}
                            </h3>
                            <p dir="auto" className="truncate text-[11px] font-mono text-stone-400">
                              {titleObj.secondary}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleCompare(style.id)}
                            className={`shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium border transition-colors ${
                              isCompared
                                ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-black dark:border-amber-400'
                                : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-stone-900'
                            }`}
                          >
                            {isCompared ? t.compared : t.addCompare}
                          </button>
                        </div>

                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                          {getStyleTagline(style)}
                        </p>

                        {/* Evolution Lineage Micro-Strip */}
                        {(parentNames.length > 0 || childNames.length > 0) && (
                          <div className="mt-3 pt-2.5 border-t border-stone-100 dark:border-stone-800 space-y-1 text-[11px] text-stone-500 dark:text-stone-400">
                            {parentNames.length > 0 && (
                              <div className="flex items-center gap-1 truncate">
                                <GitBranch className="h-3 w-3 shrink-0 text-amber-600" />
                                <span className="shrink-0">{t.lineageInherited}</span>
                                <span className="truncate font-medium text-stone-700 dark:text-stone-200">
                                  {parentNames.join(' · ')}
                                </span>
                              </div>
                            )}
                            {childNames.length > 0 && (
                              <div className="flex items-center gap-1 truncate">
                                <ArrowRight className="h-3 w-3 shrink-0 text-emerald-600" />
                                <span className="shrink-0">{t.lineageInfluenced}</span>
                                <span className="truncate font-medium text-stone-700 dark:text-stone-200">
                                  {childNames.join(' · ')}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="mt-auto pt-3 flex items-center justify-between text-[11px] text-stone-400">
                          <span className="truncate">{getStyleOrigin(style)}</span>
                          <button
                            type="button"
                            onClick={() => onSelectStyle(style)}
                            className="shrink-0 inline-flex items-center gap-1 font-medium text-stone-700 dark:text-stone-200 hover:underline"
                          >
                            <Sparkles className="h-3 w-3" /> {t.detailsAndPrompts}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
