import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizAndPlan';
import { LIFE_SERIES } from '../data/lifeSeries';

interface StyleQuizViewProps {
  onApplySeries: (seriesId: string) => void;
}

export const StyleQuizView: React.FC<StyleQuizViewProps> = ({ onApplySeries }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const ranking = useMemo(() => {
    const totals: Record<string, number> = {};
    LIFE_SERIES.forEach((s) => {
      totals[s.id] = 0;
    });
    QUIZ_QUESTIONS.forEach((q) => {
      const optIdx = answers[q.id];
      if (optIdx === undefined) return;
      const opt = q.options[optIdx];
      if (!opt) return;
      Object.entries(opt.scores).forEach(([sid, pts]) => {
        totals[sid] = (totals[sid] || 0) + pts;
      });
    });
    return LIFE_SERIES.map((s) => ({
      series: s,
      score: totals[s.id] || 0,
    })).sort((a, b) => b.score - a.score);
  }, [answers]);

  const primary = ranking[0];
  const secondary = ranking[1];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#171615] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <Compass className="h-3.5 w-3.5" />
              6 题个人美学基因诊断 · 找出你的「主风格 + 副风格」
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              哪种美，天生最契合你的骨相、气质与生活？
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              根据你的真实第一直觉作答，系统会为你生成专属的「个人审美处方」（含主色盘、穿搭首购清单、配饰密码与房间改造起点）。
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] px-4 py-2.5 text-xs font-mono">
            已完成 <strong className="text-amber-700 dark:text-amber-400">{answeredCount}</strong> /{' '}
            {QUIZ_QUESTIONS.length}
          </div>
        </div>
      </section>

      {!submitted ? (
        <section className="space-y-5">
          {QUIZ_QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-5 sm:p-6 shadow-sm space-y-3.5"
            >
              <div>
                <h3 className="font-serif text-lg font-bold">{q.question}</h3>
                <p className="text-xs text-stone-500 mt-0.5">{q.hint}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((opt, idx) => {
                  const chosen = answers[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`text-left rounded-xl border p-4 transition-all ${
                        chosen
                          ? 'border-stone-900 bg-stone-900 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-black shadow-md'
                          : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] hover:border-stone-500'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold leading-snug">
                          {opt.label}
                        </span>
                        {chosen && <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />}
                      </div>
                      <p className={`mt-1 text-[11px] ${chosen ? 'opacity-80' : 'text-stone-500'}`}>
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-xs font-semibold hover:border-stone-900"
            >
              清空重选
            </button>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setSubmitted(true)}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold transition-all ${
                allAnswered
                  ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black shadow-lg hover:opacity-90'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-500 cursor-not-allowed'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {allAnswered ? '生成我的专属审美处方' : `还差 ${QUIZ_QUESTIONS.length - answeredCount} 题`}
            </button>
          </div>
        </section>
      ) : (
        /* Diagnostic Result Prescription */
        <section className="space-y-6">
          <div className="rounded-3xl border border-amber-500/40 bg-white dark:bg-[#171615] p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" /> 你的个人审美基因诊断报告
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                  主风格：{primary.series.nameZh}
                </h3>
                <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  推荐调剂副风格：<strong>{secondary.series.nameZh}</strong>（70% 主风格定大局 + 30% 副风格加个人辨识度）
                </p>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  “{primary.series.tagline}” {primary.series.soul}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onApplySeries(primary.series.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 dark:bg-amber-400 text-white dark:text-black px-5 py-2.5 text-xs font-bold shadow-sm hover:opacity-90"
                >
                  设为我的主风格并看全套蓝图 <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 dark:border-stone-700 px-3.5 py-2.5 text-xs font-semibold hover:border-stone-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> 重新测试
                </button>
              </div>
            </div>

            {/* Personal 5-Color Prescription */}
            <div className="rounded-2xl bg-[#FAF8F4] dark:bg-[#121110] p-4 border border-stone-200 dark:border-stone-800">
              <div className="text-xs font-bold mb-2.5">你的专属 5 色衣橱 & 房间核心色盘</div>
              <div className="grid grid-cols-5 gap-2">
                {primary.series.palette.map((hex, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span
                      className="h-11 w-full rounded-lg border border-black/10"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="text-[11px] font-medium">{primary.series.paletteNames[i]}</span>
                    <span className="font-mono text-[10px] text-stone-400">{hex}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actionable Immediate Prescription */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-1.5">
                <div className="font-bold text-sm">🪞 本周面容与发型起点</div>
                <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                  {primary.series.faceAndHair.keyTip} {primary.series.faceAndHair.hair}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-1.5">
                <div className="font-bold text-sm">🧥 第一套闭眼穿招牌公式</div>
                <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                  {primary.series.wardrobe.signatureFormula}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-1.5">
                <div className="font-bold text-sm">🏠 房间最先改造的 2 处</div>
                <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
                  {primary.series.homeAndSpace.lighting.replace(/[。！]$/, '')}；并添置「
                  {primary.series.homeAndSpace.anchorItems.slice(0, 2).join('」与「')}」。
                </p>
              </div>
            </div>

            {/* Full Compatibility Ranking */}
            <div className="border-t border-stone-200 dark:border-stone-800 pt-5 space-y-2.5">
              <div className="text-xs font-bold text-stone-500">八大系列契合度分布</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ranking.map(({ series, score }, idx) => {
                  const pct = Math.min(100, Math.round((score / Math.max(primary.score, 1)) * 100));
                  return (
                    <div key={series.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className={idx < 2 ? 'font-bold' : 'text-stone-500'}>
                          {idx + 1}. {series.nameZh}
                        </span>
                        <span className="font-mono text-[11px] text-stone-400">{pct}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            idx === 0
                              ? 'bg-amber-600'
                              : idx === 1
                                ? 'bg-stone-700 dark:bg-amber-400/70'
                                : 'bg-stone-400/60'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
