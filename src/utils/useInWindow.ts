import { useEffect, useRef, useState } from "react";

/**
 * 元素是否处于视口上下各 margin px 的窗口内。
 * 用于把重型区块（99 个 Demo 画布、对照实验室）推迟到快被看到时再挂载。
 */
export function useInWindow<T extends HTMLElement>(margin = 400) {
  const ref = useRef<T>(null);
  const [inWindow, setInWindow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInWindow(entry.isIntersecting), {
      rootMargin: `${margin}px 0px`,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  return { ref, inWindow };
}
