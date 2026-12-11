import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useI18n } from "../../i18n";

const USERS = [
  "王小哲 Wang Zhe",
  "Lin Chen",
  "Ana Silva",
  "Kenji Ito",
  "Maria Garcia",
  "李慕白 Li Mubai",
  "Sarah Kim",
  "Tom Hardy",
  "Priya Patel",
  "Diego Ruiz",
];

/** Combobox —— 输入过滤 + 多选回填标签 */
export default function ComboboxDemo() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [sel, setSel] = useState(0);

  const filtered = useMemo(
    () => USERS.filter((u) => u.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const pick = (u: string) => {
    if (picked.includes(u) || picked.length >= 3) return;
    setPicked((p) => [...p, u]);
    setQuery("");
    setSel(0);
  };

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-white px-4 pb-11 pt-12">
      {/* 已选标签 */}
      <div className="flex min-h-7 flex-wrap gap-1">
        <AnimatePresence>
          {picked.map((u) => (
            <motion.span
              key={u}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
              className="flex items-center gap-1 rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-700"
            >
              {u}
              <button
                onClick={() => setPicked((p) => p.filter((x) => x !== u))}
                aria-label={`${t("移除", "Remove")} ${u}`}
                className="text-indigo-400 hover:text-indigo-700"
              >
                <X size={10} />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        {picked.length === 0 && (
          <span className="text-[10px] text-slate-300">{t("尚未选择负责人（最多 3）", "No assignees yet (max 3)")}</span>
        )}
      </div>
      {/* 输入 + 列表 */}
      <div className="rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-100 px-2.5 py-2">
          <Search size={12} className="text-slate-400" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered[sel]) pick(filtered[sel]);
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(s + 1, filtered.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(0, s - 1));
              }
            }}
            placeholder={t("搜索用户…", "Search users…")}
            className="w-full text-xs text-slate-800 outline-none placeholder:text-slate-300"
          />
          <span className="shrink-0 text-[9px] tabular-nums text-slate-300">
            {t(`500 条 · 匹配 ${filtered.length}`, `500 total · ${filtered.length} matches`)}
          </span>
        </div>
        <div className="max-h-24 overflow-y-auto p-1">
          {filtered.length === 0 ? (
            <div className="px-2 py-2 text-center text-[10px] text-slate-400">{t("没有匹配的用户", "No matching users")}</div>
          ) : (
            filtered.map((u, i) => (
              <button
                key={u}
                onClick={() => pick(u)}
                onMouseEnter={() => setSel(i)}
                className={`flex w-full items-center justify-between rounded-lg px-2 py-1 text-left text-[11px] ${
                  i === sel ? "bg-slate-100 text-slate-900" : "text-slate-600"
                }`}
              >
                {u}
                {picked.includes(u) && <span className="text-[9px] text-indigo-500">{t("已选", "picked")}</span>}
              </button>
            ))
          )}
        </div>
      </div>
      <p className="text-center text-[10px] text-slate-400">
        {t("500 个选项里靠输入找 · 回车选中 · 最多 3 人", "Filter 500 options by typing · Enter picks · max 3")}
      </p>
    </div>
  );
}
