import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LOCALES } from '../i18n/locales';
import { useI18n } from '../i18n/I18nContext';

export const LanguageSwitcher: React.FC = () => {
  const { lang, locale, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Switch language"
        className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 px-2.5 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-stone-900 dark:hover:border-amber-400 transition-colors"
      >
        <Globe className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
        <span>{locale.shortLabel}</span>
        <ChevronDown className={`h-3 w-3 opacity-60 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute end-0 mt-2 w-72 sm:w-80 rounded-2xl border border-stone-300/80 dark:border-stone-700 bg-white dark:bg-[#191816] p-2 shadow-2xl z-50"
          dir="ltr"
        >
          <div className="px-2.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400 flex items-center justify-between">
            <span>Global Languages ({LOCALES.length})</span>
            <span>LTR · RTL</span>
          </div>
          <div className="grid grid-cols-2 gap-1">
            {LOCALES.map((item) => {
              const active = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setLang(item.code);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                    active
                      ? 'bg-stone-900 text-white dark:bg-amber-400 dark:text-black'
                      : 'hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate leading-tight">
                      {item.nativeName}
                    </div>
                    <div
                      className={`text-[10px] truncate ${
                        active ? 'opacity-80' : 'text-stone-400'
                      }`}
                    >
                      {item.englishName}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {item.dir === 'rtl' && (
                      <span
                        className={`rounded px-1 py-0.5 font-mono text-[9px] font-bold ${
                          active
                            ? 'bg-white/20 text-white dark:bg-black/20 dark:text-black'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        RTL
                      </span>
                    )}
                    {active && <Check className="h-3.5 w-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
