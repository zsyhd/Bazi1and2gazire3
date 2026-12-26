export type ItemId = 'soup' | 'icecream' | 'lantern';
export type ClueType = 'snow' | 'sun' | 'moon';
export type CustomerSpecies = 'penguin' | 'turtle' | 'crab' | 'seahorse' | 'whale';
export type QuizAnswerType = 'classification' | 'regression';
export type FeatureKind = 'temp_hot' | 'temp_cold' | 'night_clock';

export interface ShopItem {
  id: ItemId;
  labelFa: string;
  unitFa: string;
  clueIcon: ClueType;
  liquidColor: string;
  liquidWaveBack: string;
  liquidHighlight: string;
  buttonBg: string;
}

export interface PatternCard {
  inputLabelFa: string;
  outputCount: number | null; // null = today's unseen '?' sample to predict!
}

export interface CustomerConfig {
  id: string;
  species: CustomerSpecies;
  nameFa: string;
  clue: ClueType;
  correctItem: ItemId;
  options: ItemId[];
  featureKind: FeatureKind;
  featureLevel: number; // 1..10 gauge bar fill (or clock hour position)
  featureBadgeFa: string; // exact badge shown on wall gauge & '?' wall card
  patternCards: PatternCard[]; // 3 past data examples + 1 unseen '?' sample
  targetCount: number; // 1..10 countable treats predicted from pattern
  sizeScale: number;
  failReaction: 'freeze' | 'sweat' | 'dark';
  wrongCategoryHintFa: string;
  patternHintFa: string;
}

export interface RealWorldQuizItem {
  id: string;
  icon:
    | 'fruit_type'
    | 'fruit_weight'
    | 'weather_choice'
    | 'weather_temp'
    | 'cat_or_dog'
    | 'school_minutes';
  pairLabelFa: string;
  promptFa: string;
  sampleOutputFa: string;
  correctType: QuizAnswerType;
  hintFa: string;
}

export const MAX_COUNT = 10;
export const MIN_COUNT = 1;

export const ITEMS: Record<ItemId, ShopItem> = {
  icecream: {
    id: 'icecream',
    labelFa: 'بستنیِ دریایی',
    unitFa: 'بستنی',
    clueIcon: 'sun',
    liquidColor: '#2A9D8F',
    liquidWaveBack: '#6EC5B8',
    liquidHighlight: '#FDF6E9',
    buttonBg: '#6EC5B8',
  },
  soup: {
    id: 'soup',
    labelFa: 'سوپِ داغ',
    unitFa: 'کوفته',
    clueIcon: 'snow',
    liquidColor: '#E76F51',
    liquidWaveBack: '#F4A261',
    liquidHighlight: '#E9C46A',
    buttonBg: '#F4A261',
  },
  lantern: {
    id: 'lantern',
    labelFa: 'چراغِ شب‌تاب',
    unitFa: 'شب‌تاب',
    clueIcon: 'moon',
    liquidColor: '#E9C46A',
    liquidWaveBack: '#F4A261',
    liquidHighlight: '#FDF6E9',
    buttonBg: '#E9C46A',
  },
};

/**
 * 5 Weather-Unified Pattern-Discovery Rounds ("حدس بزن، پیش‌بینی کن!"):
 * - Round 1 (Turtle): Hot Temp -> Sea Ice Cream (20°->2, 25°->4, 30°->6, 35°->? => 8)
 * - Round 2 (Penguin): Cold Temp -> Soup Meatballs (12°->2, 8°->4, 4°->?, 0°->8 => 6)
 * - Round 3 (Crab): Night Clock -> Fireflies (ساعت ۸->2, ساعت ۹->3, ساعت ۱۰->?, ساعت ۱۱->5 => 4)
 * - Round 4 (Seahorse): Freezing Temp -> Soup Meatballs (18°->1, 14°->3, 10°->5, 6°->? => 7)
 * - Round 5 (Little Whale): Peak Hot Temp -> Sea Ice Cream (25°->3, 30°->5, 35°->7, 40°->? => 9)
 */
export const CUSTOMERS: CustomerConfig[] = [
  {
    id: 'turtle',
    species: 'turtle',
    nameFa: 'لاک‌پشت',
    clue: 'sun',
    correctItem: 'icecream',
    options: ['icecream', 'soup'],
    featureKind: 'temp_hot',
    featureLevel: 8,
    featureBadgeFa: '۳۵°',
    patternCards: [
      { inputLabelFa: '۲۰°', outputCount: 2 },
      { inputLabelFa: '۲۵°', outputCount: 4 },
      { inputLabelFa: '۳۰°', outputCount: 6 },
      { inputLabelFa: '۳۵°', outputCount: null },
    ],
    targetCount: 8,
    sizeScale: 0.9,
    failReaction: 'sweat',
    wrongCategoryHintFa: 'هوا گرمه! بستنیِ دریایی می‌خواد!',
    patternHintFa: 'الگو ۲ تا ۲ تا زیاد می‌شه: ۲، ۴، ۶، پس ۸!',
  },
  {
    id: 'penguin',
    species: 'penguin',
    nameFa: 'پنگوئن',
    clue: 'snow',
    correctItem: 'soup',
    options: ['icecream', 'soup', 'lantern'],
    featureKind: 'temp_cold',
    featureLevel: 2,
    featureBadgeFa: '۴°',
    patternCards: [
      { inputLabelFa: '۱۲°', outputCount: 2 },
      { inputLabelFa: '۸°', outputCount: 4 },
      { inputLabelFa: '۴°', outputCount: null },
      { inputLabelFa: '۰°', outputCount: 8 },
    ],
    targetCount: 6,
    sizeScale: 0.78,
    failReaction: 'freeze',
    wrongCategoryHintFa: 'هوا برفیه! سوپِ داغ می‌خواد!',
    patternHintFa: 'بینِ ۴ و ۸، عددِ وسطش ۶ می‌شه!',
  },
  {
    id: 'crab',
    species: 'crab',
    nameFa: 'خرچنگ',
    clue: 'moon',
    correctItem: 'lantern',
    options: ['icecream', 'soup', 'lantern'],
    featureKind: 'night_clock',
    featureLevel: 10,
    featureBadgeFa: 'ساعت ۱۰',
    patternCards: [
      { inputLabelFa: 'ساعت ۸', outputCount: 2 },
      { inputLabelFa: 'ساعت ۹', outputCount: 3 },
      { inputLabelFa: 'ساعت ۱۰', outputCount: null },
      { inputLabelFa: 'ساعت ۱۱', outputCount: 5 },
    ],
    targetCount: 4,
    sizeScale: 0.7,
    failReaction: 'dark',
    wrongCategoryHintFa: 'شبه و تاریکه! چراغِ شب‌تاب می‌خواد!',
    patternHintFa: 'بینِ ۳ و ۵، عددِ وسطش ۴ می‌شه!',
  },
  {
    id: 'seahorse',
    species: 'seahorse',
    nameFa: 'اسب دریایی',
    clue: 'snow',
    correctItem: 'soup',
    options: ['icecream', 'soup', 'lantern'],
    featureKind: 'temp_cold',
    featureLevel: 3,
    featureBadgeFa: '۶°',
    patternCards: [
      { inputLabelFa: '۱۸°', outputCount: 1 },
      { inputLabelFa: '۱۴°', outputCount: 3 },
      { inputLabelFa: '۱۰°', outputCount: 5 },
      { inputLabelFa: '۶°', outputCount: null },
    ],
    targetCount: 7,
    sizeScale: 0.82,
    failReaction: 'freeze',
    wrongCategoryHintFa: 'خیلی سرده! سوپِ داغ می‌خواد!',
    patternHintFa: '۱، ۳، ۵، بعدی ۲ تا بیشتر می‌شه: ۷!',
  },
  {
    id: 'whale',
    species: 'whale',
    nameFa: 'نهنگِ کوچک',
    clue: 'sun',
    correctItem: 'icecream',
    options: ['icecream', 'soup', 'lantern'],
    featureKind: 'temp_hot',
    featureLevel: 10,
    featureBadgeFa: '۴۰°',
    patternCards: [
      { inputLabelFa: '۲۵°', outputCount: 3 },
      { inputLabelFa: '۳۰°', outputCount: 5 },
      { inputLabelFa: '۳۵°', outputCount: 7 },
      { inputLabelFa: '۴۰°', outputCount: null },
    ],
    targetCount: 9,
    sizeScale: 0.98,
    failReaction: 'sweat',
    wrongCategoryHintFa: 'هوا خیلی داغه! بستنیِ دریایی می‌خواد!',
    patternHintFa: '۳، ۵، ۷، بعدی ۲ تا بیشتر می‌شه: ۹!',
  },
];

/**
 * Game 2 Finale ("دسته‌بندی یا پیش‌بینی؟ — میزِ مرتب‌سازیِ عمو اختاپوس"):
 * 6 Contrast-Pair Cards (3 golden pairs) comparing Classification vs Regression side by side!
 */
export const REAL_WORLD_QUIZ: RealWorldQuizItem[] = [
  {
    id: 'fruit-type',
    icon: 'fruit_type',
    pairLabelFa: 'میوه‌ها',
    promptFa: 'این میوه سیبه یا موزه؟',
    sampleOutputFa: 'سیب / موز',
    correctType: 'classification',
    hintFa: 'اسمِ میوه رو انتخاب می‌کنیم، پس می‌ره توی صندوقِ دسته‌بندی!',
  },
  {
    id: 'fruit-weight',
    icon: 'fruit_weight',
    pairLabelFa: 'میوه‌ها',
    promptFa: 'وزنِ این هندوانه چند کیلوئه؟',
    sampleOutputFa: '۵ کیلو',
    correctType: 'regression',
    hintFa: 'وزن یه عدده (مثلاً ۵ کیلو)، پس می‌ره روی ترازوی رگرسیون!',
  },
  {
    id: 'weather-group',
    icon: 'weather_choice',
    pairLabelFa: 'هواشناسی',
    promptFa: 'فردا هوا آفتابیه یا بارانی؟',
    sampleOutputFa: 'آفتابی / بارانی',
    correctType: 'classification',
    hintFa: 'بینِ دو گروه انتخاب می‌کنیم، پس می‌ره توی صندوقِ دسته‌بندی!',
  },
  {
    id: 'weather-temp',
    icon: 'weather_temp',
    pairLabelFa: 'هواشناسی',
    promptFa: 'دمای هوای فردا چند درجه‌ست؟',
    sampleOutputFa: '۲۸ درجه',
    correctType: 'regression',
    hintFa: 'دما یه عدده (مثلاً ۲۸ درجه)، پس می‌ره روی ترازوی رگرسیون!',
  },
  {
    id: 'cat-or-dog',
    icon: 'cat_or_dog',
    pairLabelFa: 'روزمره',
    promptFa: 'توی این عکس، گربه‌ست یا سگ؟',
    sampleOutputFa: 'گربه / سگ',
    correctType: 'classification',
    hintFa: 'اینجا اسمِ حیوون رو می‌گیم، پس می‌ره توی صندوقِ دسته‌بندی!',
  },
  {
    id: 'school-minutes',
    icon: 'school_minutes',
    pairLabelFa: 'روزمره',
    promptFa: 'از خونه تا مدرسه چند دقیقه راهه؟',
    sampleOutputFa: '۱۵ دقیقه',
    correctType: 'regression',
    hintFa: 'زمانِ راه یه عدده (مثلاً ۱۵ دقیقه)، پس می‌ره روی ترازوی رگرسیون!',
  },
];

export function toPersianDigits(num: number): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(Math.round(num)).replace(/\d/g, (d) => digits[Number(d)]);
}
