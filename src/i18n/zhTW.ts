/** 简 → 繁（台湾正体含词汇转换）：懒加载 opencc-js，仅在切到 zh-TW 时下载转换器 chunk。 */
let converter: ((s: string) => string) | null = null;
let loading: Promise<void> | null = null;
const memo = new Map<string, string>();

/** 同步转换：转换器未就绪时原样返回（切换流程会先 ensure 再应用 locale）。 */
export function zhTW(s: string): string {
  if (!converter) return s;
  const hit = memo.get(s);
  if (hit !== undefined) return hit;
  const out = converter(s);
  memo.set(s, out);
  return out;
}

/** 动态加载 opencc-js 并构建 cn → twp（台湾正体 + 词汇）转换器。 */
export async function ensureZhTWConverter(): Promise<void> {
  if (converter) return;
  if (!loading) {
    loading = import("opencc-js").then((mod) => {
      const lib = ((mod as { default?: unknown }).default ?? mod) as {
        Converter: (o: { from: string; to: string }) => (s: string) => string;
      };
      converter = lib.Converter({ from: "cn", to: "twp" });
    });
  }
  await loading;
}
