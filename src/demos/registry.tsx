import { lazy, type ComponentType, type LazyExoticComponent } from "react";

const FloatingToolbarDemo=lazy(()=>import("./content/FloatingToolbarDemo"));
const NativeCustomControlsDemo=lazy(()=>import("./components/NativeCustomControlsDemo"));
const FilteredDashboardDemo=lazy(()=>import("./visualization/FilteredDashboardDemo"));
const SpacingScaleDemo = lazy(() => import("./basics/SpacingScaleDemo"));
const ScrollFadeMaskDemo = lazy(() => import("./basics/ScrollFadeMaskDemo"));
const MasterDetailDemo = lazy(() => import("./layouts/MasterDetailDemo"));
const StickyActionBarDemo = lazy(() => import("./layouts/StickyActionBarDemo"));
const SegmentedControlDemo = lazy(() => import("./components/SegmentedControlDemo"));
const SplitButtonDemo = lazy(() => import("./components/SplitButtonDemo"));
const DropdownMenuDemo = lazy(() => import("./components/DropdownMenuDemo"));
const ComboboxDemo = lazy(() => import("./components/ComboboxDemo"));
const SwitchCheckboxDemo = lazy(() => import("./components/SwitchCheckboxDemo"));
const DataTableDemo = lazy(() => import("./components/DataTableDemo"));
const StreamingTypewriterDemo = lazy(() => import("./motion/StreamingTypewriterDemo"));
const OptimisticUIDemo = lazy(() => import("./motion/OptimisticUIDemo"));
const ColorRuleDemo = lazy(() => import("./typography/ColorRuleDemo"));
const ContrastRatioDemo = lazy(() => import("./typography/ContrastRatioDemo"));
const BentoGridDemo = lazy(() => import("./styles/BentoGridDemo"));
const GlassmorphismDemo = lazy(() => import("./styles/GlassmorphismDemo"));
const NeumorphismDemo = lazy(() => import("./styles/NeumorphismDemo"));
const ClaymorphismDemo = lazy(() => import("./styles/ClaymorphismDemo"));
const NeubrutalismDemo = lazy(() => import("./styles/NeubrutalismDemo"));
const MeshGradientDemo = lazy(() => import("./styles/MeshGradientDemo"));
const AuroraDemo = lazy(() => import("./styles/AuroraDemo"));
const FilmGrainDemo = lazy(() => import("./styles/FilmGrainDemo"));
const HalftoneDemo = lazy(() => import("./styles/HalftoneDemo"));
const DuotoneDemo = lazy(() => import("./styles/DuotoneDemo"));
const SpotlightCardDemo = lazy(() => import("./styles/SpotlightCardDemo"));
const GradientBorderDemo = lazy(() => import("./styles/GradientBorderDemo"));
const StaggerRevealDemo = lazy(() => import("./motion/StaggerRevealDemo"));
const CountUpDemo = lazy(() => import("./motion/CountUpDemo"));
const MarqueeDemo = lazy(() => import("./motion/MarqueeDemo"));
const ViewTransitionsDemo = lazy(() => import("./motion/ViewTransitionsDemo"));
const CarouselDemo = lazy(() => import("./components/CarouselDemo"));
const InfiniteScrollDemo = lazy(() => import("./components/InfiniteScrollDemo"));
const ProgressIndicatorsDemo = lazy(() => import("./components/ProgressIndicatorsDemo"));
const DropzoneDemo = lazy(() => import("./components/DropzoneDemo"));
const BottomSheetDemo = lazy(() => import("./components/BottomSheetDemo"));
const ReducedMotionDemo = lazy(() => import("./basics/ReducedMotionDemo"));
const TouchTargetDemo = lazy(() => import("./basics/TouchTargetDemo"));
const GradientTextDemo = lazy(() => import("./styles/GradientTextDemo"));
const LiquidGlassDemo = lazy(() => import("./styles/LiquidGlassDemo"));
const HolographicDemo = lazy(() => import("./styles/HolographicDemo"));
const DotGridDemo = lazy(() => import("./styles/DotGridDemo"));
const VaporwaveDemo = lazy(() => import("./styles/VaporwaveDemo"));
const MemphisDemo = lazy(() => import("./styles/MemphisDemo"));
const SketchDemo = lazy(() => import("./styles/SketchDemo"));
const PixelArtDemo = lazy(() => import("./styles/PixelArtDemo"));
const ContainerQueriesDemo = lazy(() => import("./layouts/ContainerQueriesDemo"));
const FluidTypeDemo = lazy(() => import("./typography/FluidTypeDemo"));
const AvatarStackDemo = lazy(() => import("./components/AvatarStackDemo"));
const ContextMenuDemo = lazy(() => import("./components/ContextMenuDemo"));
const SliderDemo = lazy(() => import("./components/SliderDemo"));
const FocusTrapDemo = lazy(() => import("./basics/FocusTrapDemo"));
const TextScrambleDemo = lazy(() => import("./motion/TextScrambleDemo"));
const SwipeActionsDemo = lazy(() => import("./motion/SwipeActionsDemo"));




const MaskOverlayDemo = lazy(() => import("./basics/MaskOverlayDemo"));
const ZIndexDemo = lazy(() => import("./basics/ZIndexDemo"));
const BorderRadiusDemo = lazy(() => import("./basics/BorderRadiusDemo"));
const ElevationDemo = lazy(() => import("./basics/ElevationDemo"));
const BackdropBlurDemo = lazy(() => import("./basics/BackdropBlurDemo"));
const HairlineDividerDemo = lazy(() => import("./basics/HairlineDividerDemo"));
const GradientTypesDemo = lazy(() => import("./basics/GradientTypesDemo"));
const AspectRatioDemo = lazy(() => import("./basics/AspectRatioDemo"));

const AppShellDemo = lazy(() => import("./layouts/AppShellDemo"));
const HeroSectionDemo = lazy(() => import("./layouts/HeroSectionDemo"));
const StickyHeaderDemo = lazy(() => import("./layouts/StickyHeaderDemo"));
const CollapsibleSidebarDemo = lazy(() => import("./layouts/CollapsibleSidebarDemo"));
const SplitScreenDemo = lazy(() => import("./layouts/SplitScreenDemo"));
const MasonryDemo = lazy(() => import("./layouts/MasonryDemo"));
const ContainerDemo = lazy(() => import("./layouts/ContainerDemo"));
const ResponsiveBreakpointsDemo = lazy(() => import("./layouts/ResponsiveBreakpointsDemo"));

const ModalDemo = lazy(() => import("./components/ModalDemo"));
const DrawerDemo = lazy(() => import("./components/DrawerDemo"));
const PopoverDemo = lazy(() => import("./components/PopoverDemo"));
const TooltipDemo = lazy(() => import("./components/TooltipDemo"));
const ToastDemo = lazy(() => import("./components/ToastDemo"));
const AlertBannerDemo = lazy(() => import("./components/AlertBannerDemo"));
const SkeletonDemo = lazy(() => import("./components/SkeletonDemo"));
const EmptyStateDemo = lazy(() => import("./components/EmptyStateDemo"));
const BreadcrumbDemo = lazy(() => import("./components/BreadcrumbDemo"));
const CommandPaletteDemo = lazy(() => import("./components/CommandPaletteDemo"));
const StepperDemo = lazy(() => import("./components/StepperDemo"));
const TabsDemo = lazy(() => import("./components/TabsDemo"));
const AccordionDemo = lazy(() => import("./components/AccordionDemo"));
const BadgeDemo = lazy(() => import("./components/BadgeDemo"));

const FocusRingDemo = lazy(() => import("./motion/FocusRingDemo"));
const InteractiveStatesDemo = lazy(() => import("./motion/InteractiveStatesDemo"));
const MicroInteractionDemo = lazy(() => import("./motion/MicroInteractionDemo"));
const SkeletonShimmerDemo = lazy(() => import("./motion/SkeletonShimmerDemo"));
const SpringPhysicsDemo = lazy(() => import("./motion/SpringPhysicsDemo"));
const EnterExitTransitionDemo = lazy(() => import("./motion/EnterExitTransitionDemo"));
const ExpandCollapseTransitionDemo = lazy(() => import("./motion/ExpandCollapseTransitionDemo"));
const CrossfadeDemo = lazy(() => import("./motion/CrossfadeDemo"));
const ErrorShakeDemo = lazy(() => import("./motion/ErrorShakeDemo"));
const ScrollSnapDemo = lazy(() => import("./motion/ScrollSnapDemo"));
const ParallaxDemo = lazy(() => import("./motion/ParallaxDemo"));

const FontFamiliesDemo = lazy(() => import("./typography/FontFamiliesDemo"));
const LeadingTrackingDemo = lazy(() => import("./typography/LeadingTrackingDemo"));
const LineClampDemo = lazy(() => import("./typography/LineClampDemo"));
const TabularNumbersDemo = lazy(() => import("./typography/TabularNumbersDemo"));
const VisualHierarchyDemo = lazy(() => import("./typography/VisualHierarchyDemo"));
const SemanticColorsDemo = lazy(() => import("./typography/SemanticColorsDemo"));
const DarkModeSurfaceDemo = lazy(() => import("./typography/DarkModeSurfaceDemo"));

const DarkSaasDemo = lazy(() => import("./styles/DarkSaasDemo"));
const EditorialSwissDemo = lazy(() => import("./styles/EditorialSwissDemo"));
const RetroTerminalDemo = lazy(() => import("./styles/RetroTerminalDemo"));

/**
 * 核心映射表：TermId → 画布组件。
 * key 与 src/data/terms/*.data.ts 中的 id 严格一致。
 *
 * 每个画布都是 lazy(() => import(...))：代码块与挂载时机交给 TermCard 的
 * LazyDemo（进入视口前后 400px 才拉取并挂载），首屏不为全部 demo 买单。
 */
const EgoNetworkDemo = lazy(() => import("./components/NetworkPatterns").then((m) => ({ default: m.EgoNetworkDemo })));
const ClusteredNetworkDemo = lazy(() => import("./components/NetworkPatterns").then((m) => ({ default: m.ClusteredNetworkDemo })));
const GraphMinimapDemo = lazy(() => import("./components/NetworkPatterns").then((m) => ({ default: m.GraphMinimapDemo })));
const CardSurfaceDemo = lazy(() => import("./components/CardPatterns").then((m) => ({ default: m.CardSurfaceDemo })));
const CardAnatomyDemo = lazy(() => import("./components/CardPatterns").then((m) => ({ default: m.CardAnatomyDemo })));
const MetricCardDemo = lazy(() => import("./components/CardPatterns").then((m) => ({ default: m.MetricCardDemo })));
const SelectableCardDemo = lazy(() => import("./components/CardPatterns").then((m) => ({ default: m.SelectableCardDemo })));
const MediaCardDemo = lazy(() => import("./components/CardPatterns").then((m) => ({ default: m.MediaCardDemo })));

const GanttTimelineDemo = lazy(() => import("./workflow/GanttTimelineDemo"));
const ChatComposerDemo = lazy(() => import("./ai-native/AgentPatterns").then((m) => ({ default: m.ChatComposerDemo })));
const ToolCallInspectorDemo = lazy(() => import("./ai-native/AgentPatterns").then((m) => ({ default: m.ToolCallInspectorDemo })));
const ApprovalCardDemo = lazy(() => import("./ai-native/ApprovalCardDemo"));

const LineChartDemo = lazy(() => import("./visualization/LineChartDemo"));
const BarChartDemo = lazy(() => import("./visualization/BarChartDemo"));
const HeatmapDemo = lazy(() => import("./visualization/HeatmapDemo"));
const ScatterPlotDemo = lazy(() => import("./visualization/ScatterPlotDemo"));
const GaugeChartDemo = lazy(() => import("./visualization/GaugeChartDemo"));
const MarkdownEditorDemo = lazy(() => import("./content/MarkdownEditorDemo"));
const RichTextEditorDemo = lazy(() => import("./content/RichTextEditorDemo"));
const CodeBlockDemo = lazy(() => import("./content/CodeBlockDemo"));
const DiffViewerDemo = lazy(() => import("./content/DiffViewerDemo"));
const DocumentOutlineDemo = lazy(() => import("./content/DocumentOutlineDemo"));

export const DEMO_REGISTRY: Record<string, LazyExoticComponent<ComponentType>> = {
  // —— Data visualization and long-form content ——
  "line-chart": LineChartDemo,
  "bar-chart": BarChartDemo,
  "heatmap": HeatmapDemo,
  "scatter-plot": ScatterPlotDemo,
  "gauge-chart": GaugeChartDemo,
  "markdown-editor": MarkdownEditorDemo,
  "rich-text-editor": RichTextEditorDemo,
  "code-block": CodeBlockDemo,
  "diff-viewer": DiffViewerDemo,
  "document-outline": DocumentOutlineDemo,
  "gantt-timeline": GanttTimelineDemo,
  "chat-composer": ChatComposerDemo,
  "tool-call-inspector": ToolCallInspectorDemo,
  "approval-card": ApprovalCardDemo,
  // —— Card design ——
  "card-surface-variants": CardSurfaceDemo,
  "card-anatomy": CardAnatomyDemo,
  "metric-card": MetricCardDemo,
  "selectable-card": SelectableCardDemo,
  "media-card": MediaCardDemo,
  "ego-network": EgoNetworkDemo,
  "clustered-network": ClusteredNetworkDemo,
  "graph-minimap": GraphMinimapDemo,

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
  "split-button": SplitButtonDemo,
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
  "enter-exit-transition": EnterExitTransitionDemo,
  "expand-collapse-transition": ExpandCollapseTransitionDemo,
  crossfade: CrossfadeDemo,
  "error-shake": ErrorShakeDemo,
  "micro-interaction": MicroInteractionDemo,
  "scroll-snap": ScrollSnapDemo,
  parallax: ParallaxDemo,
  "floating-toolbar": FloatingToolbarDemo,
  "native-vs-custom-controls": NativeCustomControlsDemo,
  "filtered-dashboard": FilteredDashboardDemo,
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
