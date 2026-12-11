import type { ComponentType } from "react";

import SpacingScaleDemo from "./basics/SpacingScaleDemo";
import ScrollFadeMaskDemo from "./basics/ScrollFadeMaskDemo";
import MasterDetailDemo from "./layouts/MasterDetailDemo";
import StickyActionBarDemo from "./layouts/StickyActionBarDemo";
import SegmentedControlDemo from "./components/SegmentedControlDemo";
import DropdownMenuDemo from "./components/DropdownMenuDemo";
import ComboboxDemo from "./components/ComboboxDemo";
import SwitchCheckboxDemo from "./components/SwitchCheckboxDemo";
import DataTableDemo from "./components/DataTableDemo";
import StreamingTypewriterDemo from "./motion/StreamingTypewriterDemo";
import OptimisticUIDemo from "./motion/OptimisticUIDemo";
import ColorRuleDemo from "./typography/ColorRuleDemo";
import ContrastRatioDemo from "./typography/ContrastRatioDemo";
import BentoGridDemo from "./styles/BentoGridDemo";
import GlassmorphismDemo from "./styles/GlassmorphismDemo";
import NeumorphismDemo from "./styles/NeumorphismDemo";
import ClaymorphismDemo from "./styles/ClaymorphismDemo";
import NeubrutalismDemo from "./styles/NeubrutalismDemo";
import MeshGradientDemo from "./styles/MeshGradientDemo";
import AuroraDemo from "./styles/AuroraDemo";
import FilmGrainDemo from "./styles/FilmGrainDemo";
import HalftoneDemo from "./styles/HalftoneDemo";
import DuotoneDemo from "./styles/DuotoneDemo";
import SpotlightCardDemo from "./styles/SpotlightCardDemo";
import GradientBorderDemo from "./styles/GradientBorderDemo";
import StaggerRevealDemo from "./motion/StaggerRevealDemo";
import CountUpDemo from "./motion/CountUpDemo";
import MarqueeDemo from "./motion/MarqueeDemo";
import ViewTransitionsDemo from "./motion/ViewTransitionsDemo";
import CarouselDemo from "./components/CarouselDemo";
import InfiniteScrollDemo from "./components/InfiniteScrollDemo";
import ProgressIndicatorsDemo from "./components/ProgressIndicatorsDemo";
import DropzoneDemo from "./components/DropzoneDemo";
import BottomSheetDemo from "./components/BottomSheetDemo";
import ReducedMotionDemo from "./basics/ReducedMotionDemo";
import TouchTargetDemo from "./basics/TouchTargetDemo";
import GradientTextDemo from "./styles/GradientTextDemo";
import LiquidGlassDemo from "./styles/LiquidGlassDemo";
import HolographicDemo from "./styles/HolographicDemo";
import DotGridDemo from "./styles/DotGridDemo";
import VaporwaveDemo from "./styles/VaporwaveDemo";
import MemphisDemo from "./styles/MemphisDemo";
import SketchDemo from "./styles/SketchDemo";
import PixelArtDemo from "./styles/PixelArtDemo";
import ContainerQueriesDemo from "./layouts/ContainerQueriesDemo";
import FluidTypeDemo from "./typography/FluidTypeDemo";
import AvatarStackDemo from "./components/AvatarStackDemo";
import ContextMenuDemo from "./components/ContextMenuDemo";
import SliderDemo from "./components/SliderDemo";
import FocusTrapDemo from "./basics/FocusTrapDemo";
import TextScrambleDemo from "./motion/TextScrambleDemo";
import SwipeActionsDemo from "./motion/SwipeActionsDemo";




import MaskOverlayDemo from "./basics/MaskOverlayDemo";
import ZIndexDemo from "./basics/ZIndexDemo";
import BorderRadiusDemo from "./basics/BorderRadiusDemo";
import ElevationDemo from "./basics/ElevationDemo";
import BackdropBlurDemo from "./basics/BackdropBlurDemo";
import HairlineDividerDemo from "./basics/HairlineDividerDemo";
import GradientTypesDemo from "./basics/GradientTypesDemo";
import AspectRatioDemo from "./basics/AspectRatioDemo";

import AppShellDemo from "./layouts/AppShellDemo";
import HeroSectionDemo from "./layouts/HeroSectionDemo";
import StickyHeaderDemo from "./layouts/StickyHeaderDemo";
import CollapsibleSidebarDemo from "./layouts/CollapsibleSidebarDemo";
import SplitScreenDemo from "./layouts/SplitScreenDemo";
import MasonryDemo from "./layouts/MasonryDemo";
import ContainerDemo from "./layouts/ContainerDemo";
import ResponsiveBreakpointsDemo from "./layouts/ResponsiveBreakpointsDemo";

import ModalDemo from "./components/ModalDemo";
import DrawerDemo from "./components/DrawerDemo";
import PopoverDemo from "./components/PopoverDemo";
import TooltipDemo from "./components/TooltipDemo";
import ToastDemo from "./components/ToastDemo";
import AlertBannerDemo from "./components/AlertBannerDemo";
import SkeletonDemo from "./components/SkeletonDemo";
import EmptyStateDemo from "./components/EmptyStateDemo";
import BreadcrumbDemo from "./components/BreadcrumbDemo";
import CommandPaletteDemo from "./components/CommandPaletteDemo";
import StepperDemo from "./components/StepperDemo";
import TabsDemo from "./components/TabsDemo";
import AccordionDemo from "./components/AccordionDemo";
import BadgeDemo from "./components/BadgeDemo";

import FocusRingDemo from "./motion/FocusRingDemo";
import InteractiveStatesDemo from "./motion/InteractiveStatesDemo";
import MicroInteractionDemo from "./motion/MicroInteractionDemo";
import SkeletonShimmerDemo from "./motion/SkeletonShimmerDemo";
import SpringPhysicsDemo from "./motion/SpringPhysicsDemo";
import ScrollSnapDemo from "./motion/ScrollSnapDemo";
import ParallaxDemo from "./motion/ParallaxDemo";

import FontFamiliesDemo from "./typography/FontFamiliesDemo";
import LeadingTrackingDemo from "./typography/LeadingTrackingDemo";
import LineClampDemo from "./typography/LineClampDemo";
import TabularNumbersDemo from "./typography/TabularNumbersDemo";
import VisualHierarchyDemo from "./typography/VisualHierarchyDemo";
import SemanticColorsDemo from "./typography/SemanticColorsDemo";
import DarkModeSurfaceDemo from "./typography/DarkModeSurfaceDemo";

import DarkSaasDemo from "./styles/DarkSaasDemo";
import EditorialSwissDemo from "./styles/EditorialSwissDemo";
import RetroTerminalDemo from "./styles/RetroTerminalDemo";

/**
 * 核心映射表：TermId → 画布组件。
 * key 与 src/data/terms/*.data.ts 中的 id 严格一致。
 */
export const DEMO_REGISTRY: Record<string, ComponentType> = {
  // —— v0.8 非风格实用件（8）——
  "container-queries": ContainerQueriesDemo,
  "fluid-type": FluidTypeDemo,
  "avatar-stack": AvatarStackDemo,
  "context-menu": ContextMenuDemo,
  slider: SliderDemo,
  "focus-trap": FocusTrapDemo,
  "text-scramble": TextScrambleDemo,
  "swipe-actions": SwipeActionsDemo,

  // —— v0.7 风格百宝箱（8）——
  "gradient-text": GradientTextDemo,
  "liquid-glass": LiquidGlassDemo,
  holographic: HolographicDemo,
  "dot-grid": DotGridDemo,
  vaporwave: VaporwaveDemo,
  memphis: MemphisDemo,
  "sketch-handdrawn": SketchDemo,
  "pixel-art": PixelArtDemo,

  // —— v0.6 新增（13）——
  "spotlight-card": SpotlightCardDemo,
  "gradient-border": GradientBorderDemo,
  "stagger-reveal": StaggerRevealDemo,
  "count-up": CountUpDemo,
  marquee: MarqueeDemo,
  "view-transitions": ViewTransitionsDemo,
  carousel: CarouselDemo,
  "infinite-scroll": InfiniteScrollDemo,
  "progress-indicators": ProgressIndicatorsDemo,
  dropzone: DropzoneDemo,
  "bottom-sheet": BottomSheetDemo,
  "reduced-motion": ReducedMotionDemo,
  "touch-target": TouchTargetDemo,

  // —— styles（10）——
  "bento-grid": BentoGridDemo,
  glassmorphism: GlassmorphismDemo,
  neumorphism: NeumorphismDemo,
  claymorphism: ClaymorphismDemo,
  neubrutalism: NeubrutalismDemo,
  "mesh-gradient": MeshGradientDemo,
  "aurora-gradient": AuroraDemo,
  "film-grain": FilmGrainDemo,
  halftone: HalftoneDemo,
  duotone: DuotoneDemo,

  // —— basics（10）——
  "spacing-scale": SpacingScaleDemo,
  "mask-overlay": MaskOverlayDemo,
  elevation: ElevationDemo,
  "z-index": ZIndexDemo,
  "border-radius": BorderRadiusDemo,
  "hairline-divider": HairlineDividerDemo,
  "backdrop-blur": BackdropBlurDemo,
  "gradient-types": GradientTypesDemo,
  "scroll-fade-mask": ScrollFadeMaskDemo,
  "aspect-ratio": AspectRatioDemo,

  // —— layouts（10）——
  "master-detail": MasterDetailDemo,
  "app-shell": AppShellDemo,
  "hero-section": HeroSectionDemo,
  "sticky-header": StickyHeaderDemo,
  "collapsible-sidebar": CollapsibleSidebarDemo,
  "split-screen": SplitScreenDemo,
  masonry: MasonryDemo,
  container: ContainerDemo,
  "responsive-breakpoints": ResponsiveBreakpointsDemo,
  "sticky-action-bar": StickyActionBarDemo,

  // —— components（19）——
  modal: ModalDemo,
  drawer: DrawerDemo,
  popover: PopoverDemo,
  tooltip: TooltipDemo,
  toast: ToastDemo,
  "alert-banner": AlertBannerDemo,
  skeleton: SkeletonDemo,
  "empty-state": EmptyStateDemo,
  "command-palette": CommandPaletteDemo,
  breadcrumb: BreadcrumbDemo,
  stepper: StepperDemo,
  tabs: TabsDemo,
  accordion: AccordionDemo,
  badge: BadgeDemo,

  // —— components · 表单控件与数据选择（5）——
  "segmented-control": SegmentedControlDemo,
  "dropdown-menu": DropdownMenuDemo,
  combobox: ComboboxDemo,
  "switch-vs-checkbox": SwitchCheckboxDemo,
  "data-table": DataTableDemo,

  // —— motion（9）——
  "interactive-states": InteractiveStatesDemo,
  "focus-ring": FocusRingDemo,
  "optimistic-ui": OptimisticUIDemo,
  "skeleton-shimmer": SkeletonShimmerDemo,
  "spring-physics": SpringPhysicsDemo,
  "micro-interaction": MicroInteractionDemo,
  "scroll-snap": ScrollSnapDemo,
  parallax: ParallaxDemo,
  "streaming-typewriter": StreamingTypewriterDemo,

  // —— typography（9）——
  "font-families": FontFamiliesDemo,
  "tabular-numbers": TabularNumbersDemo,
  "visual-hierarchy": VisualHierarchyDemo,
  "leading-tracking": LeadingTrackingDemo,
  "line-clamp": LineClampDemo,
  "semantic-colors": SemanticColorsDemo,
  "dark-mode-surface": DarkModeSurfaceDemo,
  "color-rule-60-30-10": ColorRuleDemo,
  "contrast-ratio": ContrastRatioDemo,

  // —— styles 实战三风 ——
  "dark-saas": DarkSaasDemo,
  "editorial-swiss": EditorialSwissDemo,
  "retro-terminal": RetroTerminalDemo,
};
