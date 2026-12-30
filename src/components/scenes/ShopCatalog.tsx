import { useState } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { useI18n } from "../../i18n";
import { StyledSelect } from "../../demos/components/StyledSelect";
import { button, field } from "./sceneControls";

const GOODS = [
  {id:"lamp", name:["拱形桌灯","Arc desk lamp"], category:"lighting", price:48, color:"#b9c9bc", ink:"#456452"},
  {id:"vase", name:["陶瓷花瓶","Stoneware vase"], category:"decor", price:32, color:"#e1c7ae", ink:"#b17c58"},
  {id:"chair", name:["弯木餐椅","Oak dining chair"], category:"furniture", price:128, color:"#e1d7c2", ink:"#896b49"},
  {id:"bowl", name:["浅口陶碗","Glazed bowl"], category:"decor", price:24, color:"#cfd9df", ink:"#657c88"},
  {id:"stool", name:["圆木边几","Round side table"], category:"furniture", price:89, color:"#e0d6cd", ink:"#92735f"},
  {id:"pendant", name:["半月吊灯","Half-moon pendant"], category:"lighting", price:76, color:"#d8c8b3", ink:"#8b735d"},
] as const;

function ProductArt({item}: {item: typeof GOODS[number]}) {
  const {id,color,ink} = item;
  return <svg viewBox="0 0 200 128" aria-hidden="true" className="block aspect-[25/16] w-full" style={{background: color}}>
    <ellipse cx="100" cy="109" rx="58" ry="6" fill="#000" opacity=".075"/>
    <g fill={ink} stroke="#24372d" strokeOpacity=".15" strokeWidth="1.2">
    {id==="lamp" && <><path d="M99 104V42Q99 22 119 22H125" fill="none" stroke={ink} strokeOpacity="1" strokeWidth="6" strokeLinecap="round"/><rect x="68" y="103" width="65" height="6" rx="3"/><path d="M111 24Q145 16 156 46H99Q101 31 111 24Z"/></>}
    {id==="vase" && <><path d="M83 25H117V44Q143 61 130 94Q124 110 100 110T70 94Q57 61 83 44Z"/><ellipse cx="100" cy="25" rx="17" ry="4" fill="#604332"/><path d="M83 52Q98 64 117 52M78 85Q98 99 122 85" stroke="#fff" strokeOpacity=".25" fill="none" strokeWidth="3"/></>}
    {id==="chair" && <><path d="M66 53L61 108H67L78 58M132 54L141 108H146L140 52M86 76L82 109H88L95 76M121 75L128 109H134L128 71" fill={ink}/><path d="M64 30Q100 12 136 30L139 54Q100 62 61 54Z"/><path d="M63 58Q100 45 140 58L132 77H70Z" fill="#b3946d"/></>}
    {id==="bowl" && <><path d="M43 60Q100 48 157 60Q150 104 100 108Q50 104 43 60Z"/><ellipse cx="100" cy="60" rx="57" ry="13" fill="#9eb4bd"/><ellipse cx="100" cy="60" rx="45" ry="8" fill="#627681" opacity=".45"/></>}
    {id==="stool" && <><path d="M67 51L57 108H64L80 53M133 51L143 108H136L120 53M98 55L97 110H104L108 54"/><ellipse cx="100" cy="47" rx="57" ry="13"/><ellipse cx="100" cy="42" rx="57" ry="12" fill="#b59a85"/></>}
    {id==="pendant" && <><path d="M100 0V37" stroke={ink} strokeOpacity="1" strokeWidth="2.5"/><rect x="93" y="31" width="14" height="12" rx="2"/><path d="M47 83Q53 41 100 41T153 83Z"/><ellipse cx="100" cy="83" rx="53" ry="8" fill="#f8eedb"/></>}
    </g>
  </svg>;
}

export function ShopCatalog() {
  const {t} = useI18n();
  const [category,setCategory] = useState("all");
  const [query,setQuery] = useState("");
  const [price,setPrice] = useState(150);
  const [sort,setSort] = useState("featured");
  const [filtersOpen,setFiltersOpen] = useState(false);
  const cats = [{value:"all",label:t("全部","All")},{value:"lighting",label:t("灯具","Lighting")},{value:"decor",label:t("装饰","Decor")},{value:"furniture",label:t("家具","Furniture")}];
  const matching = GOODS.filter(g => g.price<=price && g.name.join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const result = matching.filter(g => category==="all" || category===g.category);
  if(sort!=="featured") result.sort((a,b)=>sort==="low"?a.price-b.price:b.price-a.price);
  const reset=()=>{setCategory("all");setPrice(150);setQuery("");setSort("featured");};
  const active=category!=="all"||price!==150||!!query||sort!=="featured";
  return <div className="min-w-0 rounded-b-2xl bg-[#faf9f6] p-3 text-slate-900 @lg:p-5">
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-4">
      <span className="font-serif text-2xl font-semibold tracking-tight text-stone-800">Forma<span className="text-emerald-700">.</span></span>
      <span className="text-xs font-medium text-stone-500">{t("居家精选","Objects for everyday living")}</span>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
      <div className="relative min-w-0 flex-1 basis-full @sm:basis-0">
        <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input value={query} onChange={e=>setQuery(e.target.value)} aria-label={t("搜索商品","Search products")} placeholder={t("搜索商品","Search products")} className={field+" pl-9"}/>
      </div>
      <div className="w-full @sm:w-[136px] @md:w-[164px]"><StyledSelect label={t("商品排序","Sort products")} value={sort} onChange={setSort} options={[{value:"featured",label:t("推荐排序","Featured")},{value:"low",label:t("价格从低到高","Price: low to high")},{value:"high",label:t("价格从高到低","Price: high to low")}]}/></div>
    </div>
    <button type="button" onClick={()=>setFiltersOpen(v=>!v)} aria-expanded={filtersOpen} className={button+" mt-3 w-full justify-between @lg:hidden"}><span className="flex items-center gap-2"><SlidersHorizontal size={14}/>{t("筛选","Filters")}</span><ChevronDown size={14} className={filtersOpen?"rotate-180":""}/></button>
    <div className="mt-4 grid min-w-0 gap-y-0 @lg:gap-5 @lg:grid-cols-[150px_minmax(0,1fr)]">
      <aside className={`grid min-w-0 border-stone-200 motion-safe:transition-[grid-template-rows] motion-safe:duration-200 ${filtersOpen?"grid-rows-[1fr]":"grid-rows-[0fr]"} @lg:grid-rows-[1fr] @lg:border-r @lg:pr-4`}>
      <div className={`min-h-0 overflow-hidden ${filtersOpen?"visible":"invisible"} @lg:visible`}>
        <h3 className="text-xs font-semibold text-stone-800">{t("分类","Category")}</h3>
        <div className="mt-2 grid grid-cols-2 gap-1 @lg:grid-cols-1" role="group" aria-label={t("商品分类","Product category")}>
          {cats.map(c=><button key={c.value} type="button" aria-pressed={category===c.value} onClick={()=>setCategory(c.value)} className={`flex min-h-10 items-center justify-between gap-2 rounded-md px-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-emerald-700 ${category===c.value?"bg-emerald-100 font-semibold text-emerald-900":"text-stone-700 hover:bg-stone-100"}`}>{c.label}<span className="tabular-nums text-stone-500">{matching.filter(g=>c.value==="all"||g.category===c.value).length}</span></button>)}
        </div>
        <div className="mt-4 border-t border-stone-200 pt-4">
          <label className="flex items-center justify-between gap-1 text-xs font-semibold text-stone-800" htmlFor="catalog-price">{t("最高价格","Max price")} <span className="font-mono text-stone-600">{"$"}{price}</span></label>
          <input id="catalog-price" type="range" min={10} max={150} step={5} value={price} onChange={e=>setPrice(+e.target.value)} className="mt-2 h-8 w-full accent-emerald-700"/>
        </div>
      </div>
      </aside>
      <div className="min-w-0">
        <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-2">
          <span aria-live="polite" className="text-xs font-medium tabular-nums text-stone-600">{result.length} {t("件商品","products")}</span>
          {active&&<button type="button" onClick={reset} className="flex min-h-9 items-center gap-1 rounded-md px-2 text-xs text-emerald-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700"><X size={12}/>{t("清空条件","Clear filters")}</button>}
        </div>
        {result.length ? <div className="grid min-w-0 grid-cols-2 gap-3 @2xl:grid-cols-3">{result.map(item=><article key={item.id} className="min-w-0 overflow-hidden rounded-xl bg-white shadow-[0_1px_4px_#302b2014]">
          <ProductArt item={item}/><div className="p-2.5 @md:p-3"><p className="break-words text-xs font-medium leading-snug text-stone-800 @md:text-sm">{t(item.name[0], item.name[1])}</p><p className="mt-1 font-semibold tabular-nums text-stone-900">{"$"}{item.price}</p></div>
        </article>)}</div>:<div className="grid min-h-52 place-items-center rounded-xl border border-dashed border-stone-300 p-5 text-center"><div><Search size={24} className="mx-auto text-stone-400"/><p className="mt-3 text-sm font-medium">{t("没有匹配的商品","No matching products")}</p><button type="button" onClick={reset} className={button+" mt-3"}>{t("清空筛选","Reset filters")}</button></div></div>}
      </div>
    </div>
  </div>;
}
