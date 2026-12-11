import type { ReactNode } from "react";
import { Clock, FolderOpen, Star, Zap } from "lucide-react";

/** Bento Grid —— 不等宽栅格拼盘（主角大卡 + 小卡） */
export default function BentoGridDemo() {
  return (
    <div className="absolute inset-0 grid grid-cols-4 grid-rows-2 gap-2.5 p-4">
      {/* 主角卡：跨 2 列 2 行 */}
      <div className="col-span-2 row-span-2 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-4 text-white shadow-lg transition-transform duration-200 hover:scale-[1.01]">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
          Weekly Report
        </span>
        <div>
          <div className="text-3xl font-black tabular-nums">128.4k</div>
          <div className="mt-0.5 text-xs text-white/70">本周 API 调用 · +12.3%</div>
        </div>
      </div>
      <Tile icon={<Zap size={14} className="text-amber-500" />} label="Deploy" value="12 次" tone="bg-amber-50" />
      <Tile icon={<Clock size={14} className="text-sky-500" />} label="Build 耗时" value="42s" tone="bg-sky-50" />
      <Tile icon={<Star size={14} className="text-violet-500" />} label="收藏" value="24" tone="bg-violet-50" />
      <Tile icon={<FolderOpen size={14} className="text-emerald-500" />} label="项目" value="6" tone="bg-emerald-50" />
    </div>
  );
}

function Tile({ icon, label, value, tone }: { icon: ReactNode; label: string; value: string; tone: string }) {
  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border border-slate-200/70 ${tone} p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
    >
      {icon}
      <div>
        <div className="text-sm font-bold tabular-nums text-slate-800">{value}</div>
        <div className="text-[9px] text-slate-400">{label}</div>
      </div>
    </div>
  );
}
