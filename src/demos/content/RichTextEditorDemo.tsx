import { useState } from "react";
import { Bold, Italic, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";
import { selectControl, iconControl, frame, panel, selected } from "./ContentShell";

type Kind = "heading" | "paragraph" | "quote";
interface Block { id: number; text: string; kind: Kind; bold: boolean; italic: boolean }

/** A deliberately block-based WYSIWYG editor: styles apply to the active block. */
export default function RichTextEditorDemo() {
  const { t } = useI18n();
  const initial: Block[] = [
    {id: 1, text: t("一次清晰的交付", "A clear handoff"), kind: "heading", bold: false, italic: false},
    {id: 2, text: t("先写明目标，再记录决策与需要验证的细节。", "Start with the goal, then record decisions and details to verify."), kind: "paragraph", bold: false, italic: false},
    {id: 3, text: t("好的文档，让下一位读者不必猜测。", "Good documentation leaves the next reader with nothing to guess."), kind: "quote", bold: false, italic: false},
  ];
  const [draft, setDraft] = useState<Block[] | null>(null);
  const [active, setActive] = useState(2);
  const blocks = draft ?? initial;
  const focus = blocks.find(block => block.id === active) ?? blocks[0];
  const update = (id: number, change: Partial<Block>) => setDraft(blocks.map(block => block.id === id ? {...block, ...change} : block));
  const add = () => {
    const id = Math.max(0, ...blocks.map(block => block.id)) + 1;
    setDraft([...blocks, {id, text: "", kind: "paragraph", bold: false, italic: false}]);
    setActive(id);
  };
  const remove = () => {
    const remaining = blocks.filter(block => block.id !== focus.id);
    if (!remaining.length) return;
    setDraft(remaining);
    setActive(remaining[Math.max(0, blocks.indexOf(focus) - 1)]?.id ?? remaining[0].id);
  };

  return <div className={frame}>
    <section className={panel} aria-label={t("富文本编辑器示例", "Rich text editor demo")}>
      <header className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2" role="group" aria-label={t("文本格式工具栏", "Text formatting controls")}>
        <select aria-label={t("段落样式", "Block style")} value={focus.kind} onChange={event => update(focus.id, {kind: event.target.value as Kind})} className={selectControl}>
          <option value="heading">{t("标题", "Heading")}</option>
          <option value="paragraph">{t("正文", "Paragraph")}</option>
          <option value="quote">{t("引用", "Quote")}</option>
        </select>
        <button type="button" className={`${iconControl} ${focus.bold ? selected : ""}`} aria-label={t("粗体", "Bold")} aria-pressed={focus.bold} onClick={() => update(focus.id, {bold: !focus.bold})}><Bold size={16}/></button>
        <button type="button" className={`${iconControl} ${focus.italic ? selected : ""}`} aria-label={t("斜体", "Italic")} aria-pressed={focus.italic} onClick={() => update(focus.id, {italic: !focus.italic})}><Italic size={16}/></button>
        <button type="button" className={iconControl} aria-label={t("新增段落", "Add paragraph")} onClick={add}><Plus size={16}/></button>
        <button type="button" className={iconControl} aria-label={t("删除当前段落", "Delete active block")} disabled={blocks.length === 1} onClick={remove}><Trash2 size={15}/></button>
        <button type="button" className={`${iconControl} ml-auto`} aria-label={t("重置富文本", "Reset rich text")} onClick={() => {setDraft(null);setActive(2);}}><RotateCcw size={14}/></button>
      </header>
      <div className="min-h-[165px] space-y-2 overflow-y-auto px-3 py-3 sm:px-4">
        <p className="mb-1 text-[11px] text-slate-500">{t("点击任意文本块，直接修改文字或应用上方格式。", "Select any block, edit its text or apply formatting above.")}</p>
        {blocks.map((block, index) => <div key={block.id} className={`min-w-0 rounded-lg border p-1.5 ${focus.id === block.id ? "border-sky-300 bg-sky-50/40" : "border-transparent hover:border-slate-200"}`} onFocus={() => setActive(block.id)}>
          <textarea aria-label={`${t("文本块", "Text block")} ${index+1}`} rows={block.kind === "heading" ? 1 : 2} value={block.text} placeholder={t("输入内容…", "Write something…")} onChange={event => update(block.id, {text: event.target.value})}
            className={`block w-full min-w-0 resize-y bg-transparent px-1 leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${block.kind === "heading" ? "text-lg font-semibold text-slate-900" : block.kind === "quote" ? "border-l-2 border-sky-400 pl-3 text-sm text-slate-600" : "text-sm text-slate-800"} ${block.bold ? "font-bold" : ""} ${block.italic ? "italic" : ""}`}/>
        </div>)}
      </div>
      <footer className="flex flex-wrap justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500"><span>{t("格式应用于当前文本块 · 本地示例", "Formatting applies to the active block · Local demo")}</span><span>{blocks.length} {t("个文本块", "blocks")}</span></footer>
    </section>
  </div>;
}
