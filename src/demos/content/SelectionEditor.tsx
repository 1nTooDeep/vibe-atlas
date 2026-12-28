import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Bold, Italic, Link2, Plus, RotateCcw, Trash2, Undo2, Redo2, X, Check } from "lucide-react";
import { useI18n } from "../../i18n";
import { control, frame, iconControl, panel } from "./ContentShell";

type Point = { left:number; top:number; placement:"above"|"below" };
type Format = { bold:boolean; italic:boolean; block:string; undo:boolean; redo:boolean };
const emptyFormat:Format = {bold:false,italic:false,block:"",undo:false,redo:false};
type Command = "bold" | "italic" | "formatBlock" | "createLink" | "undo" | "redo" | "insertParagraph" | "delete" | "insertText";
const bubbleButton = "inline-flex size-11 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-slate-100 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-300 aria-pressed:bg-sky-500/30 aria-pressed:text-sky-200 sm:size-8";

/** Shared, deliberately local browser-native WYSIWYG example. Native editing commands
 * retain the browser's undo history; production editors may use a structured model. */
export function SelectionEditor({standalone=false}: {standalone?:boolean}) {
  const {t} = useI18n();
  const hintId=useId();
  const hostRef=useRef<HTMLDivElement>(null);
  const editorRef=useRef<HTMLDivElement>(null);
  const menuRef=useRef<HTMLDivElement>(null);
  const urlRef=useRef<HTMLInputElement>(null);
  const saved=useRef<Range|null>(null);
  const backward=useRef(false);
  const active=useRef(false);
  const dirty=useRef(false);
  const [open,setOpen]=useState(false);
  const [point,setPoint]=useState<Point|null>(null);
  const [format,setFormat]=useState<Format>(emptyFormat);
  const [canRemove,setCanRemove]=useState(false);
  const [linkOpen,setLinkOpen]=useState(false);
  const [url,setUrl]=useState("");
  const [error,setError]=useState(false);
  const [version,setVersion]=useState(0);

  const dismiss=()=>{
    active.current=false;setOpen(false);setLinkOpen(false);setError(false);
  };
  const inside=(range:Range,editor:HTMLElement)=>editor.contains(range.startContainer)&&editor.contains(range.endContainer);
  const reposition=()=>{
    const host=hostRef.current,menu=menuRef.current,range=saved.current,editor=editorRef.current;
    if(!active.current||!host||!menu||!range||!editor||!inside(range,editor)||range.collapsed)return;
    const rect=range.getBoundingClientRect(),bounds=host.getBoundingClientRect();
    const stage=host.closest("[data-demo-stage]")?.getBoundingClientRect();
    const viewport=window.visualViewport;
    const minX=Math.max(bounds.left,stage?.left??0,viewport?.offsetLeft??0)+4;
    const maxX=Math.min(bounds.right,stage?.right??window.innerWidth,(viewport?.offsetLeft??0)+(viewport?.width??window.innerWidth))-4;
    const minY=Math.max(bounds.top,stage?.top??0,viewport?.offsetTop??0)+4;
    const maxY=Math.min(bounds.bottom,stage?.bottom??window.innerHeight,(viewport?.offsetTop??0)+(viewport?.height??window.innerHeight))-4;
    // Hide offscreen selections; when they re-enter, the same saved range reanchors.
    if(rect.bottom<minY||rect.top>maxY||maxY<=minY||maxX<=minX){setPoint(null);return;}
    const w=menu.offsetWidth,h=menu.offsetHeight;
    const below=rect.top-h-6<minY;
    const x=Math.max(minX,Math.min(rect.left+(rect.width-w)/2,maxX-w));
    const y=Math.max(minY,Math.min(below?rect.bottom+6:rect.top-h-6,maxY-h));
    const next:Point={left:x-bounds.left,top:y-bounds.top,placement:below?"below":"above"};
    setPoint(old=>old&&old.left===next.left&&old.top===next.top&&old.placement===next.placement?old:next);
  };
  const refreshFormat=()=>{
    const next={bold:document.queryCommandState("bold"),italic:document.queryCommandState("italic"),
      block:document.queryCommandValue("formatBlock").toLowerCase(),undo:document.queryCommandEnabled("undo"),redo:document.queryCommandEnabled("redo")};
    setFormat(old=>Object.keys(next).every(key=>old[key as keyof Format]===next[key as keyof Format])?old:next);
  };
  const capture=()=>{
    const selection=window.getSelection(),editor=editorRef.current;
    if(!editor||!selection)return;
    // A focused menu/link field may have its own caret. Preserve the editor's range.
    if(menuRef.current?.contains(document.activeElement))return;
    if(!selection.rangeCount||!inside(selection.getRangeAt(0),editor)){dismiss();return;}
    const range=selection.getRangeAt(0);
    saved.current=range.cloneRange();
    backward.current=!range.collapsed&&selection.anchorNode===range.endContainer&&selection.anchorOffset===range.endOffset;
    setCanRemove(editor.childElementCount>1&&range.startContainer!==editor);
    refreshFormat();
    if(selection.isCollapsed){dismiss();return;}
    active.current=true;setOpen(true);reposition();
  };

  useEffect(()=>{
    const pointer=(event:PointerEvent)=>{
      if(event.target instanceof Node&&!hostRef.current?.contains(event.target))dismiss();
    };
    const focus=(event:FocusEvent)=>{
      if(event.target instanceof Node&&!hostRef.current?.contains(event.target))dismiss();
    };
    document.addEventListener("selectionchange",capture);
    document.addEventListener("pointerdown",pointer);
    document.addEventListener("focusin",focus);
    window.addEventListener("resize",reposition);
    document.addEventListener("scroll",reposition,true);
    window.visualViewport?.addEventListener("resize",reposition);
    window.visualViewport?.addEventListener("scroll",reposition);
    return()=>{
      document.removeEventListener("selectionchange",capture);document.removeEventListener("pointerdown",pointer);document.removeEventListener("focusin",focus);
      window.removeEventListener("resize",reposition);document.removeEventListener("scroll",reposition,true);
      window.visualViewport?.removeEventListener("resize",reposition);
      window.visualViewport?.removeEventListener("scroll",reposition);
    };
  },[]);
  useLayoutEffect(()=>{
    const editor=editorRef.current;
    if(!editor||dirty.current)return;
    const blocks = standalone
      ? [["h3",t("文字选择，就是操作入口。","Text selection is the entry point.")],["p",t("拖选这段文字，再从浮动工具栏中选择格式。你可以加粗、设为斜体，或添加链接。","Select a phrase in this paragraph, then choose a format from the floating toolbar. Try bold, italic, or a link.")]]
      : [["h3",t("一次清晰的交付","A clear handoff")],["p",t("先写明目标，再记录决策与需要验证的细节。","Start with the goal, then record decisions and details to verify.")],["blockquote",t("好的文档，让下一位读者不必猜测。","Good documentation leaves the next reader with nothing to guess.")]];
    editor.replaceChildren(...blocks.map(([tag,content])=>{const el=document.createElement(tag);el.textContent=content;return el;}));
  },[version,t,standalone]);
  useLayoutEffect(()=>{if(open)reposition();},[open,linkOpen,error]);
  useLayoutEffect(()=>{if(linkOpen)urlRef.current?.focus();},[linkOpen]);

  const restore=()=>{
    const editor=editorRef.current,range=saved.current,selection=window.getSelection();
    if(!editor||!range||!selection||!inside(range,editor))return false;
    editor.focus({preventScroll:true});
    selection.removeAllRanges();
    if(backward.current&&!range.collapsed)selection.setBaseAndExtent(range.endContainer,range.endOffset,range.startContainer,range.startOffset);
    else selection.addRange(range.cloneRange());
    return true;
  };
  const run=(command:Command,value?:string)=>{
    if(!restore())return;
    // execCommand is used in this small demo only, since browsers preserve native
    // undo/redo for these commands. Raw HTML is never passed to it.
    document.execCommand(command,false,value);
    dirty.current=true;
    capture();
  };
  const beginLink=()=>{
    setLinkOpen(true);setUrl("");setError(false);
  };
  const applyLink=()=>{
    let target:URL;
    try{target=new URL(url.trim());}
    catch{setError(true);return;}
    if(target.protocol!=="https:"&&target.protocol!=="http:"){setError(true);return;}
    setLinkOpen(false);setError(false);run("createLink",target.href);
  };
  const cancelLink=()=>{
    setLinkOpen(false);setError(false);restore();capture();
  };
  const reset=()=>{
    dismiss();saved.current=null;backward.current=false;dirty.current=false;setFormat(emptyFormat);setCanRemove(false);setVersion(value=>value+1);
  };
  const add=()=>{
    const editor=editorRef.current,selection=window.getSelection();if(!editor||!selection)return;
    const range=document.createRange();range.selectNodeContents(editor);range.collapse(false);saved.current=range;backward.current=false;
    run("insertParagraph");run("formatBlock","p");
  };
  const remove=()=>{
    const editor=editorRef.current,range=saved.current;if(!editor||!range||!inside(range,editor)||editor.childElementCount<2)return;
    let block=range.startContainer.nodeType===Node.ELEMENT_NODE?range.startContainer as Element:range.startContainer.parentElement;
    while(block&&block.parentElement!==editor&&block!==editor)block=block.parentElement;
    if(!block||block===editor)return;
    const target=document.createRange();target.selectNode(block);saved.current=target;backward.current=false;run("delete");
  };
  const keyboard=(event:KeyboardEvent)=>{
    if(event.altKey&&event.key==="F10"&&open&&point){
      event.preventDefault();menuRef.current?.querySelector("button")?.focus();
    }
    if(event.key==="Escape"&&active.current){
      event.preventDefault();event.stopPropagation();
      if(restore())window.getSelection()?.collapseToEnd();dismiss();
    }
  };
  const heading=(level:"h2"|"h3")=>run("formatBlock",format.block===level?"p":level);
  const shown=open&&point!==null;

  return <div className={frame}>
    <section className={panel} aria-label={standalone?t("浮动编辑工具栏示例","Floating toolbar demo"):t("富文本编辑器示例","Rich text editor demo")}>
      <header className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <span className="text-xs font-semibold text-slate-700">{standalone?t("选区工具栏","Selection toolbar"):t("文档编辑器","Document editor")}</span>
        <div role="group" aria-label={t("文档操作","Document actions")} className="flex flex-wrap items-center gap-1" onPointerDown={event=>{if(event.target instanceof Element&&event.target.closest("button"))event.preventDefault();}}>
          <button type="button" className={iconControl} aria-label={t("撤销","Undo")} disabled={!format.undo} onClick={()=>run("undo")}><Undo2 size={16}/></button>
          <button type="button" className={iconControl} aria-label={t("重做","Redo")} disabled={!format.redo} onClick={()=>run("redo")}><Redo2 size={16}/></button>
          {!standalone&&<>
            <button type="button" className={iconControl} aria-label={t("新增段落","Add paragraph")} onClick={add}><Plus size={16}/></button>
            <button type="button" className={iconControl} aria-label={t("删除当前段落","Delete active block")} disabled={!canRemove} onClick={remove}><Trash2 size={15}/></button>
          </>}
          <button type="button" className={iconControl} aria-label={t("重置富文本","Reset rich text")} onClick={reset}><RotateCcw size={14}/></button>
        </div>
      </header>
      <div ref={hostRef} className="relative min-w-0 px-3 pb-4 pt-3 sm:px-5" onKeyDown={keyboard}>
        <p id={hintId} className="mb-3 text-[11px] leading-relaxed text-slate-500">{t("选中任意一段文字，浮动格式工具栏会出现。键盘可按 Alt + F10 进入工具栏。","Select any text to reveal formatting controls. Press Alt + F10 to focus the toolbar.")}</p>
        <div key={version} ref={editorRef} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={t("文档正文","Document content")} aria-describedby={hintId}
          className="min-h-[142px] space-y-3 rounded-xl border border-slate-200 p-3 text-sm leading-relaxed text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-sky-400 [overflow-wrap:anywhere] [&_h2]:text-xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-semibold [&_blockquote]:border-l-2 [&_blockquote]:border-sky-400 [&_blockquote]:pl-3 [&_blockquote]:text-slate-600 [&_a]:text-sky-700 [&_a]:underline"
          onInput={()=>{dirty.current=true;capture();}} onPointerUp={capture} onKeyUp={capture}
          onPaste={event=>{event.preventDefault();document.execCommand("insertText",false,event.clipboardData.getData("text/plain"));dirty.current=true;capture();}}
          onDrop={event=>event.preventDefault()}
          onClick={event=>{if(event.target instanceof Element&&event.target.closest("a"))event.preventDefault();}}/>
        <div ref={menuRef} role="toolbar" aria-label={t("浮动编辑工具栏","Floating editing toolbar")} aria-hidden={!shown} inert={!shown} data-placement={point?.placement??"above"}
          style={{left:point?.left??4,top:point?.top??4}}
          className={`absolute z-20 max-w-[calc(100%-8px)] rounded-xl bg-slate-900 p-1 shadow-xl ring-1 ring-slate-700/60 motion-safe:transition-[opacity,transform] motion-safe:duration-150 ${shown?"opacity-100 translate-y-0":"pointer-events-none opacity-0 translate-y-1"}`}
          onPointerDown={event=>{if(event.target instanceof Element&&event.target.closest("button"))event.preventDefault();}}>
          <div className="flex flex-wrap gap-0.5">
            <button type="button" aria-label={t("二级标题","Heading 2")} aria-pressed={format.block==="h2"} className={bubbleButton} onClick={()=>heading("h2")}>H2</button>
            <button type="button" aria-label={t("三级标题","Heading 3")} aria-pressed={format.block==="h3"} className={bubbleButton} onClick={()=>heading("h3")}>H3</button>
            <button type="button" aria-label={t("粗体","Bold")} aria-pressed={format.bold} className={bubbleButton} onClick={()=>run("bold")}><Bold size={15}/></button>
            <button type="button" aria-label={t("斜体","Italic")} aria-pressed={format.italic} className={bubbleButton} onClick={()=>run("italic")}><Italic size={15}/></button>
            <button type="button" aria-label={t("添加链接","Add link")} aria-expanded={linkOpen} className={bubbleButton} onClick={beginLink}><Link2 size={15}/></button>
          </div>
          {linkOpen&&<form className="mt-1 flex max-w-[230px] flex-wrap items-center gap-1 border-t border-slate-700 px-1 pt-1"
            onSubmit={event=>{event.preventDefault();applyLink();}}>
            <input ref={urlRef} aria-label={t("链接地址","Link URL")} value={url} onChange={event=>{setUrl(event.target.value);setError(false);}} aria-invalid={error}
              placeholder="https://example.com" className="min-h-11 min-w-0 flex-1 rounded-md bg-slate-800 px-2 text-xs text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-sky-300 sm:min-h-8"/>
            <button type="submit" className={bubbleButton} aria-label={t("应用链接","Apply link")}><Check size={16}/></button>
            <button type="button" className={bubbleButton} aria-label={t("取消链接","Cancel link")} onClick={cancelLink}><X size={16}/></button>
            {error&&<span role="alert" className="w-full px-1 pb-1 text-[11px] text-rose-200">{t("请输入有效的 HTTP(S) 链接。","Enter a valid HTTP(S) URL.")}</span>}
          </form>}
        </div>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">
        <span>{t("粗斜体、链接作用于选区；标题作用于所在块。","Bold, italic and links affect the selection; headings affect its block.")}</span>
        <a className={`${control} text-sky-700!`} href={standalone?"?module=content#rich-text-editor":"?module=components#floating-toolbar"}>{standalone?t("组合应用：富文本","Rich text example"):t("术语：浮动工具栏","Term: Floating toolbar")}</a>
      </footer>
    </section>
  </div>;
}
