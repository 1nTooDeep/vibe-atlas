import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, RotateCcw } from "lucide-react";
import { useI18n } from "../../i18n";
import { button, frame, panel, primary } from "./TransitionDemoShell";

type Validation = "idle" | "invalid" | "valid";

export default function ErrorShakeDemo() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [value,setValue] = useState("");
  const [state,setState] = useState<Validation>("idle");
  const fieldId = useId();
  const helpId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const animation = useRef<Animation|null>(null);
  useEffect(()=>()=>animation.current?.cancel(),[]);
  useEffect(()=>{if(reduced)animation.current?.cancel();},[reduced]);
  const clear = () => { animation.current?.cancel();setState("idle"); };
  const validate = () => {
    animation.current?.cancel();
    if(value.trim().length >= 3) {setState("valid");return;}
    setState("invalid");
    input.current?.focus();
    if(!reduced) animation.current = wrapper.current?.animate(
      [0,-5,5,-3,3,0].map(x=>({transform:`translateX(${x}px)`})),
      {duration:280,easing:"ease-out"}
    ) ?? null;
  };

  return <div className={frame}>
    <section className={panel} aria-label={t("错误抖动示例","Error shake demo")}>
      <header className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2"><span className="text-xs font-semibold text-slate-700">{t("本地表单校验","Local form validation")}</span><span className="text-[11px] text-slate-500">{reduced?t("系统：无位移","OS: no movement"):"280 ms"}</span></header>
      <form noValidate onSubmit={event=>{event.preventDefault();validate();}} className="px-3 py-3">
        <label htmlFor={fieldId} className="block text-sm font-semibold text-slate-800">{t("工作区名称","Workspace name")}</label>
        <div ref={wrapper} data-motion-sample="error-shake" className="mt-1.5">
          <input id={fieldId} ref={input} value={value} onChange={event=>{setValue(event.target.value);clear();}} aria-invalid={state==="invalid"} aria-describedby={helpId} placeholder={t("至少输入 3 个字符","At least 3 characters")} className={`min-h-11 w-full rounded-xl border px-3 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 ${state==="invalid"?"border-red-400 focus-visible:outline-red-500":state==="valid"?"border-emerald-400 focus-visible:outline-emerald-600":"border-slate-300 focus-visible:outline-sky-600"}`}/>
        </div>
        <div id={helpId} role={state==="invalid"?"alert":"status"} className={`mt-1.5 flex min-h-6 items-center gap-1.5 text-xs leading-relaxed ${state==="invalid"?"text-red-700":state==="valid"?"text-emerald-700":"text-slate-500"}`}>
          {state==="invalid"?<AlertCircle size={14} className="shrink-0"/>:state==="valid"?<CheckCircle2 size={14} className="shrink-0"/>:null}
          {state==="invalid"?t("名称过短，请输入至少 3 个字符。","Name is too short. Enter at least 3 characters."):state==="valid"?t("校验通过。","Validation passed."):t("直接提交，观察错误反馈。","Submit an empty value to see the error.")}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="submit" className={primary}>{t("校验","Validate")}</button>
          <button type="button" className={button} onClick={()=>{setValue("");clear();}}><RotateCcw size={14}/>{t("重置","Reset")}</button>
        </div>
      </form>
      <footer className="border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">{t("错误只抖动一次，提示持续可读；不依赖颜色或动效本身。","One short shake; the message remains readable. Neither motion nor color is the only cue.")}</footer>
    </section>
  </div>;
}
