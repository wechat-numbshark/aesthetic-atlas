import React, { useState } from 'react';
import { Check, Copy, Cpu, Film, Layers, Terminal, X } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

interface BatchGuideModalProps {
  open: boolean;
  onClose: () => void;
  totalCount: number;
  imageCount: number;
  depthCount: number;
  videoCount: number;
}

export const BatchGuideModal: React.FC<BatchGuideModalProps> = ({
  open,
  onClose,
  totalCount,
  imageCount,
  depthCount,
  videoCount,
}) => {
  const { t } = useI18n();
  const [copied, setCopied] = useState<string | null>(null);
  if (!open) return null;

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      // ignore
    }
  };

  const cmdAll = 'wsl -e bash -lc "bash /mnt/d/project/审美/scripts/run_colab_batch.sh all A100"';
  const cmdAllL4 = 'wsl -e bash -lc "bash /mnt/d/project/审美/scripts/run_colab_batch.sh all L4"';
  const cmdLoops =
    'wsl -e bash -lc "python3 /mnt/d/project/审美/scripts/colab_generate_loops.py --help"';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F4] dark:bg-[#161514] text-stone-900 dark:text-stone-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-amber-600" />
            <h2 className="font-serif text-xl font-bold">{t.batchTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-stone-500 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Progress Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1D1B] p-3.5">
              <div className="text-xs text-stone-500">{t.batchImgStat}</div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {imageCount} <span className="text-sm text-stone-400">/ {totalCount}</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: `${Math.round((imageCount / Math.max(totalCount, 1)) * 100)}%` }}
                />
              </div>
            </div>
            <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1D1B] p-3.5">
              <div className="text-xs text-stone-500 flex items-center gap-1">
                <Layers className="h-3 w-3" /> {t.batchDepthStat}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {depthCount} <span className="text-sm text-stone-400">/ {totalCount}</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full"
                  style={{ width: `${Math.round((depthCount / Math.max(totalCount, 1)) * 100)}%` }}
                />
              </div>
            </div>
            <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1D1B] p-3.5">
              <div className="text-xs text-stone-500 flex items-center gap-1">
                <Film className="h-3 w-3" /> {t.batchVideoStat}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {videoCount} <span className="text-sm text-stone-400">/ 30</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${Math.min(100, Math.round((videoCount / 30) * 100))}%` }}
                />
              </div>
            </div>
          </div>

          {/* Step 2 Full Batch Command */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-bold">
              <Terminal className="h-4 w-4 text-emerald-600" />
              {t.batchCmdTitle}
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {t.batchCmdDesc}
            </p>
            <div className="flex items-center justify-between gap-2 rounded-xl bg-stone-900 text-stone-100 px-3.5 py-2.5 font-mono text-xs" dir="ltr">
              <code className="truncate">{cmdAll}</code>
              <button
                type="button"
                onClick={() => copy('all', cmdAll)}
                className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 hover:bg-white/25"
              >
                {copied === 'all' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied === 'all' ? t.copiedBtn : t.copyBtn}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-xl bg-stone-800/90 text-stone-200 px-3.5 py-2 font-mono text-[11px]" dir="ltr">
              <code className="truncate">L4: {cmdAllL4}</code>
              <button
                type="button"
                onClick={() => copy('l4', cmdAllL4)}
                className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 hover:bg-white/20"
              >
                {copied === 'l4' ? t.copiedBtn : t.copyBtn}
              </button>
            </div>
          </div>

          {/* Phase 3 Video Loops */}
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1E1D1B] p-4 space-y-2">
            <div className="text-sm font-bold">{t.batchPhase3Title}</div>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {t.batchPhase3Desc}
            </p>
            <div className="text-[11px] font-mono text-stone-500">{cmdLoops}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
