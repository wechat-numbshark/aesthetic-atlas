import React, { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Cpu,
  Clock,
  Grid,
  Layout,
  Moon,
  Play,
  Scale,
  Search,
  Sparkles,
  Sun,
  SlidersHorizontal,
} from 'lucide-react';
import catalogJson from './data/styles.json';
import { CatalogData, ScenarioTag, StyleCategoryId, StyleEntry } from './types/style';
import { StyleMotionArtwork } from './components/StyleMotionArtwork';
import { LiveUiPreview } from './components/LiveUiPreview';
import { TimelineView } from './components/TimelineView';
import { CompareWorkbench } from './components/CompareWorkbench';
import { StyleDetailModal } from './components/StyleDetailModal';
import { BatchGuideModal } from './components/BatchGuideModal';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useI18n } from './i18n/I18nContext';

const catalog = catalogJson as unknown as CatalogData;

type ActiveTab = 'atlas' | 'timeline' | 'advisor' | 'compare';

export default function App() {
  const {
    t,
    isChinese,
    getCategoryName,
    getCategoryDesc,
    getScenarioMeta,
    getSubCategoryName,
    getStyleTitle,
    getStyleTagline,
    getStyleYearLabel,
    getStyleOrigin,
    getStyleCuratorialText,
  } = useI18n();

  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('atlas');
  const [selectedCategory, setSelectedCategory] = useState<StyleCategoryId | 'all'>('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [selectedScenario, setSelectedScenario] = useState<ScenarioTag>('brand-web');
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'flagship' | 'hasImage'>('all');
  const [cardDisplay, setCardDisplay] = useState<'artwork' | 'ui'>('artwork');
  const [alwaysAnimate, setAlwaysAnimate] = useState(false);
  const [activeStyle, setActiveStyle] = useState<StyleEntry | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([
    'roman-classical',
    'rococo',
    'crochet-yarn',
    'ghibli-cel',
  ]);
  const [batchModalOpen, setBatchModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const depthCount = useMemo(() => catalog.styles.filter((s) => s.hasDepth).length, []);
  const videoCount = useMemo(() => catalog.styles.filter((s) => s.hasVideo).length, []);
  const imageCount = useMemo(() => catalog.styles.filter((s) => s.hasImage).length, []);

  // Subcategories available for active category
  const subCategories = useMemo(() => {
    const list =
      selectedCategory === 'all'
        ? catalog.styles
        : catalog.styles.filter((s) => s.category === selectedCategory);
    return Array.from(new Set(list.map((s) => s.subCategory)));
  }, [selectedCategory]);

  // Filtered styles for Atlas Grid (searches across Chinese, English, and active localized title)
  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.styles
      .filter((s) => {
        if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
        if (selectedSubCategory !== 'all' && s.subCategory !== selectedSubCategory) return false;
        if (filterMode === 'flagship' && !s.flagship) return false;
        if (filterMode === 'hasImage' && !s.hasImage) return false;
        if (!q) return true;
        const localizedTitle = getStyleTitle(s).primary.toLowerCase();
        const localizedSub = getSubCategoryName(s.subCategory).toLowerCase();
        return (
          localizedTitle.includes(q) ||
          localizedSub.includes(q) ||
          s.nameZh.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q) ||
          s.prompts.imageStyleDna.toLowerCase().includes(q) ||
          s.subCategory.toLowerCase().includes(q) ||
          s.origin.toLowerCase().includes(q) ||
          s.masters.some((m) => m.toLowerCase().includes(q)) ||
          s.visualDna.texture.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.hasImage !== b.hasImage) return a.hasImage ? -1 : 1;
        if (a.flagship !== b.flagship) return a.flagship ? -1 : 1;
        return a.yearStart - b.yearStart;
      });
  }, [selectedCategory, selectedSubCategory, filterMode, query, getStyleTitle, getSubCategoryName]);

  // Advisor recommended styles for chosen goal scenario
  const advisorStyles = useMemo(() => {
    return catalog.styles
      .filter((s) => s.useCases.scenarios.includes(selectedScenario))
      .sort((a, b) => {
        if (a.hasImage !== b.hasImage) return a.hasImage ? -1 : 1;
        if (a.flagship !== b.flagship) return a.flagship ? -1 : 1;
        return b.yearStart - a.yearStart;
      });
  }, [selectedScenario]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const categoryMap = useMemo(() => new Map(catalog.categories.map((c) => [c.id, c])), []);
  const activeScenarioMeta = getScenarioMeta(selectedScenario);

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#181715] dark:bg-[#11100F] dark:text-[#F2EFE9] transition-colors duration-300">
      {/* Top Curatorial Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-300/70 dark:border-stone-800 bg-[#F6F4EF]/90 dark:bg-[#11100F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-3 px-4 sm:px-6 h-[68px]">
          {/* Brand Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-900 dark:bg-amber-400 text-white dark:text-black font-serif text-lg font-bold shadow-sm">
              {t.brandChar}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-lg sm:text-xl font-bold tracking-tight leading-none whitespace-nowrap">
                  Aesthetic Atlas
                </h1>
                <span className="hidden sm:inline-block shrink-0 rounded-full border border-stone-300 dark:border-stone-700 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:text-stone-300">
                  {catalog.totalCount} STYLES
                </span>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 hidden xl:block truncate">
                {t.siteSubtitle}
              </p>
            </div>
          </div>

          {/* Main Mode Tabs */}
          <nav className="hidden md:flex shrink-0 items-center rounded-xl bg-stone-200/75 dark:bg-stone-800/80 p-1">
            {[
              { id: 'atlas' as const, label: t.navAtlas, icon: Grid },
              { id: 'timeline' as const, label: t.navTimeline, icon: Clock },
              { id: 'advisor' as const, label: t.navAdvisor, icon: Compass },
              { id: 'compare' as const, label: `${t.navCompare} (${compareIds.length})`, icon: Scale },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-white shadow-sm'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setBatchModalOpen(true)}
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-amber-600/40 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/50 transition-colors"
            >
              <Cpu className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden lg:inline">{t.badgeGenerated}</span>
              <span className="font-mono" dir="ltr">
                {imageCount}/{catalog.totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setAlwaysAnimate((v) => !v)}
              className={`hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                alwaysAnimate
                  ? 'border-indigo-500 bg-indigo-600 text-white'
                  : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300'
              }`}
            >
              <Play className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">{alwaysAnimate ? t.motionOn : t.motionHover}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-2 text-stone-700 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-400 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="flex md:hidden items-center justify-around border-t border-stone-200 dark:border-stone-800 px-2 py-1.5 text-xs">
          {[
            { id: 'atlas' as const, label: t.navAtlas },
            { id: 'timeline' as const, label: t.navTimeline },
            { id: 'advisor' as const, label: t.navAdvisor },
            { id: 'compare' as const, label: `${t.navCompare}(${compareIds.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-2 py-1 font-semibold whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black'
                  : 'text-stone-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1520px] px-4 sm:px-6 py-6 sm:py-8">
        {/* Curatorial Intro Banner (Atlas Mode) */}
        {activeTab === 'atlas' && (
          <section className="mb-8 rounded-2xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#181715] p-5 sm:p-7 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  {t.heroPill}
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                  {t.heroHeadlinePrefix}
                  <span className="text-amber-700 dark:text-amber-400">{catalog.totalCount}</span>
                  {t.heroHeadlineSuffix}
                </h2>
                <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {t.benchmarkLabel}
                  <strong>{t.benchmarkScene}</strong> {t.heroDesc}
                </p>
              </div>

              {/* Search & Quick Mode Controls */}
              <div className="lg:col-span-5 space-y-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F4] dark:bg-[#11100F] ps-10 pe-4 py-2.5 text-sm focus:border-stone-900 dark:focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center rounded-lg border border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#11100F] p-0.5 text-xs">
                    {[
                      { id: 'all' as const, label: `${t.filterAll} (${catalog.totalCount})` },
                      { id: 'hasImage' as const, label: `${t.filterHasImage} (${imageCount})` },
                      { id: 'flagship' as const, label: t.filterFlagship },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFilterMode(opt.id)}
                        className={`rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                          filterMode === opt.id
                            ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black'
                            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Toggle Card View between Benchmark Artwork & Live CSS UI Preview */}
                  <div className="inline-flex items-center rounded-lg border border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#11100F] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setCardDisplay('artwork')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                        cardDisplay === 'artwork'
                          ? 'bg-stone-900 text-white dark:bg-white dark:text-black'
                          : 'text-stone-500'
                      }`}
                    >
                      {t.viewArtwork}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardDisplay('ui')}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                        cardDisplay === 'ui'
                          ? 'bg-stone-900 text-white dark:bg-white dark:text-black'
                          : 'text-stone-500'
                      }`}
                    >
                      <Layout className="h-3 w-3" /> {t.viewUi}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Pillar Category Filter Bar */}
            <div className="mt-6 pt-5 border-t border-stone-200/80 dark:border-stone-800 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubCategory('all');
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all border ${
                    selectedCategory === 'all'
                      ? 'bg-stone-900 text-white border-stone-900 dark:bg-amber-400 dark:text-black dark:border-amber-400'
                      : 'bg-transparent border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-900'
                  }`}
                >
                  {t.allCategories} · {catalog.totalCount}
                </button>
                {catalog.categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  const count = catalog.styles.filter((s) => s.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setSelectedSubCategory('all');
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-stone-900 text-white border-stone-900 dark:bg-white dark:text-black dark:border-white'
                          : 'bg-transparent border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-900'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: cat.accent }}
                      />
                      <span>{getCategoryName(cat.id)}</span>
                      <span className="opacity-60 font-mono text-[10px]">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Sub-category filter chips */}
              {selectedCategory !== 'all' && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-stone-400 me-1" />
                  <button
                    type="button"
                    onClick={() => setSelectedSubCategory('all')}
                    className={`rounded-md px-2.5 py-0.5 text-[11px] font-medium ${
                      selectedSubCategory === 'all'
                        ? 'bg-stone-800 text-white dark:bg-stone-200 dark:text-black'
                        : 'bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    {t.allSubCategories}
                  </button>
                  {subCategories.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSelectedSubCategory(sub)}
                      className={`rounded-md px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                        selectedSubCategory === sub
                          ? 'bg-stone-800 text-white dark:bg-stone-200 dark:text-black'
                          : 'bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                      }`}
                    >
                      {getSubCategoryName(sub)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* VIEW 1: ATLAS GALLERY GRID */}
        {activeTab === 'atlas' && (
          <>
            <div className="mb-4 flex items-center justify-between gap-3 text-xs text-stone-500">
              <span>
                {t.matchedPrefix}
                <strong className="text-stone-900 dark:text-white">{filteredStyles.length}</strong>
                {t.matchedSuffix}
                {selectedCategory !== 'all' && ` · ${getCategoryDesc(selectedCategory)}`}
              </span>
              <span className="hidden sm:inline">{t.cardHint}</span>
            </div>

            {filteredStyles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-16 text-center">
                <p className="text-stone-500">{t.emptyResult}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredStyles.map((style) => {
                  const cat = categoryMap.get(style.category);
                  const isCompared = compareIds.includes(style.id);
                  const titleObj = getStyleTitle(style);

                  return (
                    <article
                      key={style.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#191816] shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    >
                      {cardDisplay === 'artwork' ? (
                        <button
                          type="button"
                          onClick={() => setActiveStyle(style)}
                          className="text-start focus:outline-none"
                        >
                          <StyleMotionArtwork
                            style={style}
                            alwaysAnimate={alwaysAnimate}
                            aspectClass="aspect-[4/3]"
                          />
                        </button>
                      ) : (
                        <div className="p-2.5 bg-stone-100/70 dark:bg-stone-900/60">
                          <LiveUiPreview style={style} compact={true} />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col p-4">
                        <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px]">
                          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 truncate">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: cat?.accent || '#888' }}
                            />
                            <span className="truncate">{getSubCategoryName(style.subCategory)}</span>
                          </span>
                          <span className="font-mono text-stone-400 shrink-0 truncate max-w-[42%]">
                            {getStyleOrigin(style)}
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveStyle(style)}
                            className="text-start min-w-0"
                          >
                            <h3
                              dir="auto"
                              className="truncate font-serif text-base font-bold leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors"
                            >
                              {titleObj.primary}
                            </h3>
                            <p dir="auto" className="truncate font-mono text-[11px] text-stone-400">
                              {titleObj.secondary}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleCompare(style.id)}
                            className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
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

                        {/* Palette Mini-Dots & Detail CTA */}
                        <div className="mt-auto pt-3.5 flex items-center justify-between border-t border-stone-100 dark:border-stone-800/80">
                          <div className="flex items-center gap-1">
                            {style.palette.map((hex, i) => (
                              <span
                                key={i}
                                title={hex}
                                className="h-3.5 w-3.5 rounded-full border border-black/10 dark:border-white/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveStyle(style)}
                            className="text-xs font-semibold text-stone-800 dark:text-stone-200 hover:text-amber-700 dark:hover:text-amber-400"
                          >
                            {t.openDetailsCta}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* VIEW 2: ART HISTORY & EVOLUTION TIMELINE */}
        {activeTab === 'timeline' && (
          <TimelineView
            eras={catalog.eras}
            styles={catalog.styles}
            onSelectStyle={setActiveStyle}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            alwaysAnimate={alwaysAnimate}
          />
        )}

        {/* VIEW 3: SCENARIO ADVISOR */}
        {activeTab === 'advisor' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-5 sm:p-6">
              <h2 className="font-serif text-2xl font-bold">{t.advisorTitle}</h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{t.advisorDesc}</p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {catalog.scenarios.map((sc) => {
                  const active = selectedScenario === sc.id;
                  const meta = getScenarioMeta(sc.id);
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedScenario(sc.id)}
                      className={`text-start rounded-xl border p-3.5 transition-all ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-white ring-2 ring-amber-500/40 dark:border-amber-400 dark:bg-amber-400 dark:text-black shadow-md'
                          : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] text-stone-900 dark:text-stone-100 hover:border-stone-500'
                      }`}
                    >
                      <div className="font-bold text-sm">{meta.name}</div>
                      <div
                        className={`mt-1 text-[11px] leading-snug ${
                          active ? 'opacity-85' : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {meta.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-bold">
                  {t.advisorRecommendPrefix}
                  {activeScenarioMeta.name}
                  {t.advisorRecommendMid}
                  {advisorStyles.length}
                  {t.advisorRecommendSuffix}
                </h3>
                <span className="text-xs text-stone-500">{activeScenarioMeta.hint}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {advisorStyles.slice(0, 36).map((style) => {
                  const titleObj = getStyleTitle(style);
                  return (
                    <div
                      key={style.id}
                      className="overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] shadow-sm hover:shadow-lg transition-all flex flex-col"
                    >
                      <div className="border-b border-stone-100 dark:border-stone-800">
                        <button
                          type="button"
                          onClick={() => setActiveStyle(style)}
                          className="block w-full text-start focus:outline-none"
                        >
                          <StyleMotionArtwork
                            style={style}
                            alwaysAnimate={alwaysAnimate}
                            aspectClass="aspect-[16/10]"
                            showBadges={true}
                          />
                        </button>
                        <div className="p-2.5 bg-stone-50/90 dark:bg-stone-950/80 border-t border-stone-100 dark:border-stone-800">
                          <LiveUiPreview style={style} compact={true} />
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveStyle(style)}
                            className="text-start min-w-0"
                          >
                            <h4 className="truncate font-serif text-base font-bold hover:text-amber-700 dark:hover:text-amber-400">
                              {titleObj.primary}
                            </h4>
                            <div className="truncate font-mono text-[11px] text-stone-400">
                              {titleObj.secondary} · {getStyleYearLabel(style)}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCompare(style.id)}
                            className="shrink-0 whitespace-nowrap rounded-md border border-stone-200 dark:border-stone-700 px-2 py-1 text-[11px] font-medium hover:border-stone-900"
                          >
                            {compareIds.includes(style.id) ? t.compared : t.addCompare}
                          </button>
                        </div>
                        {isChinese ? (
                          <>
                            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                              <strong>{t.advisorWebLabel}</strong>
                              {getStyleCuratorialText(style.useCases.webUi, '')}
                            </p>
                            <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                              <strong>{t.advisorVideoLabel}</strong>
                              {getStyleCuratorialText(style.useCases.video, '')}
                            </p>
                          </>
                        ) : (
                          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                            {getStyleTagline(style)}
                          </p>
                        )}
                        <div className="pt-2 mt-auto flex justify-end">
                          <button
                            type="button"
                            onClick={() => setActiveStyle(style)}
                            className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                          >
                            {t.advisorOpenCta}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: SIDE-BY-SIDE COMPARE WORKBENCH */}
        {activeTab === 'compare' && (
          <CompareWorkbench
            allStyles={catalog.styles}
            compareIds={compareIds}
            onSetCompareIds={setCompareIds}
            onSelectStyle={setActiveStyle}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-stone-200/90 dark:border-stone-800 bg-white/70 dark:bg-stone-950/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600 dark:text-stone-400">
          <div className="space-y-1">
            <div className="font-semibold text-stone-900 dark:text-stone-100">
              Aesthetic Atlas · Open Source by Neo (<a href="https://buildwithneo.cn/" target="_blank" rel="noreferrer" className="underline hover:text-amber-700 dark:hover:text-amber-400">buildwithneo.cn</a>)
            </div>
            <div>
              350 Visual &amp; UI Styles · 350 2.5D Depth Maps · 12 Languages (incl. Arabic RTL) · 4-Track Prompt Engine
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://github.com/wechat-numbshark/aesthetic-atlas"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 px-3 py-1.5 font-medium hover:opacity-90 transition"
            >
              ★ Star on GitHub
            </a>
            <a
              href="https://buildwithneo.cn/#contact"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-medium hover:border-stone-900 dark:hover:border-stone-300 transition"
            >
              Collaborate / Sponsor
            </a>
            <a
              href="https://tact-works.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-medium hover:border-stone-900 dark:hover:border-stone-300 transition"
            >
              Tact Works (JP)
            </a>
            <a
              href="https://x.com/WakeAlen"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-medium hover:border-stone-900 dark:hover:border-stone-300 transition"
            >
              @WakeAlen
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <StyleDetailModal
        style={activeStyle}
        allStyles={catalog.styles}
        onClose={() => setActiveStyle(null)}
        onSelectStyle={(s) => setActiveStyle(s)}
        isCompared={activeStyle ? compareIds.includes(activeStyle.id) : false}
        onToggleCompare={toggleCompare}
      />

      <BatchGuideModal
        open={batchModalOpen}
        onClose={() => setBatchModalOpen(false)}
        totalCount={catalog.totalCount}
        imageCount={imageCount}
        depthCount={depthCount}
        videoCount={videoCount}
      />
    </div>
  );
}
