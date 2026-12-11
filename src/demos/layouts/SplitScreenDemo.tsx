import { DeviceFrame, useViewMode, ViewToggle } from "./kit";
import { useI18n } from "../../i18n";

/** Split Screen —— 左右分屏（悬停分隔区产生呼吸感，移动端纵向堆叠） */
export default function SplitScreenDemo() {
  const { t } = useI18n();
  const [mode, setMode] = useViewMode();
  const mobile = mode === "mobile";
  return (
    <>
      <DeviceFrame mode={mode}>
        <div
          className={`flex flex-1 flex-col justify-center gap-2 p-4 transition-all duration-300 ${mobile ? "" : "hover:flex-[1.12]"}`}
        >
          <div className="h-2.5 w-3/4 rounded bg-slate-800" />
          <div className="h-2 w-2/3 rounded bg-slate-300" />
          <div className="h-2 w-1/2 rounded bg-slate-200" />
          <span className="mt-1.5 w-fit rounded-full bg-sky-600 px-3 py-1 text-[9px] font-semibold text-white">
            {t("立即体验", "Try it free")}
          </span>
        </div>
        <div
          className={`flex items-center justify-center border-slate-100 bg-gradient-to-br from-indigo-100 to-sky-100 p-3 transition-all duration-300 ${mobile ? "border-t" : "border-l hover:flex-[0.9]"}`}
        >
          <div className="h-full w-full rounded-lg border border-white/80 bg-white/75 shadow-sm backdrop-blur" />
        </div>
      </DeviceFrame>
      <ViewToggle mode={mode} onChange={setMode} />
    </>
  );
}
