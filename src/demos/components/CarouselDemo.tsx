import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useI18n } from "../../i18n";

const SLIDES = [
  { bg: "from-sky-500 to-indigo-500", zh: "秒级部署", en: "Deploy in seconds", subZh: "推送即上线", subEn: "Push to ship" },
  { bg: "from-emerald-500 to-teal-500", zh: "全球加速", en: "Global edge", subZh: "35 个节点", subEn: "35 regions" },
  { bg: "from-rose-500 to-orange-500", zh: "实时协作", en: "Realtime collab", subZh: "多人同屏", subEn: "Multiplayer" },
];

/** Carousel —— 箭头 + 可点圆点 + 自动播放（hover / 手动暂停） */
export default function CarouselDemo() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!auto || hover) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % SLIDES.length), 3000);
    return () => window.clearInterval(id);
  }, [auto, hover]);

  const go = (d: number) => setI((x) => (x + d + SLIDES.length) % SLIDES.length);

  return (
    <div
      className="absolute inset-0 flex flex-col justify-center gap-2.5 bg-slate-50 px-5 pb-10 pt-11"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative h-28 overflow-hidden rounded-2xl shadow-sm">
        {SLIDES.map((s, idx) => (
          <div
            key={s.en}
            aria-hidden={idx !== i}
            className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br text-white transition-opacity duration-300 ${s.bg} ${idx === i ? "opacity-100" : "opacity-0"}`}
          >
            <div className="text-base font-black">{t(s.zh, s.en)}</div>
            <div className="mt-0.5 text-[10px] text-white/80">{t(s.subZh, s.subEn)}</div>
          </div>
        ))}
        <button onClick={() => go(-1)} aria-label={t("上一张", "Previous slide")} className="absolute left-1.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40">
          <ChevronLeft size={13} />
        </button>
        <button onClick={() => go(1)} aria-label={t("下一张", "Next slide")} className="absolute right-1.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40">
          <ChevronRight size={13} />
        </button>
      </div>
      <div className="flex items-center justify-center gap-2">
        <div className="flex gap-1.5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.en}
              onClick={() => setI(idx)}
              aria-label={t(`第 ${idx + 1} 张`, `Slide ${idx + 1}`)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-4 bg-slate-800" : "w-1.5 bg-slate-300 hover:bg-slate-400"}`}
            />
          ))}
        </div>
        <button
          onClick={() => setAuto((a) => !a)}
          aria-label={auto ? t("暂停自动播放", "Pause auto-play") : t("开始自动播放", "Start auto-play")}
          className="grid h-5 w-5 place-items-center rounded-full bg-slate-200 text-slate-600 transition hover:bg-slate-300"
        >
          {auto ? <Pause size={9} /> : <Play size={9} />}
        </button>
      </div>
    </div>
  );
}
