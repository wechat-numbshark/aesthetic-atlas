import React, { useEffect, useState } from 'react';
import { CalendarCheck2, Check, RotateCcw, Sparkles } from 'lucide-react';
import { TRAINING_PLAN } from '../data/quizAndPlan';

const STORAGE_KEY = 'personal-aesthetics-os-30day-done';

export const TrainingLabView: React.FC = () => {
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // ignore
    }
  }, [completed]);

  const totalTasks = TRAINING_PLAN.reduce((sum, w) => sum + w.tasks.length, 0);
  const progressPct = Math.round((completed.length / totalTasks) * 100);

  const toggleTask = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-stone-300/70 dark:border-stone-800 bg-white dark:bg-[#171615] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
              <CalendarCheck2 className="h-3.5 w-3.5" />
              30 天个人审美升级修炼计划（自动保存本地进度）
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              把好审美从“看懂道理”，练成“长在眼睛里的本能”
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              审美和健身一样是肌肉记忆：第 1 周减法清零 → 第 2 周高密度练眼 → 第 3 周个人形象落地 → 第 4 周居家空间焕新。每完成一项就勾选打卡！
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCompleted([])}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 dark:border-stone-700 px-3.5 py-2 text-xs font-semibold hover:border-stone-900"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重置打卡
          </button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              当前修炼进度：{completed.length} / {totalTasks} 项核心行动
            </span>
            <span className="font-mono text-amber-700 dark:text-amber-400">{progressPct}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full rounded-full bg-amber-600 dark:bg-amber-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* 4 Weeks Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {TRAINING_PLAN.map((week) => (
          <div
            key={week.week}
            className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#181715] p-6 shadow-sm space-y-4"
          >
            <div className="border-b border-stone-100 dark:border-stone-800 pb-3.5">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                WEEK 0{week.week}
              </div>
              <h3 className="mt-0.5 font-serif text-xl font-bold">{week.title}</h3>
              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">{week.goal}</p>
            </div>

            <div className="space-y-2.5">
              {week.tasks.map((task) => {
                const done = completed.includes(task.id);
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={`w-full text-left flex items-start gap-3 rounded-xl border p-3.5 transition-all ${
                      done
                        ? 'border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20'
                        : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F4] dark:bg-[#121110] hover:border-stone-500'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        done
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-stone-400 dark:border-stone-600 bg-white dark:bg-stone-900'
                      }`}
                    >
                      {done && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-stone-200/80 dark:bg-stone-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-stone-600 dark:text-stone-300">
                          {task.dayRange}
                        </span>
                        <span
                          className={`text-xs font-bold ${
                            done
                              ? 'line-through text-stone-400'
                              : 'text-stone-900 dark:text-stone-100'
                          }`}
                        >
                          {task.title}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                        {task.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
