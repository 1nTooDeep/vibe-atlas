import { Languages } from "lucide-react";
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
import type { Locale } from "../types/glossary";

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  /** 双语直译：t("中文文案", "English copy") —— 按当前语言返回其一 */
  t: (zh: string, en: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "zh",
  setLocale: () => {},
  t: (zh) => zh,
});

const STORAGE_KEY = "vibeatlas.locale";

const TITLES: Record<Locale, string> = {
  zh: "VibeAtlas · 写给 Vibe Coder 的前端视觉术语图鉴",
  en: "VibeAtlas · Frontend Visual Glossary for Vibe Coders",
};

/** 遮罩参数：扫入/扫出 240ms；盖满(270ms)时同步提交；提交后保持 180ms 再揭开 */
const SWITCH_DURATION = 0.24;
const COVER_MS = 270;
const HOLD_AFTER_COMMIT = 180;
const FAILSAFE = 1800;

function initialLocale(): Locale {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "zh";
  } catch {
    return "zh";
  }
}

/**
 * i18n 宿主：语言状态 + localStorage 持久化 + <html lang> / <title> 同步。
 *
 * 切换编排（确定性时序，无定时器竞态）：
 *   遮罩扫入 → onAnimationComplete("cover")（盖满）→ flushSync 同步提交
 *   locale（重页面也不会被时间切片拖长）→ 双 rAF 确认上屏 → 保持
 *   HOLD_AFTER_COMMIT → 遮罩扫出揭开新布局。
 *
 * CJK ↔ Latin 的字宽重排全部发生在遮罩盖住期间，用户看不到跳变。
 * prefers-reduced-motion 时跳过动画直接切换；标签页隐藏等 rAF 停摆场景由
 * FAILSAFE 兜底强制完成。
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

  /** 提交完成后保持一拍再揭开（纯定时器链，无 rAF 依赖，headless/后台同样可靠） */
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
      // 同语言或切换进行中：忽略（连点防抖）
      if (l === localeRef.current || pendingRef.current) return;
      if (reducedMotion) {
        applyLocale(l);
        return;
      }
      pendingRef.current = l;
      setSwitching(true);
      // 遮罩盖满（COVER_MS）后：flushSync 同步提交整棵树 —— 揭开之前
      // 新内容必然已上屏，重页面也不会被并发渲染时间切片拖长。
      timers.current.push(
        window.setTimeout(() => {
          flushSync(() => setLocaleState(l));
          persist(l);
          releaseAfterCommit();
        }, COVER_MS),
      );
      // 兜底：极端场景（如标签页隐藏导致 rAF 停摆）时强制完成切换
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
    [applyLocale, persist, reducedMotion],
  );

  // 卸载时清理挂起的定时器
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
    document.title = TITLES[locale];
  }, [locale]);

  const t = useCallback((zh: string, en: string) => (locale === "en" ? en : zh), [locale]);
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
              {pendingRef.current === "en" ? "ENGLISH" : "中文"}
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
