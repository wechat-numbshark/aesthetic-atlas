import React, { useState } from 'react';
import {
  AlertTriangle,
  Home,
  ShieldAlert,
  Shirt,
  Sparkles,
  User,
  Watch,
  Wind,
  Zap,
} from 'lucide-react';
import { LIFE_DOMAINS, LifeDomain } from '../data/lifeDomains';

const DOMAIN_ICONS: Record<LifeDomain['id'], React.ElementType> = {
  face: User,
  wardrobe: Shirt,
  accessories: Watch,
  presence: Wind,
  home: Home,
  antislop: ShieldAlert,
};

export const LifeDomainsView: React.FC = () => {
  const [activeId, setActiveId] = useState<LifeDomain['id']>('face');
  const domain = LIFE_DOMAINS.find((d) => d.id === activeId) || LIFE_DOMAINS[0];

  const costBadgeStyle = (cost: string) => {
    if (cost === '零成本') {
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
    }
    if (cost === '低预算') {
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
    }
    return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300';
  };

  return (
    <div className="space-y-8">
      {/* Domain Selector Strip */}
      <section className="rounded-3xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#171615] p-6 sm:p-8 shadow-sm">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            个人生活六大实战领域 · 可直接照做的美学公式
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            从脸到脚、从细节到房间，逐个击破审美痛点
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            挑一个你现在最想立刻升级的领域，按里面的实操公式与“极速升级清单”一步步执行，两周内肉眼可见蜕变。
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {LIFE_DOMAINS.map((d) => {
            const Icon = DOMAIN_ICONS[d.id];
            const active = d.id === domain.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveId(d.id)}
                className={`flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-black shadow-md'
                    : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] hover:border-stone-500'
                }`}
              >
                <Icon className="h-4 w-4" />
                <div>
                  <div className="font-bold text-xs leading-snug">{d.nameZh}</div>
                  <div className={`text-[10px] font-mono mt-0.5 ${active ? 'opacity-75' : 'text-stone-400'}`}>
                    {d.nameEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Domain Playbook */}
      <section className="space-y-6">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-5 sm:p-6">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-800 dark:text-amber-400 font-bold">
            {domain.nameEn}
          </div>
          <h3 className="mt-1 font-serif text-2xl font-bold">{domain.nameZh}</h3>
          <p className="mt-1.5 text-sm font-medium text-stone-800 dark:text-stone-100">
            “{domain.coreMotto}”
          </p>
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">{domain.subtitle}</p>
        </div>

        {/* 4 Core Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {domain.rules.map((rule) => (
            <article
              key={rule.title}
              className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-5 sm:p-6 shadow-sm space-y-3"
            >
              <h4 className="font-serif text-lg font-bold">{rule.title}</h4>
              <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] border border-stone-200/80 dark:border-stone-800 p-3.5 text-xs leading-relaxed text-stone-800 dark:text-stone-200">
                <strong className="text-amber-800 dark:text-amber-400">核心公式：</strong>
                {rule.formula}
              </div>
              <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                <strong>为什么有效：</strong>
                {rule.why}
              </p>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-500/20 px-3.5 py-2.5 text-xs text-emerald-950 dark:text-emerald-200">
                <strong>马上照做：</strong>
                {rule.action}
              </div>
            </article>
          ))}
        </div>

        {/* High-ROI Upgrades + Pitfalls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2 font-serif text-lg font-bold">
              <Zap className="h-5 w-5 text-amber-600" /> 性价比最高的 3 个极速升级动作
            </div>
            <div className="space-y-2.5">
              {domain.quickUpgrades.map((u, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 rounded-xl border border-stone-200/70 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] p-3.5"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-stone-900 dark:text-stone-100">
                      {u.item}
                    </div>
                    <div className="text-xs text-stone-600 dark:text-stone-400">{u.impact}</div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${costBadgeStyle(
                      u.cost
                    )}`}
                  >
                    {u.cost}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 font-serif text-lg font-bold text-rose-700 dark:text-rose-400">
              <AlertTriangle className="h-5 w-5" /> 本领域最常见的显土雷区
            </div>
            <ul className="space-y-2.5 text-xs text-rose-950/85 dark:text-rose-200/90">
              {domain.pitfalls.map((p, idx) => (
                <li
                  key={idx}
                  className="rounded-xl bg-white/85 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-900/40 p-3 leading-relaxed"
                >
                  ✗ {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
