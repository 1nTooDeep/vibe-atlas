/** 语言清单与 UI 字典（ja/ko/es/fr 以英文字符串为 key，未命中回落英文） */
import type { Locale } from "../types/glossary";

export interface LocaleMeta {
  code: Locale;
  /** 菜单里的本族语名称 */
  label: string;
  /** 切换按钮上的短代码 */
  short: string;
  /** <html lang> */
  lang: string;
  /** document.title */
  title: string;
}

export const LOCALES: LocaleMeta[] = [
  {
    code: "zh",
    label: "简体中文",
    short: "中",
    lang: "zh-CN",
    title: "VibeAtlas · 写给 Vibe Coder 的前端视觉术语图鉴",
  },
  {
    code: "zh-TW",
    label: "繁體中文",
    short: "繁",
    lang: "zh-TW",
    title: "VibeAtlas · 寫給 Vibe Coder 的前端視覺術語圖鑑",
  },
  {
    code: "en",
    label: "English",
    short: "EN",
    lang: "en",
    title: "VibeAtlas · Frontend Visual Glossary for Vibe Coders",
  },
  {
    code: "ja",
    label: "日本語",
    short: "JA",
    lang: "ja",
    title: "VibeAtlas · フロントエンド視覚用語図鑑",
  },
  {
    code: "ko",
    label: "한국어",
    short: "KO",
    lang: "ko",
    title: "VibeAtlas · 프론트엔드 시각 용어 도감",
  },
  {
    code: "es",
    label: "Español",
    short: "ES",
    lang: "es",
    title: "VibeAtlas · Glosario visual de frontend",
  },
  {
    code: "fr",
    label: "Français",
    short: "FR",
    lang: "fr",
    title: "VibeAtlas · Glossaire visuel du frontend",
  },
];

/**
 * UI 字典：仅 ja/ko/es/fr 需要（zh 走源文、zh-TW 走 opencc、en 即 key 本身）。
 * 四份字典合计约 150KB 源码，而绝大多数访客只用一种语言，所以按需动态加载：
 * 首屏只带上当前语言，切换时再拉对应字典。
 */
const DICT_LOADERS: Partial<Record<Locale, () => Promise<Record<string, string>>>> = {
  ja: () => import("./dict-ja").then((m) => m.DICT_JA),
  ko: () => import("./dict-ko").then((m) => m.DICT_KO),
  es: () => import("./dict-es").then((m) => m.DICT_ES),
  fr: () => import("./dict-fr").then((m) => m.DICT_FR),
};

const loadedDicts = new Map<Locale, Record<string, string>>();

/** 同步读取已就绪的字典（未就绪时调用方回落英文） */
export function dictFor(locale: Locale): Record<string, string> | undefined {
  return loadedDicts.get(locale);
}

/** 按需下载某个语言的字典；重复调用命中缓存。拉取失败时保持未就绪（界面回落英文） */
export async function ensureDict(locale: Locale): Promise<void> {
  const load = DICT_LOADERS[locale];
  if (!load || loadedDicts.has(locale)) return;
  try {
    loadedDicts.set(locale, await load());
  } catch {
    // 旧页面 + 新部署导致 chunk 404 等情况：不阻断界面，下次切换会重试
  }
}

/** 预热全部字典（语言菜单打开时调用，让点击切换即刻生效） */
export function prefetchDicts(): void {
  for (const locale of Object.keys(DICT_LOADERS) as Locale[]) void ensureDict(locale);
}
