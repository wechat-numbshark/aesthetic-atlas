import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Heart,
  Home,
  Scale,
  Shirt,
  Sparkles,
  User,
  Watch,
  Wind,
} from 'lucide-react';
import { LIFE_SERIES, LifeAestheticSeries } from '../data/lifeSeries';

interface LifeSeriesViewProps {
  primarySeriesId: string | null;
  onSetPrimarySeries: (id: string) => void;
  initialSelectedId?: string;
}

export const LifeSeriesView: React.FC<LifeSeriesViewProps> = ({
  primarySeriesId,
  onSetPrimarySeries,
  initialSelectedId,
}) => {
  const [selectedId, setSelectedId] = useState(initialSelectedId || LIFE_SERIES[0].id);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState<[string, string]>([
    'quiet-luxury',
    'eastern-zen',
  ]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeSeries: LifeAestheticSeries =
    LIFE_SERIES.find((s) => s.id === selectedId) || LIFE_SERIES[0];

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1400);
    } catch {
      // ignore
    }
  };

  const renderPaletteStrip = (series: LifeAestheticSeries) => (
    <div className="grid grid-cols-5 gap-2">
      {series.palette.map((hex, i) => (
        <button
          key={hex + i}
          type="button"
          onClick={() => copyHex(hex)}
          className="group flex flex-col items-center gap-1 rounded-lg p-1 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
        >
          <span
            className="h-10 w-full rounded-lg border border-black/10 dark:border-white/15 shadow-inner transition-transform group-hover:scale-105"
            style={{ backgroundColor: hex }}
          />
          <span className="text-[10px] font-medium text-stone-700 dark:text-stone-300 truncate max-w-full">
            {series.paletteNames[i]}
          </span>
          <span className="font-mono text-[9px] text-stone-400">
            {copiedHex === hex ? '已复制' : hex}
          </span>
        </button>
      ))}
    </div>
  );

  const leftCompare = LIFE_SERIES.find((s) => s.id === compareIds[0]) || LIFE_SERIES[0];
  const rightCompare = LIFE_SERIES.find((s) => s.id === compareIds[1]) || LIFE_SERIES[1];

  return (
    <div className="space-y-8">
      {/* Intro & Mode Switcher */}
      <section className="rounded-3xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#171615] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              不同的美 · 8 大个人生活美学完整体系
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              找到属于你的「1 个主风格 + 1 个副风格」
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              高级的个人审美不需要什么都穿、什么都买，而是选中最契合自己骨相与性格的 1–2 套体系，把面容、穿衣、配饰、体态、气味与房间打通成浑然一体的个人签名。
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCompareMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
              compareMode
                ? 'border-stone-900 bg-stone-900 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-black'
                : 'border-stone-300 dark:border-stone-700 hover:border-stone-900'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            {compareMode ? '返回单系列完整蓝图' : '并排对比两种美学系列'}
          </button>
        </div>

        {/* 8 Series Selector Cards */}
        {!compareMode && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LIFE_SERIES.map((s) => {
              const active = s.id === activeSeries.id;
              const isPrimary = s.id === primarySeriesId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedId(s.id)}
                  className={`text-left rounded-2xl border p-3.5 transition-all ${
                    active
                      ? 'border-stone-900 bg-stone-900 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-black shadow-md'
                      : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] hover:border-stone-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex -space-x-1">
                      {s.palette.map((hex, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-3.5 rounded-full border border-white/60"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    {isPrimary && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? 'bg-amber-400 text-black dark:bg-black dark:text-amber-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        我的主风格
                      </span>
                    )}
                  </div>
                  <div className="font-serif text-sm font-bold leading-snug">{s.nameZh}</div>
                  <div className={`mt-0.5 text-[11px] ${active ? 'opacity-80' : 'text-stone-500'}`}>
                    {s.badge}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Compare Mode: Side-by-Side 2 Series */}
      {compareMode ? (
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[0, 1].map((slot) => (
              <div
                key={slot}
                className="flex items-center gap-2 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] px-4 py-2.5"
              >
                <span className="text-xs font-semibold text-stone-500 shrink-0">
                  系列 {slot === 0 ? 'A' : 'B'}：
                </span>
                <select
                  value={compareIds[slot]}
                  onChange={(e) =>
                    setCompareIds((prev) =>
                      slot === 0 ? [e.target.value, prev[1]] : [prev[0], e.target.value]
                    )
                  }
                  className="w-full bg-transparent text-sm font-bold focus:outline-none"
                >
                  {LIFE_SERIES.map((s) => (
                    <option key={s.id} value={s.id} className="text-stone-900">
                      {s.nameZh}（{s.badge}）
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[leftCompare, rightCompare].map((s) => (
              <div
                key={s.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-6 space-y-4 shadow-sm"
              >
                <div>
                  <span className="text-[11px] font-mono text-amber-700 dark:text-amber-400">
                    {s.nameEn}
                  </span>
                  <h3 className="font-serif text-xl font-bold mt-0.5">{s.nameZh}</h3>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">{s.tagline}</p>
                </div>
                {renderPaletteStrip(s)}
                <div className="space-y-3 text-xs border-t border-stone-100 dark:border-stone-800 pt-4">
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">🪞 面容与妆发：</strong>
                    <span className="text-stone-600 dark:text-stone-300">
                      {s.faceAndHair.baseAndFocus} {s.faceAndHair.hair}
                    </span>
                  </div>
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">🧥 招牌穿搭公式：</strong>
                    <span className="text-stone-600 dark:text-stone-300">{s.wardrobe.signatureFormula}</span>
                  </div>
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">💍 配饰材质：</strong>
                    <span className="text-stone-600 dark:text-stone-300">{s.accessories.metalAndMaterial}</span>
                  </div>
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">🏠 房屋与灯光：</strong>
                    <span className="text-stone-600 dark:text-stone-300">
                      {s.homeAndSpace.wallsAndFloor} {s.homeAndSpace.lighting}
                    </span>
                  </div>
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100">🌿 气味方向：</strong>
                    <span className="text-stone-600 dark:text-stone-300">{s.presenceAndScent.scent}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        /* Single Series Deep Curatorial Blueprint */
        <section className="rounded-3xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#171615] overflow-hidden shadow-sm">
          {/* Header Strip */}
          <div className="border-b border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#131211] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-stone-900 dark:bg-amber-400 text-white dark:text-black px-3 py-0.5 text-[11px] font-semibold">
                    {activeSeries.badge}
                  </span>
                  <span className="font-mono text-xs text-stone-500">{activeSeries.nameEn}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                  {activeSeries.nameZh}
                </h3>
                <p className="text-base font-medium text-stone-800 dark:text-stone-200">
                  “{activeSeries.tagline}”
                </p>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {activeSeries.soul} · <strong>最适合：</strong>
                  {activeSeries.bestFor}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSetPrimarySeries(activeSeries.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all shrink-0 ${
                  primarySeriesId === activeSeries.id
                    ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
                    : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:border-amber-600'
                }`}
              >
                {primarySeriesId === activeSeries.id ? (
                  <>
                    <Check className="h-4 w-4" /> 已设为我的个人主风格
                  </>
                ) : (
                  <>
                    <Heart className="h-4 w-4" /> 设为我的个人主风格
                  </>
                )}
              </button>
            </div>

            {/* 5-Color Wardrobe & Room Palette */}
            <div className="mt-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-4">
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-700 dark:text-stone-200">
                  专属五色穿搭 & 家居色盘（点击色块复制 HEX，买衣服/软装先对色卡）
                </span>
                <button
                  type="button"
                  onClick={() => copyHex(activeSeries.palette.join(', '))}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-stone-500 hover:text-stone-900 dark:hover:text-white"
                >
                  <Copy className="h-3 w-3" />
                  {copiedHex === activeSeries.palette.join(', ') ? '已复制全套' : '复制全套'}
                </button>
              </div>
              {renderPaletteStrip(activeSeries)}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-stone-500">
                <span>艺术史灵感母体（可在 Aesthetic Atlas 对照看图）：</span>
                {activeSeries.atlasInspiration.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-stone-100 dark:bg-stone-800 px-2 py-0.5 text-stone-700 dark:text-stone-300 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 6-Dimension Complete Blueprint */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 1. Face & Hair */}
            <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4]/70 dark:bg-[#131211] p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-serif text-lg font-bold">
                <User className="h-5 w-5 text-amber-600" /> 01 · 面容与妆发
              </div>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>底妆与五官重心：</strong>
                {activeSeries.faceAndHair.baseAndFocus}
              </p>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>发型与发色：</strong>
                {activeSeries.faceAndHair.hair}
              </p>
              <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/25 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
                💡 {activeSeries.faceAndHair.keyTip}
              </div>
            </div>

            {/* 2. Wardrobe */}
            <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4]/70 dark:bg-[#131211] p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-serif text-lg font-bold">
                <Shirt className="h-5 w-5 text-indigo-500" /> 02 · 穿衣与廓形
              </div>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>廓形与线条：</strong>
                {activeSeries.wardrobe.silhouette}
              </p>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>必选好面料：</strong>
                {activeSeries.wardrobe.fabrics}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeSeries.wardrobe.heroPieces.map((hp) => (
                  <span
                    key={hp}
                    className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2.5 py-0.5 text-[11px] font-medium"
                  >
                    {hp}
                  </span>
                ))}
              </div>
              <div className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 px-3 py-2 text-xs text-indigo-950 dark:text-indigo-200">
                <strong>闭眼穿招牌公式：</strong>
                {activeSeries.wardrobe.signatureFormula}
              </div>
            </div>

            {/* 3. Accessories */}
            <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4]/70 dark:bg-[#131211] p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-serif text-lg font-bold">
                <Watch className="h-5 w-5 text-emerald-600" /> 03 · 配饰与鞋包点睛
              </div>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>材质密码：</strong>
                {activeSeries.accessories.metalAndMaterial}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeSeries.accessories.signatureItems.map((it) => (
                  <span
                    key={it}
                    className="rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2.5 py-0.5 text-[11px] font-medium"
                  >
                    {it}
                  </span>
                ))}
              </div>
              <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                ✓ 佩戴原则：{activeSeries.accessories.rule}
              </p>
            </div>

            {/* 4. Presence & Scent */}
            <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4]/70 dark:bg-[#131211] p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-serif text-lg font-bold">
                <Wind className="h-5 w-5 text-sky-600" /> 04 · 外表体态与气味氛围
              </div>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>仪态与节奏：</strong>
                {activeSeries.presenceAndScent.posture}
              </p>
              <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                <strong>香调与生活气味：</strong>
                {activeSeries.presenceAndScent.scent}
              </p>
            </div>

            {/* 5. Home & Space (Full Width) */}
            <div className="lg:col-span-2 rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4]/70 dark:bg-[#131211] p-5 space-y-3">
              <div className="flex items-center gap-2 font-serif text-lg font-bold">
                <Home className="h-5 w-5 text-rose-600" /> 05 · 房屋与居家空间落地指南
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-white dark:bg-[#181715] p-3.5 border border-stone-200/70 dark:border-stone-800">
                  <div className="font-bold mb-1">墙面与地板基底</div>
                  <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                    {activeSeries.homeAndSpace.wallsAndFloor}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#181715] p-3.5 border border-stone-200/70 dark:border-stone-800">
                  <div className="font-bold mb-1">灯光与色温方案</div>
                  <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                    {activeSeries.homeAndSpace.lighting}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#181715] p-3.5 border border-stone-200/70 dark:border-stone-800">
                  <div className="font-bold mb-1">家具与软装材质</div>
                  <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                    {activeSeries.homeAndSpace.furnitureAndMaterials}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="font-semibold text-stone-500">4 件灵魂锚点单品：</span>
                {activeSeries.homeAndSpace.anchorItems.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-0.5 font-medium"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* 6. Pitfalls */}
            <div className="lg:col-span-2 rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-400 mb-2">
                <AlertTriangle className="h-4 w-4" /> 06 · 这一套风格的 3 个“一踩就显土”雷区
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-rose-950/85 dark:text-rose-200/90">
                {activeSeries.avoid.map((av, i) => (
                  <li
                    key={i}
                    className="rounded-xl bg-white/80 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-900/40 p-3 leading-relaxed"
                  >
                    ✗ {av}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
