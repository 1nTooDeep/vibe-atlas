import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Pin, RotateCcw, Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";

type Row = { id: number; zh: string; en: string; pinned?: boolean };
const INITIAL: Row[] = [
  { id: 1, zh: "回复设计评审意见", en: "Reply to design review" },
  { id: 2, zh: "修复登录页对比度", en: "Fix login page contrast" },
  { id: 3, zh: "给 PR 补截图", en: "Add screenshots to the PR" },
];
const OPEN_W = 104;

/** Swipe Actions —— 行左滑露出置顶/删除：drag 跟手，过阈值吸附 */
export default function SwipeActionsDemo() {
  const { t } = useI18n();
  const reduce=useReducedMotion();
  const [rows, setRows] = useState<Row[]>(INITIAL);
  const [draggingId,setDraggingId]=useState<number|null>(null);
  const [openId, setOpenId] = useState<number | null>(null);

  const remove = (id: number) => {
    setRows((r) => r.filter((x) => x.id !== id));
    setOpenId(null);
  };
  const pin = (id: number) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, pinned: !x.pinned } : x)));
    setOpenId(null);
  };

  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-1.5 bg-slate-100 px-4 pb-10 pt-11">
      {rows.map((row) => (
        <div key={row.id} className="relative overflow-hidden rounded-xl">
          {/* 底层操作 */}
          <div inert={openId!==row.id} aria-hidden={openId!==row.id} className={`absolute inset-y-0 right-0 flex ${openId===row.id||draggingId===row.id?"visible":"invisible"}`} style={{ width: OPEN_W }}>
            <button onClick={() => pin(row.id)} aria-label={t("置顶", "Pin")} className="grid w-1/2 place-items-center bg-sky-500 text-white transition hover:bg-sky-400">
              <Pin size={13} />
            </button>
            <button onClick={() => remove(row.id)} aria-label={t("删除", "Delete")} className="grid w-1/2 place-items-center bg-rose-500 text-white transition hover:bg-rose-400">
              <Trash2 size={13} />
            </button>
          </div>
          {/* 行本体：drag 跟手 + 吸附 */}
          <motion.div
            tabIndex={0} role="button" aria-expanded={openId===row.id} aria-label={t(row.zh,row.en)+t("，显示操作",", reveal actions")} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setOpenId(openId===row.id?null:row.id)}if(e.key==="Escape"){setOpenId(null)}}}
            drag="x"
            dragConstraints={{ left: -OPEN_W, right: 0 }}
            dragElastic={0} onDragStart={()=>setDraggingId(row.id)}
            animate={{ x: openId === row.id ? -OPEN_W : 0 }}
            transition={reduce?{duration:0}:{type:"spring",stiffness:400,damping:34}}
            onDragEnd={(_, info) => {
              setDraggingId(null);
              const shouldOpen = info.offset.x < -48 || info.velocity.x < -300;
              setOpenId(shouldOpen ? row.id : null);
            }}
            className="relative flex cursor-grab items-center gap-2 rounded-none border border-slate-200 bg-white px-3 py-2.5 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${row.pinned ? "bg-sky-500" : "bg-slate-300"}`} />
            <span className="truncate text-[10px] font-medium text-slate-700">{t(row.zh, row.en)}</span>
            {row.pinned && <Pin size={9} className="ml-auto shrink-0 text-sky-500" />}
          </motion.div>
        </div>
      ))}
      {rows.length === 0 && (
        <div className="grid h-16 place-items-center text-[10px] text-slate-400">
          {t("删光了——点重置回来", "All gone — reset to bring them back")}
        </div>
      )}
      <div className="mt-1 flex items-center justify-between">
        <p className="text-[9px] text-slate-400">{t("按住行往左拖，过阈值吸附", "Hold and drag left; past threshold it snaps")}</p>
        <button onClick={() => { setRows(INITIAL); setOpenId(null); }} aria-label={t("重置", "Reset")} className="grid h-6 w-6 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition hover:text-slate-600">
          <RotateCcw size={11} />
        </button>
      </div>
    </div>
  );
}
