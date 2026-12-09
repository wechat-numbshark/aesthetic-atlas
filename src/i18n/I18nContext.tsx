import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { EraId, ScenarioTag, StyleCategoryId, StyleEntry } from '../types/style';
import { LOCALE_MAP, LocaleCode, LocaleMeta } from './locales';
import { UI_STRINGS, UiStrings } from './uiStrings';
import {
  CATEGORY_I18N,
  ERA_I18N,
  FLAGSHIP_TITLES_I18N,
  SCENARIO_I18N,
  SUBCATEGORY_EN,
} from './catalogI18n';

const STORAGE_KEY = 'aesthetic-atlas-locale';

// Lightweight Simplified -> Traditional common art-term character table for zh-TW display
const S2T_PAIRS: [string, string][] = [
  ['艺', '藝'], ['术', '術'], ['风', '風'], ['画', '畫'], ['图', '圖'], ['谱', '譜'],
  ['历', '歷'], ['时', '時'], ['间', '間'], ['轴', '軸'], ['选', '選'], ['导', '導'],
  ['对', '對'], ['场', '場'], ['景', '景'], ['视', '視'], ['觉', '覺'], ['审', '審'],
  ['网', '網'], ['页', '頁'], ['体', '體'], ['系', '系'], ['质', '質'], ['触', '觸'],
  ['构', '構'], ['纸', '紙'], ['灯', '燈'], ['剪', '剪'], ['动', '動'], ['漫', '漫'],
  ['电', '電'], ['影', '影'], ['摄', '攝'], ['调', '調'], ['数', '數'], ['字', '字'],
  ['线', '線'], ['条', '條'], ['织', '織'], ['针', '針'], ['钩', '鉤'], ['毡', '氈'],
  ['绿', '綠'], ['蓝', '藍'], ['红', '紅'], ['黄', '黃'], ['黑', '黑'], ['白', '白'],
  ['极', '極'], ['简', '簡'], ['拟', '擬'], ['态', '態'], ['玻', '玻'], ['璃', '璃'],
  ['实', '實'], ['战', '戰'], ['词', '詞'], ['库', '庫'], ['进', '進'], ['化', '化'],
  ['脉', '脈'], ['络', '絡'], ['传', '傳'], ['统', '統'], ['东', '東'], ['西', '西'],
  ['国', '國'], ['华', '華'], ['韵', '韻'], ['宋', '宋'], ['唐', '唐'], ['汉', '漢'],
  ['罗', '羅'], ['马', '馬'], ['哥', '哥'], ['特', '特'], ['戏', '戲'], ['剧', '劇'],
  ['轻', '輕'], ['盈', '盈'], ['梦', '夢'], ['幻', '幻'], ['绚', '絢'], ['丽', '麗'],
  ['温', '溫'], ['暖', '暖'], ['柔', '柔'], ['细', '細'], ['腻', '膩'], ['层', '層'],
  ['次', '次'], ['立', '立'], ['缩', '縮'], ['雕', '雕'], ['塑', '塑'], ['铁', '鐵'],
  ['铜', '銅'], ['银', '銀'], ['金', '金'], ['装', '裝'], ['饰', '飾'], ['现', '現'],
  ['当', '當'], ['代', '代'], ['来', '來'], ['从', '從'], ['与', '與'], ['为', '為'],
  ['让', '讓'], ['这', '這'], ['个', '個'], ['种', '種'], ['点', '點'], ['击', '擊'],
  ['无', '無'], ['关', '關'], ['闭', '閉'], ['开', '開'], ['启', '啟'], ['颜', '顏'],
  ['标', '標'], ['杆', '竿'], ['样', '樣'], ['观', '觀'], ['感', '感'], ['觉', '覺'],
  ['节', '節'], ['奏', '奏'], ['气', '氣'], ['氛', '氛'], ['围', '圍'], ['书', '書'],
  ['写', '寫'], ['绘', '繪'], ['笔', '筆'], ['墨', '墨'], ['韵', '韻'], ['设', '設'],
  ['计', '計'], ['版', '版'], ['排', '排'], ['页', '頁'], ['面', '面'], ['积', '積'],
  ['响', '響'], ['应', '應'], ['变', '變'], ['换', '換'], ['复', '複'], ['制', '製'],
  ['创', '創'], ['造', '造'], ['艺', '藝'], ['师', '師'], ['们', '們'], ['里', '裡'],
  ['发', '發'], ['展', '展'], ['灵', '靈'], ['源', '源'], ['响', '響'], ['严', '嚴'],
  ['谨', '謹'], ['锐', '銳'], ['利', '利'], ['软', '軟'], ['硬', '硬'], ['强', '強'],
  ['烈', '烈'], ['浓', '濃'], ['郁', '鬱'], ['淡', '淡'], ['雅', '雅'], ['复', '復'],
  ['杂', '雜'], ['乱', '亂'], ['净', '淨'], ['纯', '純'], ['粹', '粹'], ['静', '靜'],
  ['谧', '謐'], ['稳', '穩'], ['重', '重'], ['庄', '莊'], ['严', '嚴'], ['华', '華'],
  ['贵', '貴'], ['族', '族'], ['宫', '宮'], ['廷', '廷'], ['圣', '聖'], ['神', '神'],
  ['秘', '秘'], ['诡', '詭'], ['谲', '譎'], ['暗', '暗'], ['亮', '亮'], ['闪', '閃'],
  ['耀', '耀'], ['辉', '輝'], ['映', '映'], ['衬', '襯'], ['托', '托'], ['显', '顯'],
  ['露', '露'], ['隐', '隱'], ['藏', '藏'], ['远', '遠'], ['近', '近'], ['宽', '寬'],
  ['广', '廣'], ['窄', '窄'], ['圆', '圓'], ['润', '潤'], ['棱', '稜'], ['角', '角'],
  ['边', '邊'], ['框', '框'], ['纹', '紋'], ['理', '理'], ['肌', '肌'], ['肤', '膚'],
  ['纸', '紙'], ['张', '張'], ['布', '布'], ['料', '料'], ['丝', '絲'], ['绸', '綢'],
  ['绒', '絨'], ['毛', '毛'], ['线', '線'], ['陶', '陶'], ['瓷', '瓷'], ['釉', '釉'],
  ['砖', '磚'], ['石', '石'], ['木', '木'], ['竹', '竹'], ['藤', '藤'], ['蔓', '蔓'],
  ['树', '樹'], ['叶', '葉'], ['花', '花'], ['鸟', '鳥'], ['虫', '蟲'], ['鱼', '魚'],
  ['猫', '貓'], ['桥', '橋'], ['溪', '溪'], ['雾', '霧'], ['云', '雲'], ['雨', '雨'],
  ['雪', '雪'], ['风', '風'], ['雷', '雷'], ['电', '電'], ['光', '光'], ['影', '影'],
];

const S2T_MAP = new Map<string, string>(S2T_PAIRS);

export function toTraditional(text: string): string {
  let out = '';
  for (const ch of text) {
    out += S2T_MAP.get(ch) ?? ch;
  }
  return out;
}

const GEO_SESSION_KEY = 'aesthetic-atlas-geo-locale';

const COUNTRY_TO_LOCALE: Record<string, LocaleCode> = {
  CN: 'zh-CN',
  TW: 'zh-TW', HK: 'zh-TW', MO: 'zh-TW',
  JP: 'ja',
  KR: 'ko',
  SA: 'ar', AE: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', OM: 'ar', BH: 'ar',
  JO: 'ar', LB: 'ar', IQ: 'ar', MA: 'ar', DZ: 'ar', TN: 'ar', YE: 'ar',
  LY: 'ar', SD: 'ar', PS: 'ar', SY: 'ar',
  FR: 'fr', BE: 'fr', MC: 'fr', LU: 'fr',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es',
  EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es',
  SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  RU: 'ru', BY: 'ru', KZ: 'ru', KG: 'ru',
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt',
  IT: 'it', SM: 'it', VA: 'it',
};

function normalizeLocaleParam(raw: string | null): LocaleCode | null {
  if (!raw) return null;
  const x = raw.trim();
  if (LOCALE_MAP[x as LocaleCode]) return x as LocaleCode;
  const low = x.toLowerCase();
  if (low === 'zh' || low === 'zh-cn' || low === 'zh-hans') return 'zh-CN';
  if (low === 'zh-tw' || low === 'zh-hk' || low === 'zh-hant') return 'zh-TW';
  const base = low.split('-')[0] as LocaleCode;
  if (LOCALE_MAP[base]) return base;
  return null;
}

function hasExplicitLocale(): boolean {
  try {
    if (normalizeLocaleParam(new URLSearchParams(window.location.search).get('lang'))) return true;
    const saved = localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
    if (saved && LOCALE_MAP[saved]) return true;
  } catch {
    // ignore
  }
  return false;
}

function detectBrowserLocale(): LocaleCode {
  try {
    const list = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    for (const item of list) {
      const low = item.toLowerCase();
      if (/^zh-(tw|hk|mo)|hant/.test(low)) return 'zh-TW';
      if (low.startsWith('zh')) return 'zh-CN';
      const base = low.split('-')[0] as LocaleCode;
      if (LOCALE_MAP[base]) return base;
    }
  } catch {
    // ignore
  }
  return 'en';
}

function detectInitialLocale(): LocaleCode {
  try {
    const fromUrl = normalizeLocaleParam(new URLSearchParams(window.location.search).get('lang'));
    if (fromUrl) return fromUrl;
    const saved = localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
    if (saved && LOCALE_MAP[saved]) return saved;
    const cachedGeo = sessionStorage.getItem(GEO_SESSION_KEY) as LocaleCode | null;
    if (cachedGeo && LOCALE_MAP[cachedGeo]) return cachedGeo;
  } catch {
    // ignore
  }
  return detectBrowserLocale();
}

function countryToLocale(country?: string): LocaleCode | null {
  if (!country) return null;
  const cc = country.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return null;
  return COUNTRY_TO_LOCALE[cc] ?? 'en';
}

interface I18nContextValue {
  lang: LocaleCode;
  locale: LocaleMeta;
  setLang: (code: LocaleCode) => void;
  t: UiStrings;
  isChinese: boolean;
  getCategoryName: (id: StyleCategoryId) => string;
  getCategoryDesc: (id: StyleCategoryId) => string;
  getEraMeta: (id: EraId) => { name: string; range: string; desc: string };
  getScenarioMeta: (id: ScenarioTag) => { name: string; desc: string; hint: string };
  getSubCategoryName: (zhSub: string) => string;
  getStyleTitle: (style: StyleEntry) => { primary: string; secondary: string };
  getStyleTagline: (style: StyleEntry) => string;
  getStyleYearLabel: (style: StyleEntry) => string;
  getStyleOrigin: (style: StyleEntry) => string;
  getStyleCuratorialText: (zhText: string, enFallback: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LocaleCode>(detectInitialLocale);

  const setLang = (code: LocaleCode) => {
    setLangState(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore
    }
  };

  const locale = LOCALE_MAP[lang];
  const t = UI_STRINGS[lang];
  const isChinese = lang === 'zh-CN' || lang === 'zh-TW';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = locale.dir;
    document.title = t.siteTitle;
  }, [lang, locale.dir, t.siteTitle]);

  // Auto-detect visitor locale from IP on first visit (when no ?lang= or manual selection)
  useEffect(() => {
    if (hasExplicitLocale()) return;
    try {
      if (sessionStorage.getItem(GEO_SESSION_KEY)) return;
    } catch {
      // ignore
    }
    let cancelled = false;
    (async () => {
      let cc = '';
      try {
        const r = await fetch('/api/geo');
        if (r.ok) {
          const j = await r.json();
          cc = j?.country || '';
        }
      } catch {
        // fallback for local dev or static hosts
      }
      if (!cc) {
        try {
          const r2 = await fetch('https://api.country.is/');
          if (r2.ok) {
            const j2 = await r2.json();
            cc = j2?.country || '';
          }
        } catch {
          // ignore
        }
      }
      const mapped = countryToLocale(cc);
      if (!cancelled && mapped && !hasExplicitLocale()) {
        try {
          sessionStorage.setItem(GEO_SESSION_KEY, mapped);
        } catch {
          // ignore
        }
        setLangState(mapped);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<I18nContextValue>(() => {
    const getCategoryName = (id: StyleCategoryId) => CATEGORY_I18N[lang][id]?.name ?? id;
    const getCategoryDesc = (id: StyleCategoryId) => CATEGORY_I18N[lang][id]?.desc ?? '';

    const getEraMeta = (id: EraId) => {
      const m = ERA_I18N[lang][id];
      return {
        name: m?.name ?? id,
        range: m?.range ?? '',
        desc: m?.desc ?? '',
      };
    };

    const getScenarioMeta = (id: ScenarioTag) => {
      const m = SCENARIO_I18N[lang][id];
      return {
        name: m?.name ?? id,
        desc: m?.desc ?? '',
        hint: m?.hint ?? '',
      };
    };

    const getSubCategoryName = (zhSub: string) => {
      if (lang === 'zh-CN') return zhSub;
      if (lang === 'zh-TW') return toTraditional(zhSub);
      return SUBCATEGORY_EN[zhSub] ?? zhSub;
    };

    const getStyleTitle = (style: StyleEntry) => {
      if (lang === 'zh-CN') {
        return { primary: style.nameZh, secondary: style.nameEn };
      }
      if (lang === 'zh-TW') {
        return { primary: toTraditional(style.nameZh), secondary: style.nameEn };
      }
      const nativeTitle = FLAGSHIP_TITLES_I18N[lang]?.[style.id];
      if (nativeTitle) {
        return { primary: nativeTitle, secondary: style.nameEn };
      }
      return { primary: style.nameEn, secondary: style.nameZh };
    };

    const getStyleTagline = (style: StyleEntry) => {
      if (lang === 'zh-CN') return style.tagline;
      if (lang === 'zh-TW') return toTraditional(style.tagline);
      // Clean concise international summary derived from each style's pure English DNA
      const dna = style.prompts.imageStyleDna || style.nameEn;
      return dna.length > 155 ? `${dna.slice(0, 152)}…` : dna;
    };

    const getStyleYearLabel = (style: StyleEntry) => {
      if (lang === 'zh-CN') return style.yearLabel;
      if (lang === 'zh-TW') return toTraditional(style.yearLabel);
      if (style.yearStart < 0) return `${Math.abs(style.yearStart)} BCE`;
      if (style.yearStart >= 2015) return `${style.yearStart}–Present`;
      return `c. ${style.yearStart}`;
    };

    const getStyleOrigin = (style: StyleEntry) => {
      if (lang === 'zh-CN') return style.origin;
      if (lang === 'zh-TW') return toTraditional(style.origin);
      return getEraMeta(style.era).range || getCategoryName(style.category);
    };

    const getStyleCuratorialText = (zhText: string, enFallback: string) => {
      if (lang === 'zh-CN') return zhText;
      if (lang === 'zh-TW') return toTraditional(zhText);
      return enFallback;
    };

    return {
      lang,
      locale,
      setLang,
      t,
      isChinese,
      getCategoryName,
      getCategoryDesc,
      getEraMeta,
      getScenarioMeta,
      getSubCategoryName,
      getStyleTitle,
      getStyleTagline,
      getStyleYearLabel,
      getStyleOrigin,
      getStyleCuratorialText,
    };
  }, [lang, locale, t, isChinese]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
