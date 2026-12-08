export type StyleCategoryId =
  | 'art-history'
  | 'eastern-heritage'
  | 'craft-material'
  | 'anime-illustration'
  | 'cinema-photo'
  | 'digital-ui';

export type EraId =
  | 'ancient'
  | 'medieval'
  | 'renaissance'
  | '17c-18c'
  | '19c'
  | 'early-20c'
  | 'mid-20c'
  | 'late-20c'
  | '2000s-2010s'
  | 'contemporary';

export type MotionPreset =
  | 'gold-shimmer'
  | 'ink-flow'
  | 'paper-float'
  | 'cel-breeze'
  | 'film-grain'
  | 'neon-scan'
  | 'glass-refract'
  | 'tactile-breathe';

export type ScenarioTag =
  | 'brand-web'
  | 'tech-saas'
  | 'healing-video'
  | 'guofeng-drama'
  | 'cyber-motion'
  | 'editorial-blog'
  | 'kids-craft'
  | 'luxury-fashion'
  | 'game-world'
  | 'poster-visual';

export interface StyleVisualDna {
  texture: string;
  lighting: string;
  composition: string;
  typography: string;
}

export interface StyleUseCases {
  video: string;
  image: string;
  webUi: string;
  avoid: string;
  scenarios: ScenarioTag[];
}

export interface StyleUiTokens {
  bg: string;
  cardBg: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  border: string;
  radius: string;
  shadow: string;
  font: 'serif' | 'sans' | 'mono';
  pattern?: 'none' | 'grid' | 'dots' | 'paper' | 'glass' | 'brutal' | 'scanline' | 'gold-frame';
}

export interface StylePrompts {
  image: string;
  imageCore: string;
  imageStyleDna: string;
  imageProEn: string;
  imageProZh: string;
  negative: string;
  mjFlags: string;
  video: string;
  videoProEn: string;
  videoProZh: string;
  ui: string;
  uiEn: string;
  uiTokensCss: string;
}

export interface StyleEntry {
  id: string;
  nameZh: string;
  nameEn: string;
  category: StyleCategoryId;
  subCategory: string;
  era: EraId;
  yearStart: number;
  yearLabel: string;
  origin: string;
  tagline: string;
  evolution: string;
  parents: string[];
  children: string[];
  masters: string[];
  palette: [string, string, string, string, string];
  visualDna: StyleVisualDna;
  useCases: StyleUseCases;
  uiTokens: StyleUiTokens;
  motionPreset: MotionPreset;
  prompts: StylePrompts;
  flagship: boolean;
  hasImage: boolean;
  hasDepth: boolean;
  hasVideo: boolean;
  imagePath: string;
  depthPath: string;
  videoPath: string;
}

export interface CategoryMeta {
  id: StyleCategoryId;
  nameZh: string;
  nameEn: string;
  description: string;
  accent: string;
}

export interface EraMeta {
  id: EraId;
  nameZh: string;
  range: string;
  summary: string;
}

export interface ScenarioMeta {
  id: ScenarioTag;
  nameZh: string;
  subtitle: string;
  hint: string;
}

export interface CatalogData {
  version: string;
  benchmarkSceneZh: string;
  benchmarkSceneEn: string;
  totalCount: number;
  generatedImageCount: number;
  categories: CategoryMeta[];
  eras: EraMeta[];
  scenarios: ScenarioMeta[];
  styles: StyleEntry[];
}
