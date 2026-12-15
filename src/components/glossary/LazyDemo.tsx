import { Suspense, type ComponentType, type ReactNode } from "react";
import { useInWindow } from "../../utils/useInWindow";
import { ChunkBoundary } from "../layout/ChunkBoundary";

/**
 * 画布惰性挂载。
 *
 * 「全部」视图会同时排布 99 张卡片。若一进页面就挂满 99 个 demo，等于
 * 99 份状态、若干 setInterval / rAF 同时跑，首屏只剩卡顿。这里用
 * IntersectionObserver 把挂载窗口收窄到视口上下各 400px：
 * - 进入窗口才挂载（Demo 组件本身已是 React.lazy，代码块此时才下载）
 * - 离开窗口即卸载，滚回来重新挂载
 *
 * 代价：滚远再滚回时，画布内的临时状态（例如迷你弹窗开着）会重置。
 */
export function LazyDemo({ Demo, fallback }: { Demo: ComponentType; fallback?: ReactNode }) {
  const { ref, inWindow } = useInWindow<HTMLDivElement>();

  return (
    <div ref={ref} className="absolute inset-0">
      {inWindow && (
        <ChunkBoundary fallback={fallback}>
          <Suspense fallback={null}>
            <Demo />
          </Suspense>
        </ChunkBoundary>
      )}
    </div>
  );
}
