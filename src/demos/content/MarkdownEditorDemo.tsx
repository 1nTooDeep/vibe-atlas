import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { FileText, RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n";
import { control, iconControl, frame, panel, selected } from "./ContentShell";

type Mode = "edit" | "split" | "preview";

// A tiny, intentionally limited Markdown renderer. All user input remains React text;
// this demo never interprets raw HTML, scripts, URLs, or fenced code as markup.
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((piece, i) =>
    piece.startsWith("**") && piece.endsWith("**") ? <strong key={i}>{piece.slice(2, -2)}</strong> :
    piece.startsWith("`") && piece.endsWith("`") ? <code key={i} className="rounded bg-slate-100 px-1 font-mono text-[0.9em] text-sky-800">{piece.slice(1, -1)}</code> :
    piece);
}

export function renderMarkdown(source: string): ReactNode[] {
  const lines = source.split(/\r?\n/);
  const result: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const start = i;
    const line = lines[i++];
    if (!line.trim()) continue;
    if (/^\s*```/.test(line)) {
      const code: string[] = [];
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
      if (i < lines.length) i++;
      result.push(<pre key={start} className="overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-100"><code>{code.join("\n")}</code></pre>);
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const Tag = heading[1].length === 1 ? "h3" : heading[1].length === 2 ? "h4" : "h5";
      result.push(<Tag key={start} className={heading[1].length === 1 ? "text-xl font-bold tracking-tight text-slate-900" : "font-bold text-slate-900"}>{inline(heading[2])}</Tag>);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [line.slice(2)];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^[-*]\s+/, ""));
      result.push(<ul key={start} className="list-disc space-y-1 pl-5">{items.map((item, index) => <li key={index}>{inline(item)}</li>)}</ul>);
      continue;
    }
    if (/^>\s?/.test(line)) {
      result.push(<blockquote key={start} className="border-l-2 border-sky-400 bg-sky-50 px-3 py-2 text-slate-600">{inline(line.replace(/^>\s?/, ""))}</blockquote>);
      continue;
    }
    result.push(<p key={start}>{inline(line)}</p>);
  }
  return result;
}

export default function MarkdownEditorDemo() {
  const { t } = useI18n();
  const initial = t(
    "# 发布计划\n\n本周目标：让文档更容易阅读，并使交付过程可追溯。\n\n## 01 · 交付清单\n- **验证功能**：检查桌面和手机布局。\n- 更新 `README.md`，记录使用方式。\n- 发布预览，邀请团队 review。\n\n## 02 · 验收与风险\n完成变更后保留可用版本，不因小问题反复重写。\n\n```sh\nnpm run typecheck\nnpm run build\n```\n\n> 先验证，再交付。",
    "# Release plan\n\nThis week: make documentation easier to read and delivery traceable.\n\n## 01 · Deliverables\n- **Validate features** on desktop and mobile.\n- Update `README.md` with usage instructions.\n- Publish a preview for team review.\n\n## 02 · Acceptance & risks\nKeep a reviewable version instead of repeatedly rewriting for minor issues.\n\n```sh\nnpm run typecheck\nnpm run build\n```\n\n> Verify before shipping."
  );
  const [draft, setDraft] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("split");
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLElement>(null);
  const editorSnapshot = useRef({start: 0, end: 0, direction: "none" as "forward" | "backward" | "none", top: 0, left: 0});
  const previewTop = useRef(0);
  const restoreEditor = useRef(false);
  const restorePreview = useRef(false);
  const source = draft ?? initial;
  const labels: Record<Mode, string> = { edit: t("编辑", "Edit"), split: t("并排", "Split"), preview: t("预览", "Preview") };

  const changeMode = (next: Mode) => {
    if (next === mode) return;
    const editor = editorRef.current;
    // Hidden panes remain mounted; don't overwrite the saved cursor/scroll with
    // values clamped by a pane that is still expanding.
    if (editor && mode !== "preview" && !restoreEditor.current) {
      editorSnapshot.current = {start: editor.selectionStart, end: editor.selectionEnd,
        direction: editor.selectionDirection, top: editor.scrollTop, left: editor.scrollLeft};
    }
    if (mode !== "edit" && previewRef.current && !restorePreview.current) previewTop.current = previewRef.current.scrollTop;
    restoreEditor.current = next !== "preview";
    restorePreview.current = next !== "edit";
    setMode(next);
  };
  const restore = () => {
    if (restoreEditor.current && mode !== "preview" && editorRef.current) {
      const editor = editorRef.current, saved = editorSnapshot.current;
      editor.setSelectionRange(saved.start, saved.end, saved.direction);
      editor.scrollTop = saved.top;
      editor.scrollLeft = saved.left;
    }
    if (restorePreview.current && mode !== "edit" && previewRef.current) previewRef.current.scrollTop = previewTop.current;
  };
  useLayoutEffect(() => {
    restore();
    // No transitionend is fired in reduced-motion mode.
    const finish = () => {restore();restoreEditor.current=false;restorePreview.current=false;};
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
    } else {
      // Fast toggles may cancel a transition before transitionend fires.
      const timer = window.setTimeout(finish, 230);
      return () => window.clearTimeout(timer);
    }
  }, [mode]);

  const layout = mode === "edit"
    ? "grid-rows-[minmax(0,1fr)_minmax(0,0fr)] @lg:grid-cols-[minmax(0,1fr)_minmax(0,0fr)]"
    : mode === "preview"
      ? "grid-rows-[minmax(0,0fr)_minmax(0,1fr)] @lg:grid-cols-[minmax(0,0fr)_minmax(0,1fr)]"
      : "grid-rows-[minmax(0,1fr)_minmax(0,1fr)] @lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]";

  return <div className={frame}>
    <section className={panel} aria-label={t("Markdown 编辑器示例", "Markdown editor demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700"><FileText size={16}/> release-plan.md</div>
        <div className="flex flex-wrap gap-1" role="group" aria-label={t("视图模式", "View mode")}>
          {(["edit", "split", "preview"] as const).map(value => <button key={value} type="button" className={`${control} ${mode === value ? selected : ""} motion-safe:transition-colors motion-safe:duration-200`} aria-pressed={mode === value} onClick={() => changeMode(value)}>{labels[value]}</button>)}
          <button type="button" className={iconControl} aria-label={t("重置文档", "Reset document")} onClick={() => setDraft(null)}><RotateCcw size={14}/></button>
        </div>
      </header>
      <div data-markdown-layout className={`grid h-[420px] min-w-0 shrink-0 overflow-hidden grid-cols-[minmax(0,1fr)] @lg:grid-rows-[minmax(0,1fr)] @lg:h-[min(52vh,440px)] ${layout} motion-safe:transition-[grid-template-columns,grid-template-rows] motion-safe:duration-200 motion-safe:ease-out`}
        onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName.startsWith("grid-template")) {restore();restoreEditor.current=false;restorePreview.current=false;} }}>
        <div aria-hidden={mode === "preview"} inert={mode === "preview"} data-markdown-pane="source"
          className={`flex min-h-0 min-w-0 flex-col overflow-hidden motion-safe:transition-opacity motion-safe:duration-200 ${mode === "preview" ? "pointer-events-none opacity-0" : "opacity-100"}`}
          onPointerDown={()=>{restoreEditor.current=false;}} onKeyDown={()=>{restoreEditor.current=false;}} onWheel={()=>{restoreEditor.current=false;}}>
          <div className="shrink-0 border-b border-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-500">{t("源文档 · Markdown", "SOURCE · MARKDOWN")}</div>
          <textarea ref={editorRef} aria-label={t("Markdown 源文档", "Markdown source")} value={source} onChange={event => {restoreEditor.current=false;setDraft(event.target.value);}} spellCheck={false} className="block min-h-0 w-full flex-1 resize-none bg-slate-50/40 px-3 py-3 font-mono text-xs leading-relaxed text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"/>
        </div>
        <div aria-hidden={mode === "edit"} inert={mode === "edit"} data-markdown-pane="preview"
          className={`flex min-h-0 min-w-0 flex-col overflow-hidden motion-safe:transition-opacity motion-safe:duration-200 ${mode === "edit" ? "pointer-events-none opacity-0" : "opacity-100"}`}
          onPointerDown={()=>{restorePreview.current=false;}} onKeyDown={()=>{restorePreview.current=false;}} onWheel={()=>{restorePreview.current=false;}}>
          <div className="shrink-0 border-y border-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-500 @lg:border-t-0">{t("实时预览", "LIVE PREVIEW")}</div>
          <article ref={previewRef} aria-label={t("实时预览", "Live preview")} tabIndex={0} className="min-h-0 min-w-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm leading-relaxed text-slate-700 [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-500">{source.trim() ? renderMarkdown(source) : <p className="text-slate-400">{t("开始编辑以查看预览。", "Start typing to see a preview.")}</p>}</article>
        </div>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">
        <span>{t("本地草稿 · 支持标题、粗体、列表、代码及引用", "Local draft · Headings, bold, lists, code and quotes")}</span>
        <span>{source.length} {t("字符", "chars")}</span>
      </footer>
    </section>
  </div>;
}
