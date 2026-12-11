import { useState } from "react";
import { Inbox } from "lucide-react";
import { useI18n } from "../../i18n";

/** Empty State —— 空状态引导 ↔ 有数据列表 一键切换 */
export default function EmptyStateDemo() {
  const { t } = useI18n();
  const [items, setItems] = useState<string[]>([]);
  const seed = () =>
    setItems([
      t("订单 #2041 · 已完成", "Order #2041 · done"),
      t("订单 #2042 · 配送中", "Order #2042 · shipping"),
      t("订单 #2043 · 已取消", "Order #2043 · cancelled"),
    ]);

  return (
    <div className="absolute inset-0 bg-white p-3">
      <div className="h-full rounded-xl border border-slate-200">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-1.5 text-center">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <Inbox size={20} />
            </div>
            <div className="text-xs font-bold text-slate-700">{t("还没有订单", "No orders yet")}</div>
            <div className="text-[10px] text-slate-400">{t("创建第一个订单，开始跟踪物流。", "Create your first order to start tracking.")}</div>
            <button
              onClick={seed}
              className="mt-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-[10px] font-semibold text-white"
            >
              {t("＋ 新建订单", "＋ New order")}
            </button>
          </div>
        ) : (
          <div className="flex h-full flex-col">
            <div className="flex-1 divide-y divide-slate-100 px-3 pt-10">
              {items.map((it) => (
                <div key={it} className="py-2 text-xs font-medium text-slate-600">
                  {it}
                </div>
              ))}
            </div>
            <button
              onClick={() => setItems([])}
              className="border-t border-slate-100 py-2 text-center text-[10px] font-medium text-slate-400 hover:text-slate-600"
            >
              {t("清空，看看空状态 →", "Clear to see the empty state →")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
