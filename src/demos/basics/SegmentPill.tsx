/** Stable, reusable segmented choice with horizontal indicator. */
export function SegmentPill<T extends string | boolean>({value, options, onChange, label}: {value:T;options:readonly {value:T;label:string}[];onChange:(v:T)=>void;label:string}) {
  const index=options.findIndex(o=>o.value===value);
  return <div role="group" aria-label={label} onKeyDown={event=>{
    const key=event.key;
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(key))return;
    event.preventDefault();
    const next=key==="Home"?0:key==="End"?options.length-1:(index+(key==="ArrowRight"?1:-1)+options.length)%options.length;
    onChange(options[next].value);event.currentTarget.querySelectorAll("button")[next]?.focus();
  }} className="relative isolate flex shrink-0 rounded-full bg-slate-100 p-1 ring-1 ring-slate-200/70">
    <span aria-hidden className="pointer-events-none absolute inset-y-1 left-1 rounded-full bg-slate-900 shadow-sm motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out" style={{width:`calc((100% - 8px) / ${options.length})`,transform:`translateX(${index*100}%)`}}/>
    {options.map(o=><button type="button" key={String(o.value)} aria-pressed={o.value===value} onClick={()=>onChange(o.value)} className={`relative z-10 flex-1 basis-0 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-medium focus-visible:outline-2 focus-visible:outline-sky-500 motion-safe:transition-colors ${o.value===value?"text-white":"text-slate-600 hover:text-slate-900"}`}>{o.label}</button>)}
  </div>
}
