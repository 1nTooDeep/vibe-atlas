/** Editorial / Swiss —— 超大标题 + 基线网格 + 大量留白 */
export default function EditorialSwissDemo() {
  return (
    <div
      className="absolute inset-0 bg-white"
      style={{
        backgroundImage: "linear-gradient(rgb(15 23 42 / .06) 1px, transparent 1px)",
        backgroundSize: "100% 32px",
      }}
    >
      <div className="flex h-full flex-col px-6 pb-11 pt-14">
        {/* 顶部细规则线 + 编号 */}
        <div className="flex items-baseline justify-between border-b border-slate-900/15 pb-1">
          <span className="font-mono text-[9px] tracking-widest text-slate-400">NO. 01 — GRID</span>
          <span className="h-2 w-2 bg-red-600" aria-hidden />
        </div>
        {/* 超大标题 */}
        <h3 className="mt-4 text-5xl font-black leading-[1.02] tracking-tighter text-slate-900">
          ORDER
          <br />
          <span className="font-serif font-bold italic tracking-normal">is beauty.</span>
        </h3>
        <p className="mt-auto max-w-[15rem] text-[10px] leading-relaxed text-slate-500">
          Whitespace is not empty — it is the structure that carries the words.
        </p>
      </div>
    </div>
  );
}
