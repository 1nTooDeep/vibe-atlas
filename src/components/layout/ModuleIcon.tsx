import {
  Blocks,
  ChartNoAxesColumn,
  FileText,
  Network,
  Bot,
  LayoutTemplate,
  MousePointerClick,
  Sparkles,
  Square,
  Type,
  type LucideIcon,
} from "lucide-react";

/** modules.ts 中的 icon 字符串 → lucide 图标映射 */
const ICONS: Record<string, LucideIcon> = {
  ChartNoAxesColumn,
  FileText,
  Square,
  Sparkles,
  LayoutTemplate,
  Blocks,
  Network,
  Bot,
  MousePointerClick,
  Type,
};

export function ModuleIcon({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  const Icon = ICONS[name] ?? Square;
  return <Icon size={size} className={className} />;
}
