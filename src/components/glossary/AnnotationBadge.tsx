import type { AnnotationPoint } from "../../types/glossary";

/**
 * 设计标注呼吸指示器：深色半透明胶囊 + 蓝色脉冲圆点。
 * 显隐由父级容器控制（全局标注开关 / 卡片 hover）。
 */
export function AnnotationBadge({ point }: { point: AnnotationPoint }) {
  return (
    <div
      className={`absolute z-10 flex max-w-[85%] items-center gap-1.5 rounded-full bg-slate-900/85 px-2.5 py-1 text-[10px] font-medium leading-none text-white shadow-lg backdrop-blur-sm ${point.positionClass}`}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-sky-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
      </span>
      <span className="whitespace-nowrap">{point.label}</span>
    </div>
  );
}
