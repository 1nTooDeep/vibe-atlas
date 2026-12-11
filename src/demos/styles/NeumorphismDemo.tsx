import { useState } from "react";
import { Heart, Play } from "lucide-react";
import { useI18n } from "../../i18n";

/** Neumorphism —— 同色浮雕：保留原型「点击按压凹陷」交互 */
export default function NeumorphismDemo() {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#e8ebf2]">
      <div className="flex items-center gap-5">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
          className={`fx-neu-raised grid h-16 w-16 place-items-center rounded-full ${playing ? "fx-neu-pressed text-sky-600" : "text-slate-500"}`}
        >
          <Play size={22} className={playing ? "fill-current" : ""} />
        </button>
        <button
          onClick={() => setLiked((l) => !l)}
          aria-pressed={liked}
          className={`fx-neu-raised grid h-14 w-14 place-items-center rounded-full ${liked ? "fx-neu-pressed text-rose-500" : "text-slate-400"}`}
        >
          <Heart size={20} className={liked ? "fill-current" : ""} />
        </button>
      </div>
      <div className="flex w-48 items-center gap-3">
        <div className="fx-neu-inset-small h-2.5 flex-1 rounded-full">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" />
        </div>
        <span className="text-[10px] font-semibold tabular-nums text-slate-400">02:41</span>
      </div>
      <p className="text-[10px] font-medium text-slate-400">{t("点按钮试试「按压凹陷」", "Tap the buttons — feel the pressed-in state")}</p>
    </div>
  );
}
