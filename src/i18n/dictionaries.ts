/** 语言清单与 UI 字典（ja/ko/es/fr 以英文字符串为 key，未命中回落英文） */
import type { Locale } from "../types/glossary";
import { DICT_JA } from "./dict-ja";
import { DICT_KO } from "./dict-ko";
import { DICT_ES } from "./dict-es";
import { DICT_FR } from "./dict-fr";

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

/** UI 字典：仅 ja/ko/es/fr 需要（zh 走源文、zh-TW 走 opencc、en 即 key 本身） */
export const UI_DICT: Partial<Record<Locale, Record<string, string>>> = {
  ja: DICT_JA,
  ko: DICT_KO,
  es: DICT_ES,
  fr: DICT_FR,
};
