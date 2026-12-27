#!/usr/bin/env node
/**
 * 数据完整性检查：词条 / Demo / 英文覆盖层 / 模块 / 配方 之间的一致性断言。
 *
 * 这些关系以前全靠人肉维护（99 个词条 × 7 个语言区域），加一个新词条要同时
 * 动 4 个文件且没有任何提示。现在把它们变成可执行的断言：`npm run check`。
 *
 * 词条数据本身用 esbuild 打包成临时 ESM 再 import（Node 不能直接吃 .ts）；
 * registry.tsx 与 i18n 调用点用正则读源码 —— 不引入额外依赖。
 */
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const problems = [];
const fail = (msg) => problems.push(msg);

/** 打包纯数据层，避免在 Node 里解析 TS */
async function loadData() {
  const dir = await mkdtemp(path.join(tmpdir(), "vibeatlas-check-"));
  const outfile = path.join(dir, "data.mjs");
  const entry = `
    export { ALL_TERMS, TERMS_BY_MODULE } from "./src/data/all-terms.ts";
    export { MODULES } from "./src/data/modules.ts";
    export { FEATURES } from "./src/data/features.ts";
    export { RECIPES } from "./src/data/recipes.ts";
    export { EN_TERM_OVERLAYS } from "./src/data/terms/en/index.ts";
    export { EN_MODULES, EN_RECIPES } from "./src/data/en-meta.ts";
  `;
  try {
    await build({
      stdin: { contents: entry, resolveDir: ROOT, loader: "ts" },
      bundle: true,
      format: "esm",
      platform: "node",
      outfile,
      logLevel: "silent",
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** 从 registry.tsx 读出 Demo 注册表的 key（对象字面量的属性名） */
async function loadDemoKeys() {
  const src = await readFile(path.join(ROOT, "src/demos/registry.tsx"), "utf8");
  const body = src.slice(src.indexOf("DEMO_REGISTRY"));
  const keys = [...body.matchAll(/(?:^|\n)\s{2}"?([a-z][a-z0-9-]*)"?:\s*[A-Z]\w*,/g)].map((m) => m[1]);
  if (keys.length === 0) {
    fail("registry.tsx: 没解析出任何 Demo key —— 注册表结构变了，请同步更新 scripts/check-data.mjs");
  }
  return keys;
}

const { ALL_TERMS, TERMS_BY_MODULE, MODULES, FEATURES, RECIPES, EN_TERM_OVERLAYS, EN_MODULES, EN_RECIPES } =
  await loadData();
const demoKeys = await loadDemoKeys();

/* ---------- 1. 词条自身 ---------- */
const termIds = ALL_TERMS.map((t) => t.id);
const dupTerms = termIds.filter((id, i) => termIds.indexOf(id) !== i);
if (dupTerms.length) fail(`词条 id 重复: ${dupTerms.join(", ")}`);

const isKebab = (id) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id);
const REQUIRED_TEXT = ["group", "enName", "cnName", "tag", "oneLiner", "whenToUse", "pitfalls"];
const REQUIRED_LIST = ["colloquialAliases", "anatomy", "annotations"];
for (const term of ALL_TERMS) {
  if (!isKebab(term.id)) fail(`${term.id}: id 必须是 kebab-case（与 demo 文件名、URL hash 一致）`);
  if (term.demoSize !== undefined && !["compact", "wide", "showcase"].includes(term.demoSize)) {
    fail(`${term.id}: 未知 demoSize=${term.demoSize}`);
  }
  if (term.features !== undefined) {
    if (!Array.isArray(term.features) || new Set(term.features).size !== term.features.length || term.features.some(id => !Object.hasOwn(FEATURES, id))) {
      fail(`${term.id}: features 含未知或重复的特性`);
    }
  }
  for (const field of REQUIRED_TEXT) {
    if (typeof term[field] !== "string" || term[field].trim() === "") fail(`${term.id}: 字段 ${field} 为空`);
  }
  for (const field of REQUIRED_LIST) {
    if (!Array.isArray(term[field]) || term[field].length === 0) fail(`${term.id}: 字段 ${field} 为空数组`);
  }
  if (typeof term.prompts?.basic !== "string" || typeof term.prompts?.pro !== "string") {
    fail(`${term.id}: 缺少 prompts.basic / prompts.pro`);
  }
  if (typeof term.annotations?.[0]?.positionClass !== "string") {
    fail(`${term.id}: annotations 缺少 positionClass`);
  }
}

/* ---------- 2. 词条 ↔ 模块 ---------- */
const moduleIds = MODULES.map((m) => m.id);
if (new Set(moduleIds).size !== moduleIds.length) fail("modules.ts: 模块 id 重复");
for (const id of moduleIds) {
  if (!TERMS_BY_MODULE[id]) fail(`TERMS_BY_MODULE 缺少模块 ${id}`);
  else if (TERMS_BY_MODULE[id].length === 0) fail(`模块 ${id} 没有任何词条`);
}
for (const [moduleId, terms] of Object.entries(TERMS_BY_MODULE)) {
  if (!moduleIds.includes(moduleId)) fail(`TERMS_BY_MODULE 里有未知模块 ${moduleId}`);
  for (const term of terms) {
    if (term.moduleId !== moduleId) fail(`${term.id}: moduleId=${term.moduleId}，但被放在模块 ${moduleId} 里`);
  }
}

/* ---------- 3. 词条 ↔ Demo 画布（严格一一对应） ---------- */
const demoSet = new Set(demoKeys);
if (demoSet.size !== demoKeys.length) fail("registry.tsx: Demo key 重复");
const missingDemos = termIds.filter((id) => !demoSet.has(id));
const orphanDemos = demoKeys.filter((id) => !termIds.includes(id));
if (missingDemos.length) fail(`有词条没有 Demo 画布: ${missingDemos.join(", ")}`);
if (orphanDemos.length) fail(`有 Demo 画布没有对应词条: ${orphanDemos.join(", ")}`);

/* ---------- 4. 英文覆盖层 ---------- */
const overlayKeys = Object.keys(EN_TERM_OVERLAYS);
const missingEn = termIds.filter((id) => !overlayKeys.includes(id));
const orphanEn = overlayKeys.filter((id) => !termIds.includes(id));
if (missingEn.length) fail(`词条缺少英文覆盖层: ${missingEn.join(", ")}`);
if (orphanEn.length) fail(`英文覆盖层有孤儿 key（词条已删除？）: ${orphanEn.join(", ")}`);

const missingEnModules = moduleIds.filter((id) => !EN_MODULES[id]);
if (missingEnModules.length) fail(`模块缺少英文覆盖层: ${missingEnModules.join(", ")}`);

/* ---------- 5. 场景配方 ---------- */
const recipeIds = RECIPES.map((r) => r.id);
const dupRecipes = recipeIds.filter((id, i) => recipeIds.indexOf(id) !== i);
if (dupRecipes.length) fail(`配方 id 重复: ${dupRecipes.join(", ")}`);
for (const recipe of RECIPES) {
  if (!EN_RECIPES[recipe.id]) fail(`配方 ${recipe.id} 缺少英文覆盖层`);
  if (recipe.suggestedTermIds.length === 0) fail(`配方 ${recipe.id} 没有推荐词条`);
  const unknown = recipe.suggestedTermIds.filter((id) => !termIds.includes(id));
  if (unknown.length) fail(`配方 ${recipe.id} 引用了不存在的词条: ${unknown.join(", ")}`);
}

/* ---------- 输出 ---------- */
if (problems.length) {
  console.error(`✗ 数据检查未通过（${problems.length} 项）\n`);
  for (const p of problems) console.error(`  · ${p}`);
  console.error("");
  process.exit(1);
}

console.log(
  `✓ 数据检查通过：${termIds.length} 词条 · ${demoKeys.length} Demo 画布 · ` +
    `${overlayKeys.length} 英文覆盖层 · ${moduleIds.length} 模块 · ${recipeIds.length} 配方`,
);
