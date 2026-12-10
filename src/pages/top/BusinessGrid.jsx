import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { C, F } from "../../styles/design-tokens";
import { divisions } from "../../data/divisions";
import { Reveal } from "../../components/ui/Reveal";
import { useLang } from "../../i18n/LanguageContext";
import { DIVISION_MARKS, DIVISION_BULLS } from "../../components/ui/divisionMarks";

/* ═══════════════════════════════════════════════════════
   BUSINESS — 5事業のカード（2026-12-08 打合せで建設をやめて組み替え）
   ・主役の2枚（インテリア設計・ブランディング）：写真の大きい枠。触れると
     オレンジ（いまは朱色）が上がり、左上のマークが大きくなって的から輪が広がる
     - PC：マウスを乗せている間／スマホ：タップした瞬間に見せてからページへ進む
   ・小枠の3枚（不動産・SNS/WEB広告・飲食）：リンクしない。白地の背面に
     薄いグレーの大きな英字を置き、「Coming soon」とは書かない（打合せの決定）
   ・絵はオブライジくんが事業の道具を持つイラスト（2026-12-10）。飲食はキッチンカーでスムージーを売る絵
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

// PC幅（12列）での置き場所。スマホでは global.css が1列に並べ直す
const SLOTS = [
  { id: "interior-design", col: "1 / 7",   row: "1 / 3", size: "big" },
  { id: "branding",        col: "7 / 13",  row: "1 / 3", size: "big" },
  { id: "real-estate",     col: "1 / 5",   row: "3 / 4", quiet: true, illust: true },
  { id: "marketing",       col: "5 / 9",   row: "3 / 4", quiet: true, illust: true },
  { id: "food-beverage",   col: "9 / 13",  row: "3 / 4", quiet: true, illust: true },
];

const NAME_SIZE = {
  big:   "clamp(22px, 2.3vw, 34px)",
};

/* 小枠：リンクしない。白地の背面に薄いグレーの大きな英字 */
function QuietCard({ slot, photo }) {
  const { t } = useLang();
  const d = divisions.find((x) => x.id === slot.id);
  const tr = t.divisions[slot.id];
  const pad = "clamp(16px, 1.4vw, 24px)";
  return (
    <div className="biz-card is-static" style={{
      position: "relative", height: "100%", overflow: "hidden",
      background: "#FBFAF7", border: "1px solid rgba(26,23,20,0.08)",
    }}>
      <span aria-hidden="true" style={{
        position: "absolute", left: "-0.04em", bottom: "0.04em",
        fontFamily: F.heading, fontWeight: 800, textTransform: "uppercase",
        fontSize: "clamp(44px, 5vw, 84px)", lineHeight: 0.78, letterSpacing: "-0.02em",
        color: "rgba(26,23,20,0.07)", whiteSpace: "nowrap", pointerEvents: "none",
      }}>{d.nameEn}</span>
      {slot.product && photo && (
        <img src={photo} alt="" loading="lazy" style={{
          position: "absolute", right: "4%", top: "8%", width: "34%", height: "84%", objectFit: "contain",
        }} />
      )}
      {/* オブライジくん：白地の絵なので乗算で地になじませる（切り抜き不要） */}
      {slot.illust && photo && (
        <img className="biz-quiet-illust" src={photo} alt="" loading="lazy" style={{
          position: "absolute", right: "3%", bottom: 0, width: "40%", height: "94%",
          objectFit: "contain", objectPosition: "right bottom", mixBlendMode: "multiply",
        }} />
      )}
      <div style={{ position: "absolute", top: pad, left: pad, right: pad, maxWidth: (slot.product || slot.illust) ? "58%" : "100%" }}>
        <DivisionMark id={slot.id} size={26} color={C.textMuted} />
        <h3 style={{
          fontFamily: F.heading, fontSize: "clamp(17px, 1.4vw, 20px)", fontWeight: 700,
          color: C.text, lineHeight: 1.3, letterSpacing: "0.02em", marginTop: 12,
        }}>{tr.nameJa}</h3>
        <p style={{
          fontFamily: F.body, fontSize: 13, fontWeight: 500, lineHeight: 1.6, marginTop: 4,
          color: "#5F5A52", textWrap: "balance",
        }}>{tr.tagline}</p>
        {/* 札は文字の下に置く（右下だと絵の足元に重なるため・2026-12-10） */}
        {/* 添え書き（リンクではないので、ボタンに見える枠や地は付けない） */}
        <span className="biz-quiet-note" style={{
          display: "block", marginTop: 8,
          fontFamily: F.body, fontSize: 12, fontWeight: 500, color: "#5F5A52",
        }}>— {t.business.quietNote}</span>
      </div>
    </div>
  );
}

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
            objectPosition: "82% 70%",   // 絵のキャラは右寄り。正方形に近い枠でも切れないように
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
      gridTemplateRows: "repeat(2, clamp(200px, 20vw, 280px)) clamp(160px, 13vw, 200px)",
      gap: 5,
    }}>
      {SLOTS.map((slot, i) => (
        <Reveal key={slot.id} delay={0.04 * i} style={{ gridColumn: slot.col, gridRow: slot.row }}>
          {slot.quiet
            ? <QuietCard slot={slot} photo={photos[slot.id]} />
            : <BusinessCard slot={slot} photo={photos[slot.id]} />}
        </Reveal>
      ))}
    </div>
  );
}
