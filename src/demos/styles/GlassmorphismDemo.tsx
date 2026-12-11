/** Glassmorphism —— 彩色漂浮光斑背景 + 毛玻璃面板 */
export default function GlassmorphismDemo() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-900">
      <div className="fx-blob left-4 top-4 h-40 w-40 bg-gradient-to-br from-fuchsia-500 to-rose-500" />
      <div className="fx-blob fx-blob-2 bottom-2 right-6 h-36 w-36 bg-gradient-to-br from-sky-400 to-emerald-400" />
      <div className="fx-blob fx-blob-3 right-20 top-8 h-28 w-28 bg-gradient-to-br from-amber-400 to-orange-500" />
      <div className="fx-glass absolute left-1/2 top-1/2 w-60 -translate-x-1/2 -translate-y-1/2 rounded-2xl p-4">
        <div className="text-[10px] font-medium uppercase tracking-wider text-white/60">Now Playing</div>
        <div className="mt-1 text-lg font-bold text-white">Neon Nights</div>
        <div className="mt-3 h-1 w-full rounded-full bg-white/20">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-300 to-fuchsia-300" />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-white/60">
          <span>02:41</span>
          <span>04:10</span>
        </div>
      </div>
    </div>
  );
}
