export const frame = "flex h-full min-w-0 flex-col overflow-y-auto px-2 pb-3 pt-10 sm:px-4";
export const panel = "mx-auto flex w-full max-w-5xl min-w-0 shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm";
const controlBase = "relative isolate inline-flex h-11 shrink-0 items-center justify-center gap-1.5 text-[13px] leading-5 font-medium text-slate-700 before:pointer-events-none before:absolute before:inset-x-0 before:inset-y-1.5 before:-z-10 before:rounded-md before:border before:border-slate-200 before:bg-white before:content-[''] hover:before:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-600 disabled:pointer-events-none disabled:opacity-40 sm:h-8 sm:before:inset-y-0";
/** Desktop toolbars use 32px visible controls; mobile keeps 44px hit areas around the same surface. */
export const control = `${controlBase} min-w-16 whitespace-nowrap px-3 sm:min-w-20 sm:px-4`;
export const iconControl = `${controlBase} size-11 p-0 before:inset-x-1.5 sm:size-8 sm:before:inset-x-0`;
export const selected = "before:border-sky-300! before:bg-sky-100! font-semibold! text-sky-800!";
export const selectControl = "h-11 min-w-16 max-w-full rounded-md border border-slate-200 bg-white px-2 text-[13px] text-slate-700 focus-visible:outline-2 focus-visible:outline-sky-600 sm:h-8 sm:min-w-20";
