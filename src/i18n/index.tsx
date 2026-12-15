import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Languages } from "lucide-react";
import type { Locale } from "../types/glossary";
import { LOCALES, dictFor, ensureDict } from "./dictionaries";
import { ensureZhTWConverter, zhTW } from "./zhTW";

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  /** 多语直译：zh 为源文，en 为第二源；ja/ko/es/fr 走字典（key = en），zh-TW 走简繁转换 */
  t: (zh: string, en: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "en",
  setLocale: () => {},
  t: (_zh, en) => en,
});

const STORAGE_KEY = "vibeatlas.locale";

/** 遮罩参数：扫入/扫出 240ms；盖满(270ms)时同步提交；提交后保持 180ms 再揭开 */
const SWITCH_DURATION = 0.24;
const COVER_MS = 270;
const HOLD_AFTER_COMMIT = 180;
const FAILSAFE = 2200;

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
    return LOCALES.some((m) => m.code === saved) ? (saved as Locale) : "en";
  } catch {
    return "en";
  }
}

/**
 * 提交切换前把所有异步依赖（zh-TW 转换器、ja/ko/es/fr 字典）等齐，
 * 这样整棵树在同一拍里换掉，不会出现「半英文半日文」的中间态。
 * 任何一块拉不到都只是回落（字典→英文、转换器→简体原样），不阻断切换。
 */
async function prepareSwitch(locale: Locale): Promise<void> {
  if (locale === "zh-TW") await ensureZhTWConverter().catch(() => {});
  await ensureDict(locale);
}

/** 首屏之前就绪：把当前语言需要的字典 / 简繁转换器先加载好，避免先渲染英文再闪一下 */
export async function primeI18n(): Promise<void> {
  await prepareSwitch(initialLocale());
}

/**
 * i18n 宿主：7 个语言区域 + localStorage 持久化 + <html lang> / <title> 同步。
 *
 * 切换编排（确定性时序）：遮罩扫入 → 盖满时提交（zh-TW 先 await 转换器，
 * flushSync 同步提交整棵树）→ 双缓冲保持 → 扫出揭开。CJK ↔ Latin 的
 * 字宽重排全部发生在遮罩盖住期间。
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [switching, setSwitching] = useState(false);
  const pendingRef = useRef<Locale | null>(null);
  const localeRef = useRef(locale);
  const timers = useRef<number[]>([]);
  const reducedMotion = !!useReducedMotion();

  localeRef.current = locale;

  const persist = useCallback((l: Locale) => {
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // 隐私模式等场景下静默失败
    }
  }, []);

  const applyLocale = useCallback(
    (l: Locale) => {
      setLocaleState(l);
      persist(l);
    },
    [persist],
  );

  /** 提交完成后保持一拍再揭开遮罩（纯定时器链，无 rAF 依赖） */
  const releaseAfterCommit = useCallback(() => {
    timers.current.push(
      window.setTimeout(() => {
        pendingRef.current = null;
        setSwitching(false);
      }, HOLD_AFTER_COMMIT),
    );
  }, []);

  const setLocale = useCallback(
    (l: Locale) => {
      if (l === localeRef.current || pendingRef.current) return;
      if (reducedMotion) {
        void prepareSwitch(l).then(() => applyLocale(l));
        return;
      }
      pendingRef.current = l;
      setSwitching(true);
      timers.current.push(
        window.setTimeout(() => {
          if (pendingRef.current !== l) return;
          void prepareSwitch(l).then(() => {
            if (pendingRef.current !== l) return;
            flushSync(() => setLocaleState(l));
            persist(l);
            releaseAfterCommit();
          });
        }, COVER_MS),
      );
      // 兜底：极端场景（如标签页隐藏导致 rAF/网络停摆）时强制完成切换
      // （此时字典可能尚未到位，界面暂时回落英文，下次重渲染时自动变成译文）
      timers.current.push(
        window.setTimeout(() => {
          if (pendingRef.current === l) {
            pendingRef.current = null;
            setSwitching(false);
            applyLocale(l);
          }
        }, FAILSAFE),
      );
    },
    [applyLocale, reducedMotion],
  );

  // 卸载时清理挂起的定时器
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  useEffect(() => {
    const meta = LOCALES.find((m) => m.code === locale) ?? LOCALES[0];
    document.documentElement.lang = meta.lang;
    document.title = meta.title;
  }, [locale]);

  const t = useCallback(
    (zh: string, en: string) => {
      if (locale === "zh") return zh;
      if (locale === "zh-TW") return zhTW(zh);
      if (locale === "en") return en;
      return dictFor(locale)?.[en] ?? en;
    },
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return (
    <I18nContext.Provider value={value}>
      {children}
      {/* 语言切换遮罩：盖住字宽重排的瞬间 */}
      <AnimatePresence>
        {switching && (
          <motion.div
            key="locale-curtain"
            aria-hidden
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: SWITCH_DURATION, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[80] grid place-items-center bg-slate-900/95 backdrop-blur-sm"
          >
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.16 }}
              className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.3em] text-sky-400"
            >
              <Languages size={16} />
              {LOCALES.find((m) => m.code === pendingRef.current)?.label ?? ""}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
