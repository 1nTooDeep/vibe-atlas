import { TERM_MAP } from "../data/all-terms";
import { RECIPES } from "../data/recipes";

const STORAGE_KEY = "vibeatlas.mixer";

export interface MixerState {
  ids: string[];
  recipeId: string | null;
}

function sanitizeIds(ids: unknown): string[] {
  if (!Array.isArray(ids)) return [];
  const seen = new Set<string>();
  const valid: string[] = [];
  for (const item of ids) {
    if (typeof item === "string" && TERM_MAP.has(item) && !seen.has(item)) {
      seen.add(item);
      valid.push(item);
    }
  }
  return valid;
}

function sanitizeRecipeId(recipeId: unknown): string | null {
  if (typeof recipeId !== "string") return null;
  return RECIPES.some((r) => r.id === recipeId) ? recipeId : null;
}

/**
 * 读取初始配方车状态：
 * 1. 若 URL 带有 ?mix= 或 ?recipe=，优先以分享链接为准（并标记 fromUrl = true）；
 * 2. 否则从 localStorage 恢复上次保存的配方。
 */
export function loadInitialMixerState(): MixerState & { fromUrl: boolean } {
  const params = new URLSearchParams(window.location.search);
  const rawMix = params.get("mix");
  const rawRecipe = params.get("recipe");

  if (rawMix !== null || rawRecipe !== null) {
    const ids = rawMix ? sanitizeIds(rawMix.split(",").map((s) => s.trim())) : [];
    const recipeId = sanitizeRecipeId(rawRecipe);
    if (ids.length > 0 || recipeId !== null) {
      return { ids, recipeId, fromUrl: true };
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { ids?: unknown; recipeId?: unknown };
      return {
        ids: sanitizeIds(parsed.ids),
        recipeId: sanitizeRecipeId(parsed.recipeId),
        fromUrl: false,
      };
    }
  } catch {
    // 隐私模式或存储损坏时静默降级
  }

  return { ids: [], recipeId: null, fromUrl: false };
}

export function saveMixerState(state: MixerState): void {
  try {
    if (state.ids.length === 0 && state.recipeId === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // 隐私模式等场景下静默失败
  }
}

/** 生成包含当前配方词条与场景的分享链接（保留 ?module= 等其他查询参数） */
export function buildMixerShareUrl(state: MixerState): string {
  const params = new URLSearchParams(window.location.search);
  if (state.ids.length > 0) params.set("mix", state.ids.join(","));
  else params.delete("mix");

  if (state.recipeId) params.set("recipe", state.recipeId);
  else params.delete("recipe");

  const qs = params.toString();
  return `${window.location.origin}${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
}

/** 从当前浏览器地址栏清除 ?mix= 与 ?recipe= 参数（清空配方车时调用） */
export function clearMixerUrlParams(): void {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("mix") && !params.has("recipe")) return;
  params.delete("mix");
  params.delete("recipe");
  const qs = params.toString();
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
  );
}
