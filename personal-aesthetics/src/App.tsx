import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CalendarCheck2,
  Compass,
  ExternalLink,
  Layers,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { CoreLawsView } from './components/CoreLawsView';
import { LifeSeriesView } from './components/LifeSeriesView';
import { LifeDomainsView } from './components/LifeDomainsView';
import { StyleQuizView } from './components/StyleQuizView';
import { TrainingLabView } from './components/TrainingLabView';
import { LIFE_SERIES } from './data/lifeSeries';

type ActiveTab = 'core' | 'series' | 'domains' | 'quiz' | 'plan';

const PRIMARY_STORAGE_KEY = 'personal-aesthetics-os-primary-series';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('core');
  const [primarySeriesId, setPrimarySeriesId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PRIMARY_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [seriesJumpId, setSeriesJumpId] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleSetPrimary = (id: string) => {
    setPrimarySeriesId(id);
    try {
      localStorage.setItem(PRIMARY_STORAGE_KEY, id);
    } catch {
      // ignore
    }
  };

  const handleApplyFromQuiz = (id: string) => {
    handleSetPrimary(id);
    setSeriesJumpId(id);
    setActiveTab('series');
  };

  const primarySeries = LIFE_SERIES.find((s) => s.id === primarySeriesId) || null;

  const navItems: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'core', label: '美的核心', icon: Sparkles },
    { id: 'series', label: '八大系列', icon: Layers },
    { id: 'domains', label: '六维实战', icon: BookOpen },
    { id: 'quiz', label: '风格诊断', icon: Compass },
    { id: 'plan', label: '30天修炼', icon: CalendarCheck2 },
  ];

  return (
    <div className="min-h-screen paper-grain bg-[#F7F5F0] text-[#1A1917] dark:bg-[#11100F] dark:text-[#F3EFE8] transition-colors duration-300">
      {/* Top Curatorial Header */}
      <header className="sticky top-0 z-30 border-b border-stone-300/70 dark:border-stone-800 bg-[#F7F5F0]/90 dark:bg-[#11100F]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 dark:bg-amber-400 text-white dark:text-black font-serif text-lg font-bold shadow-sm">
              格
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-lg sm:text-xl font-bold tracking-tight leading-none">
                  格物致美
                </h1>
                <span className="hidden sm:inline-block rounded-full border border-stone-300 dark:border-stone-700 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:text-stone-300">
                  PERSONAL AESTHETICS OS
                </span>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 hidden xl:block whitespace-nowrap">
                个人生活审美系统 · 美的底层核心 × 八大风格系列 × 面容 / 穿衣 / 配饰 / 房屋实战
              </p>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav className="hidden md:flex shrink-0 items-center rounded-xl bg-stone-200/75 dark:bg-stone-800/80 p-1">
            {navItems.map((tab) => {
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

          {/* Right Utilities */}
          <div className="flex shrink-0 items-center gap-2">
            {primarySeries ? (
              <button
                type="button"
                onClick={() => {
                  setSeriesJumpId(primarySeries.id);
                  setActiveTab('series');
                }}
                className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-amber-600/40 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 transition-colors"
                title="查看你已锁定的个人主风格"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                  style={{ backgroundColor: primarySeries.palette[2] }}
                />
                主风格：{primarySeries.nameZh.slice(0, 6)}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('quiz')}
                className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-amber-600/40 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 transition-colors"
              >
                <Compass className="h-3.5 w-3.5 shrink-0" /> 测测我的风格
              </button>
            )}

            <a
              href="http://127.0.0.1:5173/"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2.5 py-1.5 text-[11px] font-semibold text-stone-600 dark:text-stone-300 hover:border-stone-900 transition-colors"
              title="在新标签页打开 350 风格视觉图谱"
            >
              350 风格图谱 <ExternalLink className="h-3 w-3 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-2 text-stone-700 dark:text-stone-200 hover:border-stone-900 dark:hover:border-stone-400 transition-colors"
              aria-label="切换明暗模式"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex md:hidden items-center justify-around border-t border-stone-200 dark:border-stone-800 px-2 py-1.5 text-xs">
          {navItems.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-2 py-1 font-semibold ${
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
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-7 sm:py-9">
        {activeTab === 'core' && <CoreLawsView />}
        {activeTab === 'series' && (
          <LifeSeriesView
            key={seriesJumpId || 'default'}
            primarySeriesId={primarySeriesId}
            onSetPrimarySeries={handleSetPrimary}
            initialSelectedId={seriesJumpId}
          />
        )}
        {activeTab === 'domains' && <LifeDomainsView />}
        {activeTab === 'quiz' && <StyleQuizView onApplySeries={handleApplyFromQuiz} />}
        {activeTab === 'plan' && <TrainingLabView />}
      </main>

      <footer className="border-t border-stone-200/80 dark:border-stone-800 py-6 text-center text-xs text-stone-500">
        格物致美 · Personal Aesthetics OS — 美是相通的底层秩序，也是忠于自我的个性表达。
      </footer>
    </div>
  );
}
