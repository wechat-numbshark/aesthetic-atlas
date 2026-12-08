export type LocaleCode =
  | 'zh-CN'
  | 'zh-TW'
  | 'en'
  | 'ja'
  | 'ko'
  | 'ar'
  | 'fr'
  | 'es'
  | 'de'
  | 'ru'
  | 'pt'
  | 'it';

export interface LocaleMeta {
  code: LocaleCode;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
  regionTag: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: 'zh-CN', nativeName: '简体中文', englishName: 'Simplified Chinese', shortLabel: '简中', dir: 'ltr', regionTag: 'CN' },
  { code: 'zh-TW', nativeName: '繁體中文', englishName: 'Traditional Chinese', shortLabel: '繁中', dir: 'ltr', regionTag: 'TW' },
  { code: 'en', nativeName: 'English', englishName: 'English', shortLabel: 'EN', dir: 'ltr', regionTag: 'EN' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', shortLabel: '日本語', dir: 'ltr', regionTag: 'JP' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', shortLabel: '한국어', dir: 'ltr', regionTag: 'KR' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', shortLabel: 'العربية', dir: 'rtl', regionTag: 'AR' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', shortLabel: 'FR', dir: 'ltr', regionTag: 'FR' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', shortLabel: 'ES', dir: 'ltr', regionTag: 'ES' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', shortLabel: 'DE', dir: 'ltr', regionTag: 'DE' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', shortLabel: 'RU', dir: 'ltr', regionTag: 'RU' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', shortLabel: 'PT', dir: 'ltr', regionTag: 'PT' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian', shortLabel: 'IT', dir: 'ltr', regionTag: 'IT' },
];

export const LOCALE_MAP: Record<LocaleCode, LocaleMeta> = Object.fromEntries(
  LOCALES.map((l) => [l.code, l])
) as Record<LocaleCode, LocaleMeta>;
