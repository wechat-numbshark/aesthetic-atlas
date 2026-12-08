import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Film,
  GitBranch,
  Image as ImageIcon,
  Layout,
  MapPin,
  Palette,
  Scale,
  ShieldAlert,
  Sparkles,
  AlertTriangle,
  Wand2,
  X,
} from 'lucide-react';
import { StyleEntry } from '../types/style';
import { StyleMotionArtwork } from './StyleMotionArtwork';
import { LiveUiPreview } from './LiveUiPreview';
import { useI18n } from '../i18n/I18nContext';

const DEFAULT_SUBJECT_EN =
  'A serene stone arch bridge crossing a winding clear stream at golden twilight, a cozy small cottage with a warm glowing amber window nestled beside an ancient weeping willow tree, distant misty mountains, a lone cloaked traveler looking down at a curious cat';
const DEFAULT_SUBJECT_ZH =
  '黄金暮色下的一座古石拱桥横跨清澈溪流，桥畔垂柳轻拂、亮着暖灯的小木屋依偎岸边，一位披斗篷的旅人立于桥上凝望好奇小猫';

const SUBJECT_PRESETS = [
  {
    labelZh: '基准·石桥小猫',
    labelEn: 'Bridge & Cat',
    en: DEFAULT_SUBJECT_EN,
    zh: DEFAULT_SUBJECT_ZH,
  },
  {
    labelZh: '窗边咖啡橘猫',
    labelEn: 'Parisian Cafe Cat',
    en: 'A fluffy ginger cat wearing a tiny scarf sitting beside a steaming ceramic latte cup on a sunlit Parisian balcony windowsill overlooking quiet rooftops',
    zh: '一只系着小围巾的橘猫坐在洒满晨光的巴黎阳台窗台边，身旁是一杯冒着热气的拿铁咖啡，窗外是宁静起伏的屋顶',
  },
  {
    labelZh: '雪夜红灯笼茶馆',
    labelEn: 'Snowy Teahouse',
    en: 'A secluded wooden mountain teahouse glowing with warm vermilion paper lanterns during a quiet twilight snowfall, pine branches heavy with fresh snow',
    zh: '暮色大雪中的山间木质茶馆，檐下暖红纸灯笼映照纷飞雪片，松枝覆雪、热茶袅袅升烟',
  },
  {
    labelZh: '极简耳机产品特写',
    labelEn: 'Headphones Hero',
    en: 'Hero studio product shot of sculptural minimalist over-ear wireless headphones resting on an organic carved stone plinth with dramatic rim light',
    zh: '一款极具雕塑感的极简头戴式无线耳机静置于天然石材展台之上，精致轮廓光勾勒出金属与哑光材质质感',
  },
  {
    labelZh: '雨夜街角拉面店',
    labelEn: 'Rainy Ramen Shop',
    en: 'A cozy late-night corner ramen shop with glowing cloth noren curtains, warm steam drifting into rain-slicked cobblestones under shimmering reflections',
    zh: '雨夜里亮着暖光的街角深夜拉面小馆，布帘微动、热气飘入湿润反光的石板街巷',
  },
];

const PRODUCT_PRESETS_ZH = [
  'AI 创意工具官网',
  '独立设计师作品集',
  '精品咖啡品牌着陆页',
  '深度阅读与播客站',
  'SaaS 数据驾驶舱',
];

const PRODUCT_PRESETS_EN = [
  'AI Creative Studio',
  'Designer Portfolio',
  'Specialty Coffee Brand',
  'Editorial Podcast Hub',
  'SaaS Analytics Dashboard',
];

interface StyleDetailModalProps {
  style: StyleEntry | null;
  allStyles: StyleEntry[];
  onClose: () => void;
  onSelectStyle: (style: StyleEntry) => void;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
}

export const StyleDetailModal: React.FC<StyleDetailModalProps> = ({
  style,
  allStyles,
  onClose,
  onSelectStyle,
  isCompared,
  onToggleCompare,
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

  const [stageTab, setStageTab] = useState<'artwork' | 'ui'>('artwork');
  const [promptTab, setPromptTab] = useState<'image' | 'video' | 'ui' | 'css'>('image');
  const [promptLang, setPromptLang] = useState<'en' | 'zh'>('en');
  const [customSubject, setCustomSubject] = useState('');
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [customProduct, setCustomProduct] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setStageTab('artwork');
    setPromptTab('image');
  }, [style?.id]);

  useEffect(() => {
    if (!isChinese) {
      setPromptLang('en');
    }
  }, [isChinese]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const activeSubjectEn = customSubject.trim() || SUBJECT_PRESETS[selectedPresetIdx].en;
  const activeSubjectZh = customSubject.trim() || SUBJECT_PRESETS[selectedPresetIdx].zh;
  const defaultProduct = isChinese ? PRODUCT_PRESETS_ZH[0] : PRODUCT_PRESETS_EN[0];
  const activeProduct = customProduct.trim() || defaultProduct;

  const activePrompt = useMemo(() => {
    if (!style) return '';
    if (promptTab === 'image') {
      const tpl = promptLang === 'en' ? style.prompts.imageProEn : style.prompts.imageProZh;
      return tpl.replace('{{SUBJECT}}', promptLang === 'en' ? activeSubjectEn : activeSubjectZh);
    }
    if (promptTab === 'video') {
      const tpl = promptLang === 'en' ? style.prompts.videoProEn : style.prompts.videoProZh;
      return tpl.replace('{{SUBJECT}}', promptLang === 'en' ? activeSubjectEn : activeSubjectZh);
    }
    if (promptTab === 'ui') {
      const uiTpl = !isChinese && style.prompts.uiEn ? style.prompts.uiEn : style.prompts.ui;
      return uiTpl.replace('{{PRODUCT}}', activeProduct);
    }
    return style.prompts.uiTokensCss;
  }, [style, promptTab, promptLang, activeSubjectEn, activeSubjectZh, activeProduct, isChinese]);

  if (!style) return null;

  const byId = new Map(allStyles.map((s) => [s.id, s]));
  const parents = style.parents.map((id) => byId.get(id)).filter((x): x is StyleEntry => Boolean(x));
  const children = style.children.map((id) => byId.get(id)).filter((x): x is StyleEntry => Boolean(x));
  const titleObj = getStyleTitle(style);
  const productPresets = isChinese ? PRODUCT_PRESETS_ZH : PRODUCT_PRESETS_EN;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-stone-300/80 dark:border-stone-700 bg-[#FAF8F4] dark:bg-[#151413] text-stone-900 dark:text-stone-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="rounded-full bg-stone-900 dark:bg-amber-400 text-white dark:text-black px-2.5 py-0.5 text-[11px] font-mono font-semibold shrink-0">
              {getStyleYearLabel(style)}
            </span>
            <h2 className="truncate font-serif text-xl sm:text-2xl font-bold">{titleObj.primary}</h2>
            <span className="hidden md:inline truncate font-mono text-xs text-stone-400">
              {titleObj.secondary}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(style.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                isCompared
                  ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-black dark:border-amber-400'
                  : 'border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-400'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              {isCompared ? t.modalInCompare : t.modalAddCompare}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition-colors"
              aria-label={t.modalClose}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Two-Column Curatorial Content */}
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          {/* Left Visual Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-0 lg:self-start border-b lg:border-b-0 lg:border-e border-stone-200 dark:border-stone-800 p-5 sm:p-6 space-y-5 bg-[#F2EFE8]/60 dark:bg-[#11100F]">
            {/* Stage Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-stone-200/80 dark:bg-stone-800 p-1">
                <button
                  type="button"
                  onClick={() => setStageTab('artwork')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    stageTab === 'artwork'
                      ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-white shadow-sm'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" /> {t.modalStageArtwork}{' '}
                  {style.hasDepth ? t.modalStageDepthSuffix : t.modalStageMotionSuffix}
                </button>
                <button
                  type="button"
                  onClick={() => setStageTab('ui')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    stageTab === 'ui'
                      ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-white shadow-sm'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  <Layout className="h-3.5 w-3.5" /> {t.modalStageUi}
                </button>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-stone-500">
                <MapPin className="h-3 w-3" /> {getStyleOrigin(style)}
              </span>
            </div>

            {stageTab === 'artwork' ? (
              <div className="overflow-hidden rounded-xl border border-stone-300/70 dark:border-stone-800 shadow-lg">
                <StyleMotionArtwork
                  style={style}
                  aspectClass="aspect-[4/3]"
                  interactiveDepth={true}
                  alwaysAnimate={true}
                  showBadges={true}
                />
              </div>
            ) : (
              <LiveUiPreview style={style} />
            )}

            {/* Color Palette Strip (Click to Copy HEX) */}
            <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] p-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200">
                  <Palette className="h-3.5 w-3.5 text-amber-600" /> {t.modalPaletteTitle}
                </span>
                <button
                  type="button"
                  onClick={() => copyText('palette', style.palette.join(', '))}
                  className="text-[11px] font-mono text-stone-500 hover:text-stone-900 dark:hover:text-white"
                >
                  {copiedKey === 'palette' ? t.modalCopiedAll : t.modalCopyAllColors}
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2" dir="ltr">
                {style.palette.map((hex, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => copyText(`hex-${i}`, hex)}
                    className="group flex flex-col items-center gap-1.5 rounded-lg p-1 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                  >
                    <span
                      className="h-10 w-full rounded-md border border-black/10 dark:border-white/15 shadow-inner transition-transform group-hover:scale-105"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="font-mono text-[10px] text-stone-600 dark:text-stone-400">
                      {copiedKey === `hex-${i}` ? t.modalCopied : hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Masters & Works */}
            {style.masters.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-stone-500">{t.modalMasters}</span>
                {style.masters.map((m, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2.5 py-0.5 text-stone-700 dark:text-stone-300"
                  >
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Curatorial Analysis & Prompt Studio */}
          <div className="lg:col-span-6 p-5 sm:p-6 space-y-6">
            {t.modalCuratorialLangNote && (
              <div className="rounded-xl border border-indigo-500/25 bg-indigo-50/70 dark:bg-indigo-950/25 px-3.5 py-2 text-xs text-indigo-900 dark:text-indigo-200">
                {t.modalCuratorialLangNote}
              </div>
            )}

            {/* Tagline & Historical Evolution */}
            <div>
              <p className="font-serif text-lg font-medium leading-relaxed text-stone-900 dark:text-stone-50">
                “{getStyleTagline(style)}”
              </p>
              <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-50/70 dark:bg-amber-950/20 p-4">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  <GitBranch className="h-3.5 w-3.5" /> {t.modalEvolutionTitle}
                </div>
                <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  {getStyleCuratorialText(
                    style.evolution,
                    `${style.nameEn} (${getStyleYearLabel(style)}) — ${style.prompts.imageStyleDna}.`
                  )}
                </p>

                {/* Interactive Lineage Jump Pills */}
                {(parents.length > 0 || children.length > 0) && (
                  <div className="mt-3 pt-3 border-t border-amber-500/20 flex flex-wrap gap-3 text-xs">
                    {parents.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-stone-500">{t.modalParents}</span>
                        {parents.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => onSelectStyle(p)}
                            className="rounded-md bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 px-2 py-0.5 font-medium hover:border-amber-600 transition-colors"
                          >
                            ← {getStyleTitle(p).primary}
                          </button>
                        ))}
                      </div>
                    )}
                    {children.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-stone-500">{t.modalChildren}</span>
                        {children.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onSelectStyle(c)}
                            className="rounded-md bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 px-2 py-0.5 font-medium hover:border-emerald-600 transition-colors"
                          >
                            {getStyleTitle(c).primary} →
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Visual DNA Grid */}
            <div>
              <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                {t.modalDnaTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] p-3">
                  <div className="font-semibold text-stone-400 mb-1">{t.modalDnaTexture}</div>
                  <div className="leading-relaxed text-stone-800 dark:text-stone-200">
                    {getStyleCuratorialText(style.visualDna.texture, style.prompts.imageStyleDna)}
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] p-3">
                  <div className="font-semibold text-stone-400 mb-1">{t.modalDnaLighting}</div>
                  <div className="leading-relaxed text-stone-800 dark:text-stone-200">
                    {getStyleCuratorialText(
                      style.visualDna.lighting,
                      `Motion & lighting signature: ${style.motionPreset} · Surface pattern: ${style.uiTokens.pattern ?? 'clean'}`
                    )}
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] p-3">
                  <div className="font-semibold text-stone-400 mb-1">{t.modalDnaComposition}</div>
                  <div className="leading-relaxed text-stone-800 dark:text-stone-200">
                    {getStyleCuratorialText(
                      style.visualDna.composition,
                      `Recommended framing & params: ${style.prompts.mjFlags}`
                    )}
                  </div>
                </div>
                <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] p-3">
                  <div className="font-semibold text-stone-400 mb-1">{t.modalDnaTypography}</div>
                  <div className="leading-relaxed text-stone-800 dark:text-stone-200">
                    {getStyleCuratorialText(
                      style.visualDna.typography,
                      `UI Font family: ${style.uiTokens.font.toUpperCase()} · Radius: ${style.uiTokens.radius} · Border: ${style.uiTokens.border}`
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Practical Usage Guide (Chinese native detail) */}
            {isChinese && (
              <div>
                <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                  {t.modalUsageTitle}
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2.5 rounded-lg bg-white dark:bg-[#191816] border border-stone-200 dark:border-stone-800 p-2.5">
                    <Film className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
                    <div>
                      <span className="font-semibold">{t.modalUseVideo}</span>
                      <span className="text-stone-600 dark:text-stone-300">
                        {getStyleCuratorialText(style.useCases.video, '')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-lg bg-white dark:bg-[#191816] border border-stone-200 dark:border-stone-800 p-2.5">
                    <ImageIcon className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                    <div>
                      <span className="font-semibold">{t.modalUseImage}</span>
                      <span className="text-stone-600 dark:text-stone-300">
                        {getStyleCuratorialText(style.useCases.image, '')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-lg bg-white dark:bg-[#191816] border border-stone-200 dark:border-stone-800 p-2.5">
                    <Layout className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                    <div>
                      <span className="font-semibold">{t.modalUseWeb}</span>
                      <span className="text-stone-600 dark:text-stone-300">
                        {getStyleCuratorialText(style.useCases.webUi, '')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 p-2.5">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                    <div>
                      <span className="font-semibold text-rose-700 dark:text-rose-400">
                        {t.modalUseAvoid}
                      </span>
                      <span className="text-rose-900/80 dark:text-rose-200/80">
                        {getStyleCuratorialText(style.useCases.avoid, '')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pro 4-Track Interactive Prompt Studio */}
            <div className="rounded-2xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#191816] overflow-hidden shadow-sm">
              {/* Studio Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 dark:border-stone-800 bg-stone-100/80 dark:bg-stone-900/90 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800 dark:text-stone-100">
                  <Wand2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  {t.studioTitle}
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                    {t.studioBadge}
                  </span>
                </div>

                {/* Language Switcher for Image & Video */}
                {(promptTab === 'image' || promptTab === 'video') && (
                  <div className="inline-flex items-center rounded-lg border border-stone-300/80 dark:border-stone-700 bg-white dark:bg-stone-950 p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPromptLang('en')}
                      className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                        promptLang === 'en'
                          ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black'
                          : 'text-stone-500 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {t.studioLangEn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPromptLang('zh')}
                      className={`rounded-md px-2 py-0.5 font-semibold transition-colors ${
                        promptLang === 'zh'
                          ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black'
                          : 'text-stone-500 hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {t.studioLangZh}
                    </button>
                  </div>
                )}
              </div>

              {/* 4 Track Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 dark:border-stone-800 px-3 py-2 bg-[#FAF8F4]/70 dark:bg-[#141312]">
                <div className="flex flex-wrap items-center gap-1">
                  {[
                    { id: 'image' as const, label: t.studioTabImage, icon: ImageIcon },
                    { id: 'video' as const, label: t.studioTabVideo, icon: Film },
                    { id: 'ui' as const, label: t.studioTabUi, icon: Layout },
                    { id: 'css' as const, label: t.studioTabCss, icon: Code2 },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = promptTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPromptTab(tab.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black shadow-sm'
                            : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/70 dark:hover:bg-stone-800'
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => copyText(`prompt-${promptTab}-${promptLang}`, activePrompt)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-black px-3 py-1 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  {copiedKey === `prompt-${promptTab}-${promptLang}` ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> {t.studioCopiedFull}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> {t.studioCopy}
                    </>
                  )}
                </button>
              </div>

              {/* Interactive Live Subject / Product Injector */}
              {promptTab !== 'css' && (
                <div className="border-b border-stone-200/80 dark:border-stone-800 px-3.5 py-2.5 bg-amber-50/40 dark:bg-amber-950/10 space-y-2">
                  {promptTab === 'ui' ? (
                    <>
                      <div className="flex items-center gap-2">
                        <span className="shrink-0 text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                          {t.studioProductLabel}
                        </span>
                        <input
                          type="text"
                          value={customProduct}
                          onChange={(e) => setCustomProduct(e.target.value)}
                          placeholder={t.studioProductPlaceholder}
                          className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-2.5 py-1 text-xs focus:border-amber-600 focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-stone-400">{t.studioQuickSwap}</span>
                        {productPresets.map((prod) => (
                          <button
                            key={prod}
                            type="button"
                            onClick={() => setCustomProduct(prod)}
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              activeProduct === prod
                                ? 'border-amber-600 bg-amber-600 text-white'
                                : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:border-amber-500'
                            }`}
                          >
                            {prod}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <span className="shrink-0 text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                          {t.studioSubjectLabel}
                        </span>
                        <input
                          type="text"
                          value={customSubject}
                          onChange={(e) => setCustomSubject(e.target.value)}
                          placeholder={t.studioSubjectPlaceholder}
                          className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 px-2.5 py-1 text-xs focus:border-amber-600 focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-stone-400">{t.studioTrySubject}</span>
                        {SUBJECT_PRESETS.map((preset, idx) => (
                          <button
                            key={preset.labelEn}
                            type="button"
                            onClick={() => {
                              setCustomSubject('');
                              setSelectedPresetIdx(idx);
                            }}
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                              !customSubject.trim() && selectedPresetIdx === idx
                                ? 'border-amber-600 bg-amber-600 text-white'
                                : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:border-amber-500'
                            }`}
                          >
                            {isChinese ? preset.labelZh : preset.labelEn}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Prompt Body */}
              <pre
                dir="ltr"
                className="whitespace-pre-wrap break-words p-4 font-mono text-[11.5px] leading-relaxed text-stone-800 dark:text-stone-200 max-h-72 overflow-y-auto bg-white dark:bg-[#191816]"
              >
                {activePrompt}
              </pre>

              {/* Extra Pro Tools Strip: Negative Prompt + Pure Style DNA Copy (Image Tab) */}
              {promptTab === 'image' && (
                <div className="border-t border-stone-200 dark:border-stone-800 bg-stone-50/90 dark:bg-stone-950/70 px-3.5 py-2.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 text-[11px] leading-relaxed">
                      <span className="inline-flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400 me-1.5">
                        <ShieldAlert className="h-3 w-3" /> {t.studioNegativeLabel}
                      </span>
                      <span dir="ltr" className="font-mono text-stone-600 dark:text-stone-400">
                        {style.prompts.negative}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText('negative', style.prompts.negative)}
                      className="shrink-0 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2 py-0.5 text-[10px] font-semibold hover:border-stone-900 dark:hover:border-stone-400"
                    >
                      {copiedKey === 'negative' ? `✓ ${t.copiedBtn}` : t.studioCopyNegative}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-stone-200/70 dark:border-stone-800/80 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-stone-500 dark:text-stone-400">
                      <Sparkles className="h-3 w-3 text-amber-600" />
                      {t.studioPureDnaHint}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('pure-dna', style.prompts.imageStyleDna)}
                      className="shrink-0 rounded-md border border-amber-600/40 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100"
                    >
                      {copiedKey === 'pure-dna' ? t.studioCopiedPureDna : t.studioCopyPureDna}
                    </button>
                  </div>
                </div>
              )}

              {/* Tip footer for UI Prompt */}
              {promptTab === 'ui' && (
                <div className="border-t border-stone-200 dark:border-stone-800 bg-stone-50/90 dark:bg-stone-950/70 px-3.5 py-2 text-[11px] text-stone-500 dark:text-stone-400">
                  {t.studioUiTip}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
