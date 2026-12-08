import React, { useState } from 'react';
import { ArrowUpRight, Check, Layers, Sparkles } from 'lucide-react';
import { StyleEntry } from '../types/style';
import { useI18n } from '../i18n/I18nContext';

interface LiveUiPreviewProps {
  style: StyleEntry;
  compact?: boolean;
}

export const LiveUiPreview: React.FC<LiveUiPreviewProps> = ({ style, compact = false }) => {
  const { t, isChinese, getStyleTitle, getStyleTagline, getStyleYearLabel } = useI18n();
  const [mode, setMode] = useState<'hero' | 'dashboard'>('hero');
  const [liked, setLiked] = useState(false);
  const tokens = style.uiTokens;
  const titleObj = getStyleTitle(style);

  const fontClass =
    tokens.font === 'serif' ? 'font-serif' : tokens.font === 'mono' ? 'font-mono' : 'font-sans';

  const patternClass =
    tokens.pattern === 'grid'
      ? 'ui-pattern-grid'
      : tokens.pattern === 'dots'
        ? 'ui-pattern-dots'
        : tokens.pattern === 'scanline'
          ? 'ui-pattern-scanline'
          : '';

  const isGlass = tokens.pattern === 'glass';

  return (
    <div
      className={`relative overflow-hidden transition-all duration-300 ${fontClass} ${patternClass} ${
        compact ? 'p-3.5 rounded-xl' : 'p-5 rounded-2xl'
      }`}
      style={{
        background: tokens.bg,
        color: tokens.text,
        border: tokens.border,
      }}
    >
      {/* Decorative subtle top nav bar */}
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: tokens.accent }}
          />
          <span className="text-[11px] font-semibold tracking-wider uppercase opacity-90">
            {style.nameEn.split(' ').slice(0, 2).join(' ')}
          </span>
        </div>

        {!compact && (
          <div className="flex items-center gap-1 rounded-full p-0.5" style={{ background: 'rgba(128,128,128,0.14)' }}>
            <button
              type="button"
              onClick={() => setMode('hero')}
              className="rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-all"
              style={
                mode === 'hero'
                  ? { backgroundColor: tokens.accent, color: tokens.accentText }
                  : { color: tokens.text, opacity: 0.7 }
              }
            >
              {t.uiHeroTab}
            </button>
            <button
              type="button"
              onClick={() => setMode('dashboard')}
              className="rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-all"
              style={
                mode === 'dashboard'
                  ? { backgroundColor: tokens.accent, color: tokens.accentText }
                  : { color: tokens.text, opacity: 0.7 }
              }
            >
              {t.uiCardTab}
            </button>
          </div>
        )}
      </div>

      {/* Interactive stylized card surface */}
      <div
        className={`transition-all duration-300 ${compact ? 'p-3.5' : 'p-5'} ${
          isGlass ? 'backdrop-blur-md' : ''
        }`}
        style={{
          background: tokens.cardBg,
          border: tokens.border,
          borderRadius: tokens.radius,
          boxShadow: tokens.shadow,
        }}
      >
        {mode === 'hero' ? (
          <>
            <div className="mb-2 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest" style={{ color: tokens.muted }}>
              <Sparkles className="h-3 w-3" style={{ color: tokens.accent }} />
              <span>{t.uiSpecimenTag} · {getStyleYearLabel(style)}</span>
            </div>
            <h4 className={`${compact ? 'text-base' : 'text-xl'} font-bold leading-snug tracking-tight`}>
              {t.uiBuildPrefix}{titleObj.primary}{t.uiBuildSuffix}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed line-clamp-2" style={{ color: tokens.muted }}>
              {compact || !isChinese ? getStyleTagline(style) : style.useCases.webUi}
            </p>

            {/* Interactive Controls */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLiked((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold transition-transform active:scale-95"
                style={{
                  backgroundColor: tokens.accent,
                  color: tokens.accentText,
                  borderRadius: tokens.radius,
                  border: tokens.pattern === 'brutal' ? '2px solid #111' : 'none',
                }}
              >
                {liked ? <Check className="h-3.5 w-3.5" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
                {liked ? t.uiSaved : t.uiTryNow}
              </button>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium"
                style={{
                  border: tokens.border,
                  borderRadius: tokens.radius,
                  color: tokens.text,
                }}
              >
                <Layers className="h-3 w-3" /> {t.uiRadius} {tokens.radius}
              </span>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <div
              className="p-3"
              style={{
                border: tokens.border,
                borderRadius: tokens.radius,
                background: 'rgba(128,128,128,0.06)',
              }}
            >
              <div className="text-[10px] uppercase tracking-wider" style={{ color: tokens.muted }}>
                {t.uiIdentityScore}
              </div>
              <div className="mt-1 text-xl font-bold">98.4%</div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/15">
                <div className="h-full w-4/5 rounded-full" style={{ backgroundColor: tokens.accent }} />
              </div>
            </div>
            <div
              className="p-3"
              style={{
                border: tokens.border,
                borderRadius: tokens.radius,
                background: 'rgba(128,128,128,0.06)',
              }}
            >
              <div className="text-[10px] uppercase tracking-wider" style={{ color: tokens.muted }}>
                {t.uiPaletteTitle}
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                {style.palette.map((hex, i) => (
                  <span
                    key={i}
                    title={hex}
                    className="h-5 w-5 rounded-full border border-white/25 shadow-sm"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="mt-2 text-[10px] truncate" style={{ color: tokens.muted }}>
                {t.uiFontLabel}{tokens.font.toUpperCase()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
