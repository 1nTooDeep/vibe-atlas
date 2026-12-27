import { useState } from "react";
import { Check, Copy, WrapText } from "lucide-react";
import { useI18n } from "../../i18n";
import { control, frame, panel, selected } from "./ContentShell";

const snippets = {
  TypeScript: ["type Task = { id: string; status: 'ready' | 'done' };", "", "function readyTasks(tasks: Task[]) {", "  return tasks.filter(task => task.status === 'ready');", "}", "", "const ready = readyTasks([{ id: 'A', status: 'ready' }]);"],
  SQL: ["SELECT tenant_id, COUNT(*) AS ready_count", "FROM task", "WHERE status = 'ready'", "GROUP BY tenant_id", "ORDER BY ready_count DESC;", "", "-- Only ready tasks are counted."],
};
type Language = keyof typeof snippets;

function tokens(line: string) {
  const pieces = line.split(/('.*?'|--.*$|\b(?:type|function|return|const|SELECT|AS|FROM|WHERE|GROUP BY|ORDER BY|DESC|COUNT)\b)/g);
  return pieces.map((part, index) => <span key={index} className={part.startsWith("'") ? "text-amber-200" : part.startsWith("--") ? "text-slate-400" : /^(type|function|return|const|SELECT|AS|FROM|WHERE|GROUP BY|ORDER BY|DESC|COUNT)$/.test(part) ? "text-sky-300" : "text-slate-100"}>{part}</span>);
}

export default function CodeBlockDemo() {
  const { t } = useI18n();
  const [language, setLanguage] = useState<Language>("TypeScript");
  const [wrap, setWrap] = useState(false);
  const [copyState, setCopyState] = useState<"idle"|"success"|"failed">("idle");
  const source = snippets[language].join("\n");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopyState("success");
    } catch {
      setCopyState("failed");
    }
  };
  return <div className={frame}>
    <section className={panel} aria-label={t("代码块示例", "Code block demo")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label={t("代码语言", "Code language")}>
          {(Object.keys(snippets) as Language[]).map(value => <button key={value} type="button" className={`${control} ${language === value ? selected : ""}`} aria-pressed={language===value} onClick={() => {setLanguage(value);setCopyState("idle");}}>{value}</button>)}
        </div>
        <div className="flex flex-wrap gap-1">
          <button type="button" className={`${control} ${wrap ? selected : ""}`} aria-pressed={wrap} onClick={() => setWrap(value => !value)}><WrapText size={15}/>{t("换行", "Wrap")}</button>
          <button type="button" className={control} onClick={() => void copy()}>{copyState === "success" ? <Check size={15}/> : <Copy size={15}/>} {copyState === "success" ? t("已复制", "Copied") : t("复制", "Copy")}</button>
        </div>
      </header>
      <div className="min-w-0 overflow-x-auto bg-slate-950 px-3 py-4 font-mono text-xs leading-[1.9]" tabIndex={0} aria-label={t("源代码", "Source code")}>
        {snippets[language].map((line, index) => <div key={index} className={`grid min-h-5 grid-cols-[1.5rem_minmax(0,1fr)] gap-2 ${wrap ? "" : "w-max min-w-full"}`}>
          <span aria-hidden="true" className="select-none text-right text-slate-500">{index+1}</span>
          <code className={wrap ? "whitespace-pre-wrap [overflow-wrap:anywhere]" : "whitespace-pre"}>{tokens(line)}</code>
        </div>)}
      </div>
      <footer className="flex flex-wrap justify-between gap-2 border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">
        <span>{language} · {snippets[language].length} {t("行", "lines")}</span>
        <span role="status">{copyState === "failed" ? t("复制不可用，请手动选择代码。", "Clipboard unavailable; select the code manually.") : copyState === "success" ? t("已复制纯文本代码（不含行号）", "Plain source copied, without line numbers.") : t("可切换语言、换行并复制代码", "Switch language, wrap or copy source")}</span>
      </footer>
    </section>
  </div>;
}
