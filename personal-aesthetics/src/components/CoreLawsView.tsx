import React, { useState } from 'react';
import {
  CheckCircle2,
  Home,
  Lamp,
  Shirt,
  Sparkles,
  User,
  Watch,
  XCircle,
} from 'lucide-react';
import { COLOR_SANDBOX_PRESETS, CORE_LAWS, CoreLaw } from '../data/coreLaws';

const VisualComparisonDiagram: React.FC<{ type: CoreLaw['visualDemoType'] }> = ({ type }) => {
  if (type === 'proportion') {
    return (
      <div className="grid grid-cols-2 gap-3 text-[11px]">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> 3:7 比例 + 35% 留白
          </div>
          <div className="flex h-20 items-end gap-2 rounded-lg bg-[#FAF8F4] dark:bg-stone-900 p-2.5 border border-stone-200 dark:border-stone-800">
            <div className="w-[30%] h-full flex flex-col gap-1">
              <div className="h-[32%] rounded bg-stone-800 dark:bg-stone-300" />
              <div className="h-[68%] rounded bg-amber-700/80 dark:bg-amber-400/80" />
            </div>
            <div className="flex-1 h-full rounded border border-dashed border-stone-300 dark:border-stone-700 flex items-center justify-center text-[10px] text-stone-400">
              呼吸留白区
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-3.5 w-3.5" /> 五五分 + 塞满窒息
          </div>
          <div className="grid grid-cols-4 gap-1 h-20 rounded-lg bg-[#FAF8F4] dark:bg-stone-900 p-1.5 border border-stone-200 dark:border-stone-800">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="rounded bg-stone-400/70 dark:bg-stone-600"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'color-ratio') {
    return (
      <div className="grid grid-cols-2 gap-3 text-[11px]">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> 60% 主底 + 30% 辅 + 10% 亮
          </div>
          <div className="flex h-12 overflow-hidden rounded-lg border border-black/10">
            <div className="w-[60%] bg-[#EFECE6]" title="60% 基底" />
            <div className="w-[30%] bg-[#8C6D52]" title="30% 层次" />
            <div className="w-[10%] bg-[#6E2623]" title="10% 点睛" />
          </div>
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-3.5 w-3.5" /> 均等面积互相抢戏
          </div>
          <div className="flex h-12 overflow-hidden rounded-lg border border-black/10">
            <div className="w-1/5 bg-[#FF3B8D]" />
            <div className="w-1/5 bg-[#1D8BFF]" />
            <div className="w-1/5 bg-[#FFD600]" />
            <div className="w-1/5 bg-[#22C55E]" />
            <div className="w-1/5 bg-[#A855F7]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'material') {
    return (
      <div className="grid grid-cols-2 gap-3 text-[11px]">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> 粗织哑光 × 垂坠微光
          </div>
          <div className="grid grid-cols-3 gap-1.5 h-12">
            <div
              className="rounded-md border border-black/10"
              style={{
                background: 'repeating-linear-gradient(45deg, #DED6C8, #DED6C8 3px, #CFC4B2 3px, #CFC4B2 6px)',
              }}
              title="粗针织/原木肌理"
            />
            <div
              className="rounded-md border border-black/10"
              style={{ background: 'linear-gradient(135deg, #4B433E 0%, #756A62 55%, #3C3531 100%)' }}
              title="哑光垂坠羊毛/真丝"
            />
            <div
              className="rounded-md border border-black/10"
              style={{ background: 'linear-gradient(145deg, #E7D2A2, #B89352)' }}
              title="含蓄拉丝金属点睛"
            />
          </div>
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-3.5 w-3.5" /> 单一反光塑料化纤感
          </div>
          <div
            className="h-12 rounded-md border border-black/10"
            style={{ background: 'linear-gradient(180deg, #E2E8F0 0%, #94A3B8 45%, #F8FAFC 52%, #64748B 100%)' }}
          />
        </div>
      </div>
    );
  }

  if (type === 'silhouette') {
    return (
      <div className="grid grid-cols-2 gap-3 text-[11px]">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> 松紧有度 · 清晰骨架
          </div>
          <div className="flex h-12 items-center justify-around rounded-lg bg-[#FAF8F4] dark:bg-stone-900 px-3">
            <div className="flex flex-col items-center gap-0.5">
              <div className="h-4 w-7 rounded-sm bg-stone-800 dark:bg-stone-200" />
              <div className="h-5 w-4 rounded-sm bg-amber-700 dark:bg-amber-400" />
            </div>
            <span className="text-[10px] text-stone-400">or</span>
            <div className="flex flex-col items-center gap-0.5">
              <div className="h-4 w-4 rounded-sm bg-stone-800 dark:bg-stone-200" />
              <div className="h-5 w-8 rounded-t-sm rounded-b-md bg-amber-700 dark:bg-amber-400" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-3.5 w-3.5" /> 上下皆垮 · 毫无重心
          </div>
          <div className="flex h-12 items-center justify-center rounded-lg bg-[#FAF8F4] dark:bg-stone-900">
            <div className="h-9 w-12 rounded-xl bg-stone-400/70 dark:bg-stone-600" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'lighting') {
    return (
      <div className="grid grid-cols-2 gap-3 text-[11px]">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" /> 2800K 多点位氛围光
          </div>
          <div
            className="h-12 rounded-lg border border-amber-500/20"
            style={{
              background:
                'radial-gradient(circle at 25% 55%, rgba(255,204,128,0.85), transparent 55%), radial-gradient(circle at 80% 35%, rgba(255,183,102,0.55), transparent 50%), #1E1915',
            }}
          />
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3">
          <div className="mb-2 flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-3.5 w-3.5" /> 6500K 医院惨白顶光
          </div>
          <div
            className="h-12 rounded-lg border border-sky-200"
            style={{ background: 'linear-gradient(180deg, #F0F9FF 0%, #DCEBF7 100%)' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 text-[11px]">
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
        <div className="mb-2 flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" /> 洁净留白 · 1 处焦点呼应
        </div>
        <div className="flex h-12 items-center justify-between rounded-lg bg-[#FAF8F4] dark:bg-stone-900 px-4 border border-stone-200 dark:border-stone-800">
          <span className="h-2.5 w-16 rounded-full bg-stone-300 dark:bg-stone-700" />
          <span className="h-4 w-4 rounded-full bg-amber-600 shadow-sm" />
        </div>
      </div>
      <div className="rounded-xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/20 p-3">
        <div className="mb-2 flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
          <XCircle className="h-3.5 w-3.5" /> 满屏杂乱视觉噪声
        </div>
        <div className="flex h-12 flex-wrap items-center justify-around gap-1 rounded-lg bg-[#FAF8F4] dark:bg-stone-900 p-2 border border-stone-200 dark:border-stone-800">
          {['#E11D48', '#2563EB', '#EAB308', '#16A34A', '#9333EA', '#EA580C'].map((c, idx) => (
            <span key={idx} className="h-3 w-5 rounded-sm" style={{ backgroundColor: c }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const CoreLawsView: React.FC = () => {
  const [selectedPresetId, setSelectedPresetId] = useState(COLOR_SANDBOX_PRESETS[0].id);
  const [lightingMode, setLightingMode] = useState<'warm' | 'harsh'>('warm');

  const preset =
    COLOR_SANDBOX_PRESETS.find((p) => p.id === selectedPresetId) || COLOR_SANDBOX_PRESETS[0];

  return (
    <div className="space-y-10">
      {/* Editorial Hero Banner */}
      <section className="rounded-3xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#171615] p-6 sm:p-9 shadow-sm">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            美是相通的 · 跨越面容、穿衣、配饰与房屋的底层规律
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight tracking-tight">
            掌握这 <span className="text-amber-700 dark:text-amber-400">6 条通用美学公理</span>，你就拿到了所有高级感的母钥匙
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400">
            无论古罗马建筑、宋代水墨、巴黎街拍，还是你今天穿的衣服与住的卧室，大脑判断“高级还是廉价”用的其实是完全同一套底层算法。先吃透这 6 条共性核心，再去选适合自己的个性系列，审美会瞬间开窍。
          </p>
        </div>
      </section>

      {/* 6 Core Laws Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CORE_LAWS.map((law) => (
          <article
            key={law.id}
            className="flex flex-col rounded-2xl border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-[#181715] p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                    LAW {law.index}
                  </span>
                  <span className="text-xs font-mono text-stone-400">{law.titleEn}</span>
                </div>
                <h3 className="mt-1 font-serif text-xl font-bold">{law.titleZh}</h3>
              </div>
            </div>

            <p className="mt-2.5 text-sm font-medium text-stone-900 dark:text-stone-100">
              “{law.essence}”
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              {law.whyItWorks}
            </p>

            {/* Visual High vs Low Comparison */}
            <div className="mt-4">
              <VisualComparisonDiagram type={law.visualDemoType} />
              <div className="mt-2 grid grid-cols-2 gap-3 text-[11px] leading-snug text-stone-600 dark:text-stone-400">
                <div>✓ {law.elevatedExample}</div>
                <div>✗ {law.clutteredExample}</div>
              </div>
            </div>

            {/* 4 Life-Domain Mappings */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-stone-100 dark:border-stone-800 pt-4 text-xs">
              <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] p-3">
                <div className="mb-1 inline-flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-200">
                  <User className="h-3.5 w-3.5 text-amber-600" /> 面容妆发
                </div>
                <p className="leading-relaxed text-stone-600 dark:text-stone-400">
                  {law.applications.face}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] p-3">
                <div className="mb-1 inline-flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-200">
                  <Shirt className="h-3.5 w-3.5 text-indigo-500" /> 穿衣廓形
                </div>
                <p className="leading-relaxed text-stone-600 dark:text-stone-400">
                  {law.applications.wardrobe}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] p-3">
                <div className="mb-1 inline-flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-200">
                  <Watch className="h-3.5 w-3.5 text-emerald-600" /> 配饰细节
                </div>
                <p className="leading-relaxed text-stone-600 dark:text-stone-400">
                  {law.applications.accessories}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] p-3">
                <div className="mb-1 inline-flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-200">
                  <Home className="h-3.5 w-3.5 text-rose-500" /> 房屋空间
                </div>
                <p className="leading-relaxed text-stone-600 dark:text-stone-400">
                  {law.applications.home}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-50/70 dark:bg-amber-950/20 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200">
              <strong>每日一问自查：</strong>
              {law.selfCheck}
            </div>
          </article>
        ))}
      </section>

      {/* Interactive Labs Row: 60-30-10 Color Sandbox + Room Lighting Lab */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Lab A: 60-30-10 Interactive Sandbox */}
        <div className="xl:col-span-7 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-6 shadow-sm space-y-5">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              INTERACTIVE LAB 01
            </span>
            <h3 className="mt-1 font-serif text-xl font-bold">
              60-30-10 黄金配色沙盘（同一套色盘同时指导穿衣与房间）
            </h3>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              点选下方 5 套经典高级配色，立刻直观感受 60% 基底色 + 30% 辅助色 + 10% 点睛色带来的秩序美感。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {COLOR_SANDBOX_PRESETS.map((p) => {
              const active = p.id === preset.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPresetId(p.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-stone-900 bg-stone-900 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-black'
                      : 'border-stone-300 dark:border-stone-700 hover:border-stone-900'
                  }`}
                >
                  <span className="flex -space-x-1">
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: p.base60.hex }} />
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: p.secondary30.hex }} />
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: p.accent10.hex }} />
                  </span>
                  {p.name}
                </button>
              );
            })}
          </div>

          {/* Live 60-30-10 Ratio Bar */}
          <div className="overflow-hidden rounded-xl border border-black/10 dark:border-white/10 shadow-inner">
            <div className="flex h-20 text-[11px] font-semibold">
              <div
                className="w-[60%] p-3 flex flex-col justify-between"
                style={{
                  backgroundColor: preset.base60.hex,
                  color: preset.base60.hex === '#1B1C1F' ? '#F4F4F2' : '#1A1917',
                }}
              >
                <span>{preset.base60.label}</span>
                <span className="font-mono text-[10px] opacity-75">{preset.base60.hex}</span>
              </div>
              <div
                className="w-[30%] p-3 flex flex-col justify-between text-white"
                style={{ backgroundColor: preset.secondary30.hex }}
              >
                <span>{preset.secondary30.label}</span>
                <span className="font-mono text-[10px] opacity-80">{preset.secondary30.hex}</span>
              </div>
              <div
                className="w-[10%] p-2 flex flex-col justify-between items-center text-center"
                style={{
                  backgroundColor: preset.accent10.hex,
                  color: preset.accent10.hex === '#D8DFE8' ? '#1A1917' : '#FFFFFF',
                }}
              >
                <span className="text-[10px]">10%</span>
                <span className="font-mono text-[9px] opacity-85">点睛</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] p-3.5 border border-stone-200/70 dark:border-stone-800">
              <div className="font-bold text-stone-800 dark:text-stone-100 mb-1">
                🧥 套用到今日穿搭
              </div>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                {preset.outfitFormula}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#121110] p-3.5 border border-stone-200/70 dark:border-stone-800">
              <div className="font-bold text-stone-800 dark:text-stone-100 mb-1">
                🏠 套用到客厅/卧室
              </div>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                {preset.roomFormula}
              </p>
            </div>
          </div>
        </div>

        {/* Lab B: Room Lighting Simulator */}
        <div className="xl:col-span-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              INTERACTIVE LAB 02
            </span>
            <h3 className="mt-1 font-serif text-xl font-bold flex items-center gap-2">
              <Lamp className="h-5 w-5 text-amber-600" />
              一秒看懂“灯光决定房间身价”
            </h3>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              完全相同的家具与房间，切换下方灯光模式，感受色温与层次的巨大差异。
            </p>
          </div>

          {/* Miniature Interactive Room SVG */}
          <div
            className="relative h-48 overflow-hidden rounded-2xl border border-stone-300/60 dark:border-stone-700 transition-all duration-500"
            style={{
              background:
                lightingMode === 'warm'
                  ? 'radial-gradient(circle at 22% 48%, rgba(255, 200, 118, 0.72), transparent 52%), radial-gradient(circle at 78% 62%, rgba(255, 174, 92, 0.55), transparent 45%), linear-gradient(180deg, #2A231E 0%, #1F1A17 65%, #3B2E25 65%, #2D221B 100%)'
                  : 'linear-gradient(180deg, #E8F1F8 0%, #DDE8F2 65%, #C9D3DC 65%, #BAC6D1 100%)',
            }}
          >
            {/* Ceiling harsh light vs soft floor lamp */}
            {lightingMode === 'harsh' ? (
              <div className="absolute top-2 left-1/2 -translate-x-1/2 h-3 w-20 rounded-full bg-white shadow-[0_0_40px_18px_rgba(255,255,255,0.95)]" />
            ) : (
              <>
                {/* Floor lamp glow */}
                <div className="absolute left-[18%] bottom-[34%] h-20 w-0.5 bg-amber-200/50" />
                <div className="absolute left-[14.5%] bottom-[52%] h-7 w-7 rounded-full bg-amber-100/90 shadow-[0_0_45px_18px_rgba(255,192,102,0.75)]" />
                {/* Table lamp */}
                <div className="absolute right-[18%] bottom-[40%] h-5 w-6 rounded-t-full bg-amber-100/90 shadow-[0_0_32px_12px_rgba(255,175,90,0.65)]" />
              </>
            )}

            {/* Wall framed art */}
            <div
              className={`absolute left-1/2 top-8 -translate-x-1/2 h-16 w-24 rounded-sm border-2 transition-colors duration-500 flex items-center justify-center ${
                lightingMode === 'warm'
                  ? 'border-amber-200/40 bg-[#3B322A]/80 shadow-lg'
                  : 'border-slate-400 bg-white/80'
              }`}
            >
              <div
                className={`h-8 w-8 rounded-full ${
                  lightingMode === 'warm' ? 'bg-amber-600/70' : 'bg-slate-300'
                }`}
              />
            </div>

            {/* Sofa silhouette */}
            <div
              className={`absolute left-1/2 bottom-[20%] -translate-x-1/2 h-12 w-40 rounded-t-xl transition-colors duration-500 ${
                lightingMode === 'warm'
                  ? 'bg-[#6F5846] shadow-[0_12px_25px_rgba(0,0,0,0.55)]'
                  : 'bg-[#9CA6B0]'
              }`}
            />

            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px]">
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold backdrop-blur-md ${
                  lightingMode === 'warm'
                    ? 'bg-amber-400/90 text-black'
                    : 'bg-slate-800/80 text-white'
                }`}
              >
                {lightingMode === 'warm' ? '2800K 三层暖光 · 电影级高级松弛' : '6500K 单一冷白顶灯 · 扁平像办公室'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLightingMode('warm')}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                lightingMode === 'warm'
                  ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
                  : 'border-stone-300 dark:border-stone-700 hover:border-amber-600'
              }`}
            >
              开启 2800K 三层氛围光
            </button>
            <button
              type="button"
              onClick={() => setLightingMode('harsh')}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                lightingMode === 'harsh'
                  ? 'border-stone-900 bg-stone-900 text-white dark:bg-stone-200 dark:text-black'
                  : 'border-stone-300 dark:border-stone-700 hover:border-stone-900'
              }`}
            >
              对比 6500K 惨白吸顶灯
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
