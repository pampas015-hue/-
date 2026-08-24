export type SchoolCategory = '유기물' | '무기물' | '산화제' | '산' | '염기' | '지시약' | '기타';

export type DisposalCategory = '폐산' | '폐염기' | '무기계' | '확인 필요';

export interface SdsInfo {
  hazards: string[];
  handlingAndStorage: string;
  stabilityAndReactivity: string;
  disposalInfo: string;
  ppe: string[];
  firstAid: string;
  officialSource?: string;
}

export interface Chemical {
  id: string;
  name: string;
  englishName: string;
  formula: string;
  casNumber: string;
  schoolCategory: SchoolCategory;
  physicalState: string;
  concentration?: string;
  hazards: string[];
  disposalCategory: DisposalCategory;
  disposalNotes: string;
  sdsUrl?: string;
  manufacturer: string;
  schoolAvailable: boolean;
  sds: SdsInfo;
}

export type CompatibilityStatus = 'prohibited' | 'caution' | 'verified' | 'unknown';

export interface CompatibilityRule {
  id: string;
  substanceA: string;
  substanceB: string;
  status: CompatibilityStatus;
  warning: string;
  hazardDetails?: string;
  source: string;
}

export interface IndicatorRule {
  indicator: 'BTB' | '메틸오렌지' | '페놀프탈레인';
  color: string;
  interpretation: '산성 가능성' | '중성 부근 가능성' | '염기성 가능성';
  pHRange: string;
  description: string;
}

export type ActiveTab = 'home' | 'search' | 'mixing' | 'unknown' | 'dictionary' | 'sds' | 'rules';
