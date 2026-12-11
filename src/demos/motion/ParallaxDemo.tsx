import { Rocket } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useI18n } from "../../i18n";

/** Parallax —— 鼠标视差：远/中/近三层差速（0.2x / 0.55x / 1x） */
export default function ParallaxDemo() {
  const { t } = useI18n();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 16 });
  const sy = useSpring(my, { stiffness: 60, damping: 16 });
  const farX = useTransform(sx, (v) => v * 8);
  const farY = useTransform(sy, (v) => v * 6);
  const midX = useTransform(sx, (v) => v * 22);
  const midY = useTransform(sy, (v) => v * 16);
  const nearX = useTransform(sx, (v) => v * 40);
  const nearY = useTransform(sy, (v) => v * 28);

  return (
    <div
      className="absolute inset-0 cursor-crosshair overflow-hidden bg-[#0b1220]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* 远层：星点 */}
      <motion.div className="absolute inset-0" style={{ x: farX, y: farY }}>
        {Array.from({ length: 16 }, (_, i) => (
          <div
            key={i}
            className="absolute h-0.5 w-0.5 rounded-full bg-white/60"
            style={{ left: `${(i * 29) % 100}%`, top: `${(i * 41) % 100}%` }}
          />
        ))}
      </motion.div>
      {/* 中层：光斑（外层 div 负责居中，内层 motion 负责位移，避免 transform 冲突） */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/40 to-fuchsia-500/30 blur-2xl"
          style={{ x: midX, y: midY }}
        />
      </div>
      {/* 近层：飞船卡 */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div style={{ x: nearX, y: nearY }}>
          <div className="fx-glass grid h-16 w-16 place-items-center rounded-2xl">
            <Rocket size={24} className="text-sky-300" />
          </div>
        </motion.div>
      </div>
      <span className="absolute bottom-2.5 left-1/2 z-10 -translate-x-1/2 text-[9px] font-medium tracking-wider text-white/40">
        {t("移动鼠标感受三层差速", "Move the mouse — three speeds, three layers")}
      </span>
    </div>
  );
}
