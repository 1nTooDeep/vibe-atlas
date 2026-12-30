#!/usr/bin/env node
// Real catalog regression: short terminology, sentence paraphrases, mixed locale,
// empty/out-of-catalog queries and result identity. No model calls.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
const { outputFiles } = await build({
  stdin: { contents: `
    export { ALL_TERMS } from "./src/data/all-terms.ts";
    export { SEARCH_INTENTS } from "./src/data/search-intents.ts";
    export { createTermSearch } from "./src/utils/search.ts";
    export { localizeTerm } from "./src/utils/localize.ts";
  `, resolveDir: fileURLToPath(new URL("..", import.meta.url)), loader: "ts" },
  bundle: true, write: false, format: "esm", platform: "node",
});
const { ALL_TERMS, SEARCH_INTENTS, createTermSearch, localizeTerm } =
  await import("data:text/javascript;base64," + Buffer.from(outputFiles[0].text).toString("base64"));
const english = ALL_TERMS.map(t => localizeTerm(t, "en"));
const zhSearch = createTermSearch(ALL_TERMS, english);
const enSearch = createTermSearch(english, ALL_TERMS);
const ids = new Set(ALL_TERMS.map(t => t.id));
for (const [id, cues] of Object.entries(SEARCH_INTENTS)) {
  assert(ids.has(id), "Unknown search intent term: " + id);
  assert(cues.length >= 2 && cues.every(cue => cue.trim()), "Empty cue: " + id);
}
const examples = [
  ["Split Button", "split-button", 1],
  ["分裂按钮", "split-button", 1],
  ["按钮左边直接新建右边独立下拉箭头展开更多创建方式", "split-button", 1],
  ["primary action button with a separate dropdown arrow for alternative actions", "split-button", 1],
  ["选中文字后弹出工具栏", "floating-toolbar", 1],
  ["我想找那种选中一小段文本就出现加粗链接菜单", "floating-toolbar", 3],
  ["鼠标放上去显示一小段说明", "tooltip", 1],
  ["网页滚动时顶部菜单固定住", "sticky-header", 1],
  ["滚页面的时候最上面那排导航不跟着走", "sticky-header", 1],
  ["点击按钮从右侧滑出一个面板", "drawer", 1],
  ["加载时灰色占位有光扫过", "skeleton-shimmer", 1],
  ["加载中的方块上白光来回移动", "skeleton-shimmer", 1],
  ["筛选日期后所有图表一起变化", "filtered-dashboard", 1],
  ["我想做那种一套日期条件控制多张图", "filtered-dashboard", 1],
  ["文字很长的时候用省略号", "line-clamp", 1],
  ["字被截断显示三个点", "line-clamp", 1],
  ["下拉框还能输入文字找选项", "combobox", 1],
  ["把图片拖到方框里面上传", "dropzone", 1],
  ["每一行文字过渡出现", "stagger-reveal", 1],
  ["删除之前再问我一次", "modal", 1],
  ["数字变动时宽度不变", "tabular-numbers", 1],
  ["向左划列表出现删除", "swipe-actions", 1],
  ["图标从复制变成勾", "micro-interaction", 1],
  ["a menu appears after selecting a few words", "floating-toolbar", 1],
  ["changes several charts together with date filters", "filtered-dashboard", 1],
  ["fixed header as the page scrolls", "sticky-header", 1],
  ["drag files into a box", "dropzone", 1],
  ["click to copy", "micro-interaction", 3],
  ["Floating Toolbar", "floating-toolbar", 1],
  ["tooltip", "tooltip", 1],
  ["sidebar", "collapsible-sidebar", 1],
  ["毛玻璃", "glassmorphism", 1],
  ["data table", "data-table", 1],
];
const unknown = ["", "  ", "想买一台电饭煲", "今天东京天气", "怎么才能买到便宜的机票", "推荐一家日本的拉面店", "blue tooth rice cooker", "zzqqxx"];
for (const [locale, search, terms] of [["zh", zhSearch, ALL_TERMS], ["en", enSearch, english]]) {
  const map = new Map(terms.map(t => [t.id,t]));
  for (const [q, expected, rank] of examples) {
    const hits = search(q);
    assert(hits.slice(0,rank).some(h => h.term.id === expected),
      locale + ": " + q + " expected " + expected + " in top " + rank + " got " + hits.map(h => h.term.id));
    assert.equal(new Set(hits.map(h => h.term.id)).size, hits.length, "Duplicate result");
    for (const hit of hits) assert.equal(hit.term, map.get(hit.term.id), "Wrong display locale");
  }
  for (const q of unknown) assert.equal(search(q).length,0,locale + ": unexpected result for " + q);
}
console.log("Search: " + (examples.length + unknown.length) * 2 + " bilingual checks passed; " + Object.keys(SEARCH_INTENTS).length + " intent entries verified.");
