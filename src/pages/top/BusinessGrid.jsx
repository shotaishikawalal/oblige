import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { C, F } from "../../styles/design-tokens";
import { divisions } from "../../data/divisions";
import { Reveal } from "../../components/ui/Reveal";
import { useLang } from "../../i18n/LanguageContext";
import { DIVISION_MARKS, DIVISION_BULLS } from "../../components/ui/divisionMarks";

/* ═══════════════════════════════════════════════════════
   BUSINESS — 6事業のカード（2026-12-08 つくり直し）
   ・6枚とも同じ型：左上に事業マーク／左下に 英語ラベル→事業名→一言／右下に矢印
   ・並びは仕事の流れの順：物件 → 設計 → 施工 → ブランド → 集客 → 飲食
   ・触れたとき（global.css の .biz-*）：オレンジが下から上がり、左上のマークがその場で
     大きくなって、的から輪が1つ広がる。マークは1つだけ（札と大きい絵を二重に出さない）
     - PC：マウスを乗せている間
     - スマホ：タップした瞬間に同じ動きを見せてから、ページへ進む（色が残らない）
   ═══════════════════════════════════════════════════════ */

/* 事業マーク：道具の形に、ロゴの的を1つ（material/division-marks/make_marks.py が書き出す） */
export function DivisionMark({ id, size = 24, color = "currentColor", style }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill={color}
      aria-hidden="true" style={{ display: "block", ...style }}
      dangerouslySetInnerHTML={{ __html: DIVISION_MARKS[id] || "" }}
    />
  );
}

// PC幅（12列）での置き場所。スマホでは global.css が1列・同じ高さに並べ直す
const SLOTS = [
  { id: "real-estate",     col: "1 / 7",   row: "1 / 3", size: "big" },
  { id: "interior-design", col: "7 / 13",  row: "1 / 2", size: "mid" },
  { id: "construction",    col: "7 / 10",  row: "2 / 3", size: "small" },
  { id: "branding",        col: "10 / 13", row: "2 / 3", size: "small" },
  { id: "marketing",       col: "1 / 7",   row: "3 / 4", size: "mid" },
  { id: "food-beverage",   col: "7 / 13",  row: "3 / 4", size: "mid", product: true },
];

const NAME_SIZE = {
  big:   "clamp(22px, 2.3vw, 34px)",
  mid:   "clamp(20px, 1.8vw, 26px)",
  small: "clamp(20px, 1.5vw, 22px)",
};

function BusinessCard({ slot, photo }) {
  const { t } = useLang();
  const d = divisions.find((x) => x.id === slot.id);
  const tr = t.divisions[slot.id];
  const light = !!slot.product;                    // 商品写真のカードは明るい地に濃い文字
  const ink = light ? C.text : C.white;
  const pad = "clamp(16px, 1.6vw, 28px)";
  // 英語・中国語の表示では、事業名と英語ラベルが同じ言葉になるので片方だけ出す
  const showEn = tr.nameJa.toLowerCase() !== d.nameEn.toLowerCase();
  const [bx, by] = DIVISION_BULLS[slot.id];

  // スマホ：タップしたら「触れたとき」の動きを見せてから進む
  const navigate = useNavigate();
  const [on, setOn] = useState(false);
  const onClick = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!window.matchMedia("(hover: none)").matches) return;                       // PCはそのまま進む
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;      // 動きを減らす設定の人も
    e.preventDefault();
    if (on) return;
    setOn(true);
    setTimeout(() => { navigate(d.path); setOn(false); }, 460);
  };

  return (
    <Link
      to={d.path}
      className={on ? "biz-card is-on" : "biz-card"}
      onClick={onClick}
      style={{
        position: "relative", display: "block", height: "100%", overflow: "hidden",
        background: light ? "#F7F2EA" : C.dark, textDecoration: "none",
      }}
    >
      {light ? (
        <img className="biz-photo" src={photo} alt="" loading="lazy" style={{
          position: "absolute", right: "3%", top: "8%", width: "44%", height: "84%",
          objectFit: "contain",
        }} />
      ) : (
        <>
          <img className="biz-photo" src={photo} alt="" loading="lazy" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
          }} />
          <div className="biz-shade" style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.5) 38%, rgba(0,0,0,0.08) 75%)",
          }} />
        </>
      )}

      {/* マウスを乗せたときだけ下から上がるオレンジ */}
      <div className="biz-wash" />

      {/* 事業マーク：触れるとこの札がそのまま大きくなり、的から輪が広がる */}
      <span className="biz-chip" style={{
        position: "absolute", top: pad, left: pad, zIndex: 2,
        borderRadius: 10, background: C.accent,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <DivisionMark id={slot.id} size="62.5%" color={C.white} />
        <span className="biz-hit" style={{ left: `${(bx / 24) * 100}%`, top: `${(by / 24) * 100}%` }} />
      </span>

      <div style={{
        position: "absolute", left: pad, right: pad, bottom: pad, zIndex: 2,
        display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16,
      }}>
        <div style={{ minWidth: 0, maxWidth: light ? "56%" : "100%" }}>
          {showEn && (
            <span className="biz-ink" style={{
              display: "block", fontFamily: F.label, fontSize: 11, fontWeight: 600,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: light ? "#5F5A52" : "rgba(255,255,255,0.82)", marginBottom: 6,
            }}>{d.nameEn}</span>
          )}
          <h3 className="biz-ink" style={{
            fontFamily: F.heading, fontSize: NAME_SIZE[slot.size], fontWeight: 700,
            color: ink, lineHeight: 1.3, letterSpacing: "0.02em",
          }}>{tr.nameJa}</h3>
          <p className="biz-ink" style={{
            fontFamily: F.body, fontSize: slot.size === "big" ? "clamp(13px, 1.1vw, 16px)" : 13,
            fontWeight: 500, lineHeight: 1.6, marginTop: 6, textWrap: "balance",
            color: light ? "#4A463F" : "rgba(255,255,255,0.92)",
          }}>{tr.tagline}</p>
        </div>
        <div className="biz-ink" style={{
          width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
          border: "1px solid currentColor", color: ink,
          background: light ? "rgba(247,242,234,0.88)" : "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="4" y1="20" x2="20" y2="4" /><polyline points="10,4 20,4 20,14" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

export default function BusinessGrid({ photos }) {
  return (
    <div className="bento-grid" style={{
      display: "grid",
      gridTemplateColumns: "repeat(12, 1fr)",
      gridAutoRows: "clamp(200px, 20vw, 280px)",
      gap: 5,
    }}>
      {SLOTS.map((slot, i) => (
        <Reveal key={slot.id} delay={0.04 * i} style={{ gridColumn: slot.col, gridRow: slot.row }}>
          <BusinessCard slot={slot} photo={photos[slot.id]} />
        </Reveal>
      ))}
    </div>
  );
}
