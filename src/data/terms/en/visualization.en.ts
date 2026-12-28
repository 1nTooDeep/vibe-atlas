import type { EnTermOverlay } from "../../../types/glossary";

export const VISUALIZATION_EN: Record<string, EnTermOverlay> = {
  "line-chart": {
    cnName: "Line Chart",
    group: "Trends & Comparisons",
    tag: "See trends over time",
    colloquialAliases: ["trend chart", "time series", "line graph", "traffic curve", "historical trend"],
    oneLiner: "Connect chronological data points to reveal trends, fluctuations and turning points; inspect a point for exact values.",
    backendAnalogy: "Map time-bucketed (timestamp, value) metrics onto x/y axes; switching the time range changes the query window.",
    whenToUse: "Throughput, latency trends, resource utilization, revenue and other time-ordered metrics.",
    pitfalls: "Don't connect unordered categories or silently turn missing data into zero. Label units, sampling interval and each series.",
    anatomy: ["Time axis", "Value axis and unit", "Points and lines", "Time range selector", "Value inspector", "Styled date selector and data tooltip"],
    annotations: [{ label: "Switch time window", positionClass: "top-2 right-3" }, { label: "Hover or tap a value", positionClass: "top-2 left-3" }],
    prompts: {
      basic: "Build a line chart of request throughput over the past 7 or 14 days, with units and selectable dates.",
      pro: "Plot chronological data in a line chart; changing the range changes the data. Label the Y axis in req/s, preserve gaps for missing data, support selecting a point with touch or a keyboard-accessible date selector, and show the change from the previous period. Keep date labels readable on small screens. Keep date identity when changing the visible window; zoom and clip the geometry over about 220ms, snapping immediately for reduced motion. Use an accessible custom Select with arrows, Enter, Escape and touch; hover, tap or date selection reveal a high-contrast, edge-clamped date and req/s tooltip rather than native title."
    }
  },
  "bar-chart": {
    cnName: "Bar Chart",
    group: "Trends & Comparisons",
    tag: "Compare like with like",
    colloquialAliases: ["bar graph", "column chart", "category comparison", "ranking", "horizontal bars"],
    oneLiner: "Compare categories by bar length on a shared zero baseline; horizontal bars accommodate long labels.",
    backendAnalogy: "Render the aggregate returned by GROUP BY service as bar length; sorting is ORDER BY metric DESC.",
    whenToUse: "Compare service performance, regional sales and resource usage by category using the same metric.",
    pitfalls: "Bars must share a zero baseline. Never mix units on the same axis. Labels and values must stay attached when sorting.",
    anatomy: ["Category labels", "Zero baseline", "Common scale and units", "Exact values", "Sort / metric selector"],
    annotations: [{ label: "Switch metric and sort", positionClass: "top-2 right-3" }],
    prompts: {
      basic: "Build horizontal bars for service performance with metric switching, values, units and sorting.",
      pro: "Implement bars with a common zero baseline and scale, visible labels and exact values. Update units, scale and values together when switching metrics. Maintain selection when sorting; support touch and keyboard activation for each bar. At 320px, all labels and numbers must remain readable. Animate bar length from the fixed baseline and reorder whole category rows; skip the transition for reduced motion."
    }
  },
  "heatmap": {
    cnName: "Heatmap",
    group: "Distribution & Density",
    tag: "Locate hotspots at a glance",
    colloquialAliases: ["heat map", "color matrix", "activity grid", "density matrix", "time heatmap"],
    oneLiner: "Cross two dimensions into a grid and encode values with a fixed color scale; hotspots stand out at a glance.",
    backendAnalogy: "Pivot GROUP BY day, time_bucket into a matrix; each cell contains an aggregate count.",
    whenToUse: "Task density by time, traffic activity, error distribution and correlation matrices.",
    pitfalls: "Keep scale and legend stable; don't rely only on color; distinguish missing data from zero. Auto-scaling makes different views difficult to compare.",
    anatomy: ["Row dimension", "Column dimension", "Color scale", "Exact cell value", "Selectable cells"],
    annotations: [{ label: "Select a cell for details", positionClass: "top-2 right-3" }],
    prompts: {
      basic: "Build a task heatmap by weekday and time bucket, with one shared color scale and selectable cells.",
      pro: "Use consistent count buckets and a labeled legend, with different styling for zero and missing values. Build a CSS grid with high-contrast numbers on each cell, accessible labels, selection indicators and keyboard control. The detail panel should show the selected day, time and exact count. Transition only the selection outline, retaining the same color scale and data; snap for reduced motion."
    }
  },
  "scatter-plot": {
    cnName: "Scatter Plot",
    group: "Distribution & Density",
    tag: "Find relationships and outliers",
    colloquialAliases: ["scatter chart", "scatter graph", "outliers", "correlation chart", "point cloud"],
    oneLiner: "Plot paired observations to reveal distributions, relationships and outliers, without asserting causality.",
    backendAnalogy: "Project a collection of (cpu_pct, latency_ms) observations into two dimensions, preserving individual records instead of aggregating away the distribution.",
    whenToUse: "Resource utilization vs. latency, experimental data, behavioral correlations and anomaly triage.",
    pitfalls: "Correlation is not causation. Address overplotting with opacity or aggregation, label both axes and avoid arbitrary connecting lines.",
    anatomy: ["Two labeled axes", "Individual points", "Focus outline", "Observation inspector"],
    annotations: [{ label: "Select an observation", positionClass: "top-2 right-3" }],
    prompts: {
      basic: "Build a scatter plot of CPU utilization versus latency. Select a point to inspect its exact values.",
      pro: "Each point represents a raw observation, with CPU (%) on X and latency (ms) on Y. Don't connect unrelated points. Highlight selection using both outline and numeric detail, with a keyboard-accessible observation selector. Treat outliers as potential anomalies, never proof of causality. Transition the selected outline and point size without moving any observation coordinates; snap for reduced motion."
    }
  },
  "gauge-chart": {
    cnName: "Gauge Chart",
    group: "Status & Thresholds",
    tag: "How close is the threshold?",
    colloquialAliases: ["gauge", "dial", "radial meter", "capacity meter", "threshold indicator"],
    oneLiner: "For a bounded metric with meaningful thresholds, plot the current value on a semicircle and state its status in words.",
    backendAnalogy: "Normalize current / capacity to a percentage, then apply explicit alert thresholds for normal, warning and critical.",
    whenToUse: "Disk utilization, budget consumption and resource capacity with a meaningful upper bound.",
    pitfalls: "Not suitable for comparing many metrics or showing trends. Keep the domain fixed, name threshold boundaries, and do not rely on color alone.",
    anatomy: ["Fixed semicircle scale", "Threshold bands", "Current value marker", "Exact value and status", "Simulated state selector"],
    annotations: [{ label: "Switch example state", positionClass: "top-2 right-3" }],
    prompts: {
      basic: "Make a capacity gauge with utilization, normal/warning/critical thresholds, and remaining capacity.",
      pro: "Build a 0–100% gauge with explicit bands (<60%, 60–84%, ≥85%), status text and exact values beyond color. Switching simulated state updates the marker, reading and remaining capacity together. Use only for one bounded metric with known thresholds. Move the marker along the arc, not across the center; snap to the target for reduced motion."
    }
  },
  "filtered-dashboard": {
    group: "Linked Filters & Analytics",
    cnName: "Filter-linked Dashboard",
    tag: "One filter state drives multiple views",
    colloquialAliases: ["linked filters", "dashboard filter", "monitoring dashboard", "coordinated charts", "global filters", "analytics dashboard"],
    oneLiner: "A shared time range and service filter feed both metric cards and a line chart. Missing data is communicated explicitly rather than plotted as zero.",
    backendAnalogy: "One controlled query parameter set (range, service) yields one view dataset; KPIs and trends are derived projections, not separate drifting filter states.",
    whenToUse: "Monitoring, operational and analytical dashboards that need several visualizations to update together for one period, service or region.",
    pitfalls: "Avoid independent filters per chart, stale asynchronous responses, fake loading animations and treating missing data as zero. Keep controls and focus stable.",
    anatomy: ["Shared time and service filters", "Current conditions and reset", "Derived metrics and trend", "Fixed scale and updated time ticks", "Explicit no-data state"],
    annotations: [{label:"Shared filter conditions",positionClass:"top-2 left-3"},{label:"Reset to defaults",positionClass:"top-2 right-3"}],
    prompts: {
      basic: "Build a monitoring dashboard whose 7/14-day and service filters update both KPI cards and line chart, with visible conditions, reset and no-data state.",
      pro: "Use one time/service filter state and derive both metrics and trend from the same filtered observations. Label units, gaps and available days; no matching data means no line and KPI dashes, not zero. Update the time ticks but preserve scale. Use a short 150–220ms fade for current data only, never fake loading, honor reduced motion and rapid latest-state changes. Keep controls, legend and focus stable; wrap on small screens and provide a reset to defaults."
    }
  },
};
