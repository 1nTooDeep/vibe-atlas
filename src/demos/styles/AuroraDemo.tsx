/** Aurora —— 近黑深色底 + 模糊光带缓慢漂移（fx-aurora + fx-aurora-sweep） */
export default function AuroraDemo() {
  return (
    <div className="fx-aurora absolute inset-0 overflow-hidden">
      <div className="fx-aurora-sweep" />
      {Array.from({ length: 14 }, (_, i) => (
        <div
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/70"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%` }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-[10px] font-semibold uppercase tracking-[0.35em] text-sky-300/80">Aurora Gradient</div>
        <div className="mt-2 font-serif text-2xl italic text-white">Northern Lights</div>
      </div>
    </div>
  );
}
