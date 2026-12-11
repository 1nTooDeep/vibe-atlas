import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CornerDownLeft, Rocket, Search, Settings, Table2 } from "lucide-react";
import { useI18n } from "../../i18n";

interface Cmd {
  id: string;
  group: string;
  icon: typeof Rocket;
}

/** Command Palette —— Cmd/Ctrl+K 唤起，↑↓ 选择、回车执行、Esc 关闭 */
export default function CommandPaletteDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [ran, setRan] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = [
    { id: t("打开项目列表", "Open projects"), group: t("跳转", "Navigate"), icon: Table2 },
    { id: t("部署设置", "Deploy settings"), group: t("跳转", "Navigate"), icon: Settings },
    { id: t("新建部署", "New deployment"), group: t("操作", "Actions"), icon: Rocket },
    { id: t("清空缓存", "Clear cache"), group: t("操作", "Actions"), icon: Rocket },
  ];
  const filtered = cmds.filter((c) => c.id.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSel((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSel((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      }
      if (e.key === "Enter" && filtered[sel]) {
        setRan(filtered[sel].id);
        setOpen(false);
        window.setTimeout(() => setRan(null), 1600);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, sel]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSel(0);
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  return (
    <div className="absolute inset-0 bg-slate-100">
      <div className="grid h-full place-items-center">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-sm transition hover:border-slate-400"
        >
          <Search size={13} />
          {t("全局命令面板", "Command palette")}
          <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[9px] text-slate-400">⌘K</kbd>
        </button>
      </div>
      {ran && (
        <div className="absolute bottom-3 left-1/2 z-40 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-[10px] font-medium text-white shadow-lg">
          ✓ {t("已执行：", "Ran: ")} {ran}
        </div>
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            key="cp-mask"
            className="absolute inset-0 z-20 grid place-items-start justify-center bg-slate-950/45 pt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="w-64 overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2.5">
                <Search size={12} className="text-slate-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSel(0);
                  }}
                  placeholder={t("输入命令或搜索…", "Type a command or search…")}
                  className="w-full text-xs text-slate-800 outline-none placeholder:text-slate-300"
                />
                <kbd className="rounded border border-slate-200 px-1 font-mono text-[8px] text-slate-400">Esc</kbd>
              </div>
              <div className="max-h-40 overflow-y-auto p-1">
                {filtered.length === 0 && (
                  <div className="px-2 py-3 text-center text-[10px] text-slate-400">{t("没有匹配的命令", "No matching commands")}</div>
                )}
                {filtered.map((c, i) => (
                  <button
                    key={c.id}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => {
                      setRan(c.id);
                      setOpen(false);
                      window.setTimeout(() => setRan(null), 1600);
                    }}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[11px] ${
                      i === sel ? "bg-slate-100 text-slate-900" : "text-slate-600"
                    }`}
                  >
                    <c.icon size={12} className="shrink-0 text-slate-400" />
                    <span className="flex-1 truncate">{c.id}</span>
                    <span className="text-[8px] uppercase tracking-wide text-slate-300">{c.group}</span>
                    {i === sel && <CornerDownLeft size={10} className="text-slate-400" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
