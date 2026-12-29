/**
 * Bilingual Zi Wei Dou Shu (Purple Star Astrology) dictionary & shared response types.
 *
 * Commercial safety:
 * - Contains only standard astronomical/traditional terminology and original English glosses.
 * - Zero verbatim course quotes (`ni_quote` / `docs/tianji-ziwei/` CC BY-NC-SA 4.0) are included.
 */

import type { SiHua, StarBrightness } from './types';

export interface StarTerm {
  en: string;
  zh: string;
  archetype?: string;
  group?: 'Emperor Series (Bei Dou)' | 'Treasury Series (Nan Dou)' | 'Lucky Auxiliary' | 'Challenging (Sha)' | 'Minor';
}

export const MAIN_STAR_TERMS: Record<string, StarTerm> = {
  '紫微': { en: 'Zi Wei', zh: '紫微', archetype: 'Emperor · Authority', group: 'Emperor Series (Bei Dou)' },
  '天机': { en: 'Tian Ji', zh: '天机', archetype: 'Pivot · Strategy', group: 'Emperor Series (Bei Dou)' },
  '太阳': { en: 'Tai Yang', zh: '太阳', archetype: 'Sun · Radiance', group: 'Emperor Series (Bei Dou)' },
  '武曲': { en: 'Wu Qu', zh: '武曲', archetype: 'Finance · Resolve', group: 'Emperor Series (Bei Dou)' },
  '天同': { en: 'Tian Tong', zh: '天同', archetype: 'Harmony · Ease', group: 'Emperor Series (Bei Dou)' },
  '廉贞': { en: 'Lian Zhen', zh: '廉贞', archetype: 'Principles · Magnetism', group: 'Emperor Series (Bei Dou)' },
  '天府': { en: 'Tian Fu', zh: '天府', archetype: 'Treasury · Stewardship', group: 'Treasury Series (Nan Dou)' },
  '太阴': { en: 'Tai Yin', zh: '太阴', archetype: 'Moon · Depth', group: 'Treasury Series (Nan Dou)' },
  '贪狼': { en: 'Tan Lang', zh: '贪狼', archetype: 'Desire · Versatility', group: 'Treasury Series (Nan Dou)' },
  '巨门': { en: 'Ju Men', zh: '巨门', archetype: 'Voice · Inquiry', group: 'Treasury Series (Nan Dou)' },
  '天相': { en: 'Tian Xiang', zh: '天相', archetype: 'Seal · Diplomacy', group: 'Treasury Series (Nan Dou)' },
  '天梁': { en: 'Tian Liang', zh: '天梁', archetype: 'Shelter · Wisdom', group: 'Treasury Series (Nan Dou)' },
  '七杀': { en: 'Qi Sha', zh: '七杀', archetype: 'General · Decisiveness', group: 'Treasury Series (Nan Dou)' },
  '破军': { en: 'Po Jun', zh: '破军', archetype: 'Vanguard · Renewal', group: 'Treasury Series (Nan Dou)' },
};

export const MINOR_STAR_TERMS: Record<string, string> = {
  '左辅': 'Zuo Fu',
  '右弼': 'You Bi',
  '文昌': 'Wen Chang',
  '文曲': 'Wen Qu',
  '天魁': 'Tian Kui',
  '天钺': 'Tian Yue',
  '禄存': 'Lu Cun',
  '天马': 'Tian Ma',
  '擎羊': 'Qing Yang',
  '陀罗': 'Tuo Luo',
  '火星': 'Huo Xing',
  '铃星': 'Ling Xing',
  '地空': 'Di Kong',
  '地劫': 'Di Jie',
  '红鸾': 'Hong Luan',
  '天喜': 'Tian Xi',
  '天刑': 'Tian Xing',
  '天姚': 'Tian Yao',
  '阴煞': 'Yin Sha',
  '天哭': 'Tian Ku',
  '天虚': 'Tian Xu',
  '龙池': 'Long Chi',
  '凤阁': 'Feng Ge',
  '台辅': 'Tai Fu',
  '封诰': 'Feng Gao',
  '恩光': 'En Guang',
  '天贵': 'Tian Gui',
  '三台': 'San Tai',
  '八座': 'Ba Zuo',
  '天才': 'Tian Cai',
  '天寿': 'Tian Shou',
  '孤辰': 'Gu Chen',
  '寡宿': 'Gua Su',
  '解神': 'Jie Shen',
  '天巫': 'Tian Wu',
  '天月': 'Tian Yue*',
  '天德': 'Tian De',
  '月德': 'Yue De',
  '年解': 'Nian Jie',
  '咸池': 'Xian Chi',
  '华盖': 'Hua Gai',
  '劫煞': 'Jie Sha',
  '大耗': 'Da Hao',
  '天福': 'Tian Fu*',
  '天官': 'Tian Guan',
  '天空': 'Tian Kong',
  '旬空': 'Xun Kong',
  '副旬': 'Fu Xun',
  '截空': 'Jie Kong',
  '副截': 'Fu Jie',
  '蜚廉': 'Fei Lian',
  '破碎': 'Po Sui',
  '天使': 'Tian Shi',
  '天伤': 'Tian Shang',
  '龙德': 'Long De',
  '天厨': 'Tian Chu',
  '月煞': 'Yue Sha',
  '年马': 'Nian Ma',
  '红艳': 'Hong Yan',
  '月空': 'Yue Kong',
  '天德贵人': 'Tian De',
};

export const PALACE_EN: Record<string, { short: string; full: string; domain: string }> = {
  '命宫': { short: 'Life', full: 'Life Palace', domain: 'Core temperament, self-direction, and lifelong baseline' },
  '兄弟': { short: 'Siblings', full: 'Siblings & Peers', domain: 'Siblings, close collaborators, and liquid cash flow' },
  '夫妻': { short: 'Spouse', full: 'Spouse & Partnership', domain: 'Romantic dynamics, partner traits, and marriage timing' },
  '子女': { short: 'Children', full: 'Children & Legacy', domain: 'Offspring, creative output, and mentorship bonds' },
  '财帛': { short: 'Wealth', full: 'Wealth Palace', domain: 'Earning style, resource flow, and financial habits' },
  '疾厄': { short: 'Health', full: 'Health & Body', domain: 'Constitution, stress load, and physical rhythm' },
  '迁移': { short: 'Travel', full: 'Travel & Outer World', domain: 'Social impression, relocation, and opportunities abroad' },
  '仆役': { short: 'Friends', full: 'Allies & Network', domain: 'Friendships, teams, employees, and public support' },
  '交友': { short: 'Friends', full: 'Allies & Network', domain: 'Friendships, teams, employees, and public support' },
  '官禄': { short: 'Career', full: 'Career Palace', domain: 'Work style, vocation, ambition, and professional arc' },
  '田宅': { short: 'Property', full: 'Property & Home', domain: 'Real assets, home sanctuary, and family accumulation' },
  '福德': { short: 'Mind', full: 'Mind & Wellbeing', domain: 'Inner peace, mental habits, and emotional recovery' },
  '父母': { short: 'Parents', full: 'Parents & Mentors', domain: 'Elders, formal education, contracts, and institutions' },
};

export const STEM_EN = ['Jia', 'Yi', 'Bing', 'Ding', 'Wu', 'Ji', 'Geng', 'Xin', 'Ren', 'Gui'];
export const BRANCH_EN = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai'];
export const BRANCH_ZODIAC = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];

export const BRIGHTNESS_EN: Record<StarBrightness, { label: string; short: string; tone: 'strong' | 'neutral' | 'weak' }> = {
  '庙': { label: 'Temple (Peak)', short: 'Miao', tone: 'strong' },
  '旺': { label: 'Radiant (High)', short: 'Wang', tone: 'strong' },
  '得': { label: 'Favorable', short: 'De', tone: 'strong' },
  '利': { label: 'Advantageous', short: 'Li', tone: 'neutral' },
  '平': { label: 'Balanced', short: 'Ping', tone: 'neutral' },
  '地': { label: 'Grounded', short: 'Di', tone: 'neutral' },
  '闲': { label: 'Idle', short: 'Xian', tone: 'neutral' },
  '不': { label: 'Subdued', short: 'Bu', tone: 'weak' },
  '陷': { label: 'Fallen (Low)', short: 'Xian', tone: 'weak' },
};

export const SIHUA_EN: Record<SiHua, { en: string; short: string; gloss: string; colorKey: 'lu' | 'quan' | 'ke' | 'ji' }> = {
  '禄': { en: 'Hua Lu', short: 'Lu', gloss: 'Abundance · Flow', colorKey: 'lu' },
  '权': { en: 'Hua Quan', short: 'Quan', gloss: 'Authority · Drive', colorKey: 'quan' },
  '科': { en: 'Hua Ke', short: 'Ke', gloss: 'Clarity · Merit', colorKey: 'ke' },
  '忌': { en: 'Hua Ji', short: 'Ji', gloss: 'Focus · Friction', colorKey: 'ji' },
};

export const WUXING_JU_EN: Record<number, string> = {
  2: 'Water 2nd Bureau',
  3: 'Wood 3rd Bureau',
  4: 'Metal 4th Bureau',
  5: 'Earth 5th Bureau',
  6: 'Fire 6th Bureau',
};

export const YINYANG_GENDER_EN: Record<string, string> = {
  '阳男': 'Yang Male',
  '阴男': 'Yin Male',
  '阳女': 'Yang Female',
  '阴女': 'Yin Female',
};

export interface GlobalCity {
  id: string;
  label: string;
  region: string;
  longitude: number;
  utcOffsetMinutes: number;
}

export const GLOBAL_CITIES: GlobalCity[] = [
  { id: 'nyc', label: 'New York', region: 'North America', longitude: -74.006, utcOffsetMinutes: -300 },
  { id: 'la', label: 'Los Angeles', region: 'North America', longitude: -118.2437, utcOffsetMinutes: -480 },
  { id: 'sf', label: 'San Francisco', region: 'North America', longitude: -122.4194, utcOffsetMinutes: -480 },
  { id: 'chicago', label: 'Chicago', region: 'North America', longitude: -87.6298, utcOffsetMinutes: -360 },
  { id: 'toronto', label: 'Toronto', region: 'North America', longitude: -79.3832, utcOffsetMinutes: -300 },
  { id: 'vancouver', label: 'Vancouver', region: 'North America', longitude: -123.1207, utcOffsetMinutes: -480 },
  { id: 'london', label: 'London', region: 'Europe', longitude: -0.1276, utcOffsetMinutes: 0 },
  { id: 'paris', label: 'Paris', region: 'Europe', longitude: 2.3522, utcOffsetMinutes: 60 },
  { id: 'berlin', label: 'Berlin', region: 'Europe', longitude: 13.405, utcOffsetMinutes: 60 },
  { id: 'sydney', label: 'Sydney', region: 'Oceania', longitude: 151.2093, utcOffsetMinutes: 600 },
  { id: 'melbourne', label: 'Melbourne', region: 'Oceania', longitude: 144.9631, utcOffsetMinutes: 600 },
  { id: 'singapore', label: 'Singapore', region: 'Asia', longitude: 103.8198, utcOffsetMinutes: 480 },
  { id: 'tokyo', label: 'Tokyo', region: 'Asia', longitude: 139.6917, utcOffsetMinutes: 540 },
  { id: 'seoul', label: 'Seoul', region: 'Asia', longitude: 126.978, utcOffsetMinutes: 540 },
  { id: 'hongkong', label: 'Hong Kong', region: 'Asia', longitude: 114.1694, utcOffsetMinutes: 480 },
  { id: 'taipei', label: 'Taipei', region: 'Asia', longitude: 121.5654, utcOffsetMinutes: 480 },
  { id: 'shanghai', label: 'Shanghai', region: 'Asia', longitude: 121.4737, utcOffsetMinutes: 480 },
  { id: 'beijing', label: 'Beijing', region: 'Asia', longitude: 116.4074, utcOffsetMinutes: 480 },
];

export function normalizePalaceKey(name: string): string {
  if (name === '命宫') return '命宫';
  return name.endsWith('宫') ? name.slice(0, -1) : name;
}

export function getPalaceMeta(name: string) {
  return PALACE_EN[normalizePalaceKey(name)] ?? { short: name, full: name, domain: '' };
}

export function getStarEn(name: string): string {
  return MAIN_STAR_TERMS[name]?.en ?? MINOR_STAR_TERMS[name] ?? name;
}

export function getBrightnessMeta(raw?: StarBrightness) {
  return raw ? BRIGHTNESS_EN[raw] : null;
}

// Commercial-safe English glosses for classic Spouse Palace readings (no ni_quote).
export const SPOUSE_STAR_EN_SUMMARY: Record<string, string> = {
  '紫微': 'Independent, poised, and capable partner; mutual respect is essential, and later marriage tends to stabilize the bond.',
  '天机': 'Quick-minded, adaptable partner; intellectual rapport matters deeply, though mental restlessness needs room.',
  '太阳': 'Warm, principled, visible partner; generous in energy, best balanced by equal emotional reciprocity.',
  '武曲': 'Pragmatic, decisive, reliable partner; love shows through action and follow-through rather than soft rhetoric.',
  '天同': 'Gentle, affectionate, comfort-oriented partner; kindness and calm rhythms sustain loyalty over time.',
  '廉贞': 'Charismatic, strong-willed partner with high standards; intense bonding requires clear mutual boundaries.',
  '天府': 'Composed, steady, resourceful partner; builds domestic stability with a long-term mindset.',
  '太阴': 'Subtle, observant, refined partner; emotional constancy and quiet trust anchor the relationship.',
  '贪狼': 'Engaging, versatile, socially magnetic partner; shared growth and novelty prevent stagnation.',
  '巨门': 'Articulate, discerning, candid partner; honest dialogue builds trust while defensiveness erodes it.',
  '天相': 'Polished, diplomatic, considerate partner; fairness, aesthetics, and steady partnership keep balance.',
  '天梁': 'Mature, protective, principled partner; dependable through adversity while avoiding overly managerial dynamics.',
  '七杀': 'Autonomous, resilient, decisive partner; thrives on mutual respect and breathing room.',
  '破军': 'Bold, unconventional, transformative partner; best aligned with shared reinvention rather than rigid routine.',
};

export interface EnChartApiResponse {
  meta: {
    solarInput: { year: number; month: number; day: number; clockTime: string | null; city: string; dstAdjusted: boolean };
    chartDate: { year: number; month: number; day: number; hourBranch: number; hourBranchEn: string };
    lunarDate: string;
    fourPillars: [string, string, string, string] | null;
    wuxingJu: number;
    wuxingJuEn: string;
    yinYangGenderEn: string;
    mingZhu: string;
    mingZhuEn: string;
    shenZhu: string;
    shenZhuEn: string;
    mingGongBranch: number;
    shenGongBranch: number;
    currentAge: number;
    currentDaXianIndex: number;
    leapMonth: string;
    lateZishi: string;
    trueSolarNote: string;
  };
  summary: {
    lifeStars: string[];
    lifeStarsEn: string[];
    keywordsZh: string[];
    natureZh: string;
  };
  palaces: Array<{
    branch: number;
    branchEn: string;
    zodiac: string;
    stem: number;
    stemEn: string;
    nameZh: string;
    shortEn: string;
    fullEn: string;
    domain: string;
    isMingGong: boolean;
    isShenGong: boolean;
    isEmpty: boolean;
    borrowedFromBranch?: number;
    borrowedFromName?: string;
    borrowedStars?: string[];
    oppositeBranch: number;
    daXianAge?: [number, number];
    isCurrentDaXian?: boolean;
    boshiShen: { zh: string; en: string };
    suiQianShen: { zh: string; en: string };
    jiangQianShen: { zh: string; en: string };
    stars: Array<{
      nameZh: string;
      nameEn: string;
      type: 'major' | 'minor' | 'lucky' | 'sha';
      siHua?: SiHua;
      siHuaEn?: { en: string; short: string; gloss: string; colorKey: 'lu' | 'quan' | 'ke' | 'ji' };
      brightness?: 'bright' | 'normal' | 'dim';
      brightnessRaw?: StarBrightness;
      brightnessMeta?: { label: string; short: string; tone: 'strong' | 'neutral' | 'weak' } | null;
    }>;
  }>;
  patterns: Array<{
    name: string;
    titleEn: string;
    level: 'excellent' | 'good' | 'neutral' | 'caution';
    description: string;
    summaryEn: string;
    palaces: string[];
    palacesEn: string[];
    conditions?: {
      required: string[];
      bonus?: string[];
      breaking?: string[];
    };
    source?: string;
    sourceEn?: string;
  }>;
  classicalTables: {
    dingGui: Array<{ no: number; name: string; titleEn: string; summaryEn: string; note: string; status: string; statusEn: string }>;
    dingFu: Array<{ no: number; name: string; titleEn: string; summaryEn: string; note: string; status: string; statusEn: string }>;
    dingPin: Array<{ no: number; name: string; titleEn: string; summaryEn: string; note: string; status: string; statusEn: string }>;
    dingZa: Array<{
      no: number;
      name: string;
      titleEn: string;
      summaryEn: string;
      note: string;
      status: string;
      statusEn: string;
      unit: '大限' | '流年';
      unitEn: 'Decade' | 'Annual';
      startAge?: number;
      endAge?: number;
      palaceName?: string;
      palaceNameEn?: string;
      detail?: string;
      isCurrent: boolean;
    }>;
    totals: {
      dingGuiJudgeable: number;
      dingFuJudgeable: number;
      dingPinJudgeable: number;
      dingZaJudgeable: number;
    };
  };
  daXians: Array<{
    index: number;
    startAge: number;
    endAge: number;
    startYear: number | null;
    palaceBranch: number;
    palaceNameZh: string;
    palaceNameEn: string;
    stemEn: string;
    branchEn: string;
    isCurrent: boolean;
    siHua?: {
      lu: string;
      luEn: string;
      quan: string;
      quanEn: string;
      ke: string;
      keEn: string;
      ji: string;
      jiEn: string;
    };
  }>;
  spouseReading: {
    palaceStars: Array<{
      nameZh: string;
      nameEn: string;
      borrowed: boolean;
      enSummary: string;
      enFavorable: string;
      enCaution: string;
      enTraits: string;
      enTiming: string;
      zhSummary: string;
      good: string;
      bad: string;
      spouseTraits: string;
      timing: string;
    }>;
    siHuaImpacts: Array<{
      siHua: SiHua;
      siHuaEn: string;
      starEn: string;
      starZh: string;
      enDetail: string;
      zhDetail: string;
    }>;
  };
  classicalExcerpts: Array<{
    id: string;
    bookTitle: string;
    bookTitleEn: string;
    chapterTitle: string;
    text: string;
    matchedTerm: string;
    matchedTermEn: string;
  }>;
}
