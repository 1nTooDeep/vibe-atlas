import { Component, type ReactNode } from "react";

/**
 * 代码分割的兜底边界。
 *
 * 每个 Demo 画布、对照实验室都是独立 chunk。若某块下载失败
 * （典型场景：用户停在旧页面上时正好发了新版，旧 HTML 指向的 hash 已不存在），
 * 没有边界的话整棵树会被一个 rejected promise 带成白屏。
 * 这里只让那一块退化成占位。
 */
export class ChunkBoundary extends Component<
  { fallback?: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
