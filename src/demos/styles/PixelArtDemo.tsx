import { useState } from "react";
import { useI18n } from "../../i18n";

/** Pixel Art —— 单元素 box-shadow 矩阵画精灵，steps() 阶梯弹跳 */
const SPRITES: Record<string, { rows: string[]; color: string }> = {
  heart: {
    color: "#ef4444",
    rows: [
      ".XX.XX.",
      "XXXXXXX",
      "XXXXXXX",
      ".XXXXX.",
      "..XXX..",
      "...X...",
    ],
  },
  invader: {
    color: "#4ade80",
    rows: [
      "..X.....X..",
      "...X...X...",
      "..XXXXXXX..",
      ".XX.XXX.XX.",
      "XXXXXXXXXXX",
      "X.XXXXXXX.X",
      "X.X.....X.X",
      "...XX.XX...",
    ],
  },
};

function shadowOf(rows: string[], cell: number, color: string) {
  const out: string[] = [];
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === "X") out.push(`${x * cell}px ${y * cell}px 0 0 ${color}`);
    });
  });
  return out.join(", ");
}

export default function PixelArtDemo() {
  const { t } = useI18n();
  const [sprite, setSprite] = useState<"heart" | "invader">("invader");
  const [cell, setCell] = useState(5);
  const s = SPRITES[sprite];
  const w = s.rows[0].length * cell;
  const h = s.rows.length * cell;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#1a1c2c] p-4 pb-10 pt-11">
      <div className="fx-pixel-hop grid place-items-start" style={{ width: w, height: h }}>
        <div
          style={{
            width: cell,
            height: cell,
            boxShadow: shadowOf(s.rows, cell, s.color),
            imageRendering: "pixelated",
          }}
        />
      </div>
      <div className="flex items-center gap-2">
        {(["heart", "invader"] as const).map((k) => (
          <button
            key={k}
            onClick={() => setSprite(k)}
            className={`border-2 px-2.5 py-1 font-mono text-[9px] font-bold uppercase transition ${
              sprite === k ? "border-white bg-white text-[#1a1c2c]" : "border-white/30 text-white/60 hover:border-white/60"
            }`}
            style={{ boxShadow: sprite === k ? "3px 3px 0 0 rgb(255 255 255 / 0.35)" : "none" }}
          >
            {k === "heart" ? t("爱心", "Heart") : t("入侵者", "Invader")}
          </button>
        ))}
        <button
          onClick={() => setCell((c) => (c === 5 ? 7 : 5))}
          className="border-2 border-white/30 px-2.5 py-1 font-mono text-[9px] font-bold text-white/60 transition hover:border-white/60"
        >
          {cell}×
        </button>
      </div>
      <p className="font-mono text-[8.5px] text-white/40">
        {t("box-shadow 逐格绘制 · steps(2) 弹跳", "box-shadow per cell · steps(2) hop")}
      </p>
    </div>
  );
}
