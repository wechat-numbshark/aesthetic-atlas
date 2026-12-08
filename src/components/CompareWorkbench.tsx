import React from 'react';
import { Sparkles, Trash2, X } from 'lucide-react';
import { StyleEntry } from '../types/style';
import { StyleMotionArtwork } from './StyleMotionArtwork';
import { LiveUiPreview } from './LiveUiPreview';
import { useI18n } from '../i18n/I18nContext';

interface CompareWorkbenchProps {
  allStyles: StyleEntry[];
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onSelectStyle: (style: StyleEntry) => void;
}

const PRESET_DECK_IDS: string[][] = [
  ['roman-classical', 'gothic-stained', 'baroque', 'rococo'],
  ['song-ink-wash', 'blue-green-landscape', 'impressionism-monet', 'post-impressionism-vangogh'],
  ['crochet-yarn', 'needle-felt', 'layered-papercut', 'claymation'],
  ['ghibli-cel', 'shanghai-ink-anime', 'shinkai-light', 'spiderverse-pop'],
  ['liquid-glass-ui', 'neo-brutalism-ui', 'linear-dark-ui', 'swiss-grid-ui'],
  ['wong-kar-wai', 'wes-anderson', 'cyberpunk-neon', 'arcane-painterly'],
];

export const CompareWorkbench: React.FC<CompareWorkbenchProps> = ({
  allStyles,
  compareIds,
  onSetCompareIds,
  onSelectStyle,
}) => {
  const {
    t,
    isChinese,
    getStyleTitle,
    getStyleTagline,
    getStyleYearLabel,
    getStyleOrigin,
    getStyleCuratorialText,
  } = useI18n();

  const byId = React.useMemo(() => new Map(allStyles.map((s) => [s.id, s])), [allStyles]);
  const selected = compareIds
    .map((id) => byId.get(id))
    .filter((s): s is StyleEntry => Boolean(s));

  return (
    <div className="space-y-8">
      {/* Header & Preset Decks */}
      <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold">{t.compareTitle}</h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{t.compareDesc}</p>
          </div>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => onSetCompareIds([])}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-medium hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <Trash2 className="h-3.5 w-3.5" /> {t.compareClear}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {t.compareDecks.map((deck, idx) => (
            <button
              key={deck.title}
              type="button"
              onClick={() => onSetCompareIds(PRESET_DECK_IDS[idx])}
              className="group text-start rounded-xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] p-3.5 hover:border-stone-900 dark:hover:border-amber-400 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-sm group-hover:text-amber-700 dark:group-hover:text-amber-400">
                  {deck.title}
                </span>
                <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              </div>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">{deck.subtitle}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      {selected.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-12 text-center text-stone-500">
          {t.compareEmpty}
        </div>
      ) : (
        <div
          className={`grid gap-5 ${
            selected.length === 1
              ? 'grid-cols-1 max-w-md'
              : selected.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : selected.length === 3
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
          }`}
        >
          {selected.map((style) => {
            const titleObj = getStyleTitle(style);
            return (
              <div
                key={style.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] shadow-md"
              >
                {/* Top title & remove */}
                <div className="flex items-center justify-between gap-2 border-b border-stone-100 dark:border-stone-800 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onSelectStyle(style)}
                    className="text-start min-w-0"
                  >
                    <h3 className="truncate font-serif text-base font-bold hover:text-amber-700 dark:hover:text-amber-400">
                      {titleObj.primary}
                    </h3>
                    <div className="truncate font-mono text-[11px] text-stone-400">
                      {getStyleYearLabel(style)} · {getStyleOrigin(style)}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetCompareIds(compareIds.filter((x) => x !== style.id))}
                    className="rounded-md p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Synchronized 2.5D Benchmark Artwork */}
                <button
                  type="button"
                  onClick={() => onSelectStyle(style)}
                  className="text-start focus:outline-none"
                >
                  <StyleMotionArtwork
                    style={style}
                    aspectClass="aspect-[4/3]"
                    interactiveDepth={true}
                    alwaysAnimate={true}
                  />
                </button>

                {/* Palette Bar */}
                <div className="grid grid-cols-5 h-3">
                  {style.palette.map((hex, i) => (
                    <div key={i} style={{ backgroundColor: hex }} title={hex} />
                  ))}
                </div>

                {/* Compact Visual DNA Breakdown */}
                <div className="p-4 space-y-3 text-xs flex-1 flex flex-col">
                  <p className="font-medium text-stone-800 dark:text-stone-100 leading-relaxed">
                    {getStyleTagline(style)}
                  </p>

                  {isChinese ? (
                    <div className="space-y-2 border-t border-stone-100 dark:border-stone-800 pt-2.5 text-stone-600 dark:text-stone-300">
                      <div>
                        <span className="font-semibold text-stone-900 dark:text-white">
                          {t.compareTexture}
                        </span>
                        {getStyleCuratorialText(style.visualDna.texture, style.prompts.imageStyleDna)}
                      </div>
                      <div>
                        <span className="font-semibold text-stone-900 dark:text-white">
                          {t.compareLighting}
                        </span>
                        {getStyleCuratorialText(style.visualDna.lighting, style.motionPreset)}
                      </div>
                      <div>
                        <span className="font-semibold text-stone-900 dark:text-white">
                          {t.compareTypography}
                        </span>
                        {getStyleCuratorialText(style.visualDna.typography, style.uiTokens.font)}
                      </div>
                      <div>
                        <span className="font-semibold text-stone-900 dark:text-white">
                          {t.compareVideo}
                        </span>
                        {getStyleCuratorialText(style.useCases.video, style.prompts.videoProEn)}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5 border-t border-stone-100 dark:border-stone-800 pt-2.5 text-stone-600 dark:text-stone-300">
                      <div>
                        <span className="font-semibold text-stone-900 dark:text-white">
                          {t.compareTypography}
                        </span>
                        {style.uiTokens.font.toUpperCase()} · {t.uiRadius} {style.uiTokens.radius}
                      </div>
                      <div>
                        <span className="font-semibold text-stone-900 dark:text-white">
                          Palette:
                        </span>{' '}
                        <span className="font-mono text-[10px]">{style.palette.join(' ')}</span>
                      </div>
                    </div>
                  )}

                  {/* Live UI Mini Preview right inside the comparator */}
                  <div className="mt-auto pt-3">
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      {t.compareUiHeader}
                    </div>
                    <LiveUiPreview style={style} compact={true} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
