import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { C, F } from "../../styles/design-tokens";
import { divisions } from "../../data/divisions";
import { INTERIOR_WORKS } from "../../data/interiorWorks";
import { Reveal } from "../../components/ui/Reveal";
import { useLang } from "../../i18n/LanguageContext";

/* ═══════ 3段組の本文（?layout=3col, 2026-12-07 試作） ═══════
   参考ページのUI：PCは「左＝固定のブランド欄／真ん中＝スマホ幅の本文1列／右＝固定の目次と丸バッジ」。
   一色（オレンジ）＋白＋線画、写真はやわらかい形に切り抜き、縦書きの帯と添え書き、1欄ごとに締めのカード。
   原理だけ借り、絵・言葉・形はobligeのもの。1024px以下は真ん中の1列だけになる。 */

const ORANGE = C.accent;
const PAPER = "#FFFDF9";
const MINCHO = "'Hiragino Mincho ProN', 'Yu Mincho', 'YuMincho', 'Noto Serif JP', serif";
const ITALIC = { fontFamily: F.heading, fontStyle: "italic", fontWeight: 800 };

const DIV_PHOTOS = {
  construction: "/251206-029.jpg",
  "real-estate": "/251206-051.jpg",
  "interior-design": "/251206-003.jpg",
  "food-beverage": "/taiho-seika-package.png",
  marketing: "/yamaneya_1229.JPG",
  branding: "/251206-098.jpg",
};

/* 夜の街の一本線（オリジナルの線画）：地面の線に、ビル・街灯・グラス・月をのせる */
function NightLine({ color = "#fff", width = "100%", flip = false }) {
  return (
    <svg viewBox="0 0 480 120" width={width} style={{ display: "block", transform: flip ? "scaleX(-1)" : "none" }}
      fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M0 110 H480" />
      {/* ビル */}
      <path d="M30 110 V60 H62 V110 M40 70 h4 M50 70 h4 M40 82 h4 M50 82 h4 M40 94 h4 M50 94 h4" />
      <path d="M70 110 V40 H96 V110 M78 52 h3 M86 52 h3 M78 64 h3 M86 64 h3 M78 76 h3 M86 76 h3" />
      {/* 街灯 */}
      <path d="M150 110 V54 q0 -10 12 -10 h8" />
      <path d="M168 44 l6 0 l-3 7 z" />
      {/* 歩く人 */}
      <circle cx="222" cy="72" r="5" />
      <path d="M222 77 v16 M222 93 l-6 14 M222 93 l7 14 M222 82 l-8 7 M222 82 l9 5" />
      {/* グラス */}
      <path d="M290 84 h22 l-11 13 z M301 97 v10 M294 108 h14" />
      <path d="M306 86 l9 -12" />
      {/* 看板（的） */}
      <path d="M352 110 V78" />
      <circle cx="352" cy="66" r="13" />
      <circle cx="352" cy="66" r="5" />
      {/* 月 */}
      <path d="M432 22 a14 14 0 1 0 12 22 a11 11 0 1 1 -12 -22 z" />
    </svg>
  );
}

function Mark({ variant = "target", size = 48, color = ORANGE }) {
  const ring = variant === "shift" ? [62, 40] : [50, 50];
  const dotR = variant === "fill" ? 22 : 9;
  const id = `m3-${variant}-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <mask id={id}>
          <rect width="100" height="100" fill="#fff" />
          <circle cx={ring[0]} cy={ring[1]} r="31" fill="none" stroke="#000" strokeWidth="11" />
        </mask>
      </defs>
      <circle cx="50" cy="50" r="48" fill={color} mask={`url(#${id})`} />
      <circle cx={ring[0]} cy={ring[1]} r={dotR} fill={C.text} />
    </svg>
  );
}

/* 縦書きの帯（写真に重ねる見出し） */
function VBadge({ children, style }) {
  return (
    <span style={{
      writingMode: "vertical-rl", display: "inline-block", background: ORANGE, color: C.text,
      fontFamily: F.body, fontWeight: 900, fontSize: "clamp(13px, 3.4vw, 17px)", letterSpacing: "0.12em", lineHeight: 1.2, whiteSpace: "nowrap",
      padding: "16px 9px", borderRadius: 999, boxShadow: `3px 3px 0 ${C.text}`, ...style,
    }}>{children}</span>
  );
}

/* 添え書き（矢印つき） */
function Note({ children, style }) {
  return (
    <span style={{ position: "absolute", ...ITALIC, color: ORANGE, fontSize: 20, display: "flex",
      alignItems: "center", gap: 6, ...style }}>
      {children}
      <svg width="44" height="26" viewBox="0 0 44 26" fill="none" stroke={ORANGE} strokeWidth="2.2"
        strokeLinecap="round" aria-hidden="true">
        <path d="M2 4 q20 -2 34 16" /><path d="M36 20 l-9 -1 M36 20 l1 -9" />
      </svg>
    </span>
  );
}

/* 締めのカード */
function EndCard({ title, meta, to, label = "MORE" }) {
  return (
    <div style={{ position: "relative", margin: "36px 22px 0", border: `2px solid ${ORANGE}`, borderRadius: 26,
      padding: "20px 20px 20px 22px", display: "flex", alignItems: "center", gap: 14, background: PAPER }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontFamily: F.body, fontWeight: 700, fontSize: 16, lineHeight: 1.6, color: C.text }}>{title}</p>
        {meta && <p style={{ fontFamily: F.body, fontSize: 13, color: "#4A453E", marginTop: 4 }}>{meta}</p>}
      </div>
      <Link to={to} style={{ display: "inline-flex", alignItems: "center", gap: 6, minHeight: 48, padding: "0 20px",
        borderRadius: 16, background: ORANGE, color: C.text, ...ITALIC, fontSize: 16, textDecoration: "none",
        whiteSpace: "nowrap" }}>{label} <span aria-hidden="true">›</span></Link>
    </div>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ textAlign: "center", padding: "0 22px" }}>
      <h2 style={{ ...ITALIC, color: ORANGE, fontSize: 38, lineHeight: 1.1, letterSpacing: "0.01em" }}>{children}</h2>
      {sub && <p style={{ fontFamily: F.body, fontWeight: 700, fontSize: 14, marginTop: 8, color: C.text }}>{sub}</p>}
    </div>
  );
}

/* 曲線の区切り */
function Wave({ color = ORANGE }) {
  return (
    <svg viewBox="0 0 480 40" width="100%" style={{ display: "block", margin: "56px 0" }} aria-hidden="true">
      <path d="M0 30 C120 0 200 40 300 18 S440 6 480 22" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="40" cy="12" r="7" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="58" cy="22" r="4" fill="none" stroke={color} strokeWidth="2" />
    </svg>
  );
}

const NAV = [
  { id: "c-philosophy", label: "Philosophy" },
  { id: "c-works", label: "Works" },
  { id: "business", label: "Business" },
  { id: "contact", label: "Contact" },
];

export default function ThreeColTop({ catchText }) {
  const { t, lang } = useLang();
  const [current, setCurrent] = useState(NAV[0].id);

  // 右の目次：いま見ている欄に下線
  useEffect(() => {
    const els = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setCurrent(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  const phil = ["target", "surprise", "loop"].map((id, i) => ({
    id, variant: ["target", "shift", "fill"][i], ...t.philosophy[id],
  }));

  return (
    <div className="tc-grid" style={{ background: ORANGE }}>
      {/* ── 左：固定のブランド欄 ── */}
      <aside className="tc-side" style={{ position: "sticky", top: 0, height: "100vh", display: "flex",
        flexDirection: "column", alignItems: "center", padding: "88px 32px 0" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <div style={{ background: PAPER, borderRadius: 24, padding: "26px 30px", boxShadow: `5px 5px 0 ${C.text}`,
          textAlign: "center", maxWidth: 300 }}>
          <img src="/logo.svg" alt="oblige!" style={{ width: 170, display: "block", margin: "0 auto" }} />
          <p style={{ fontFamily: F.body, fontWeight: 900, fontSize: 19, marginTop: 16, color: C.text }}>{catchText}</p>
          <p style={{ fontFamily: F.label, fontSize: 11, letterSpacing: 3, marginTop: 6, color: C.text }}>WE DESIGN THE NIGHT.</p>
        </div>
        </div>
        <div style={{ marginTop: "auto", width: "100%" }}><NightLine color={C.text} /></div>
      </aside>

      {/* ── 真ん中：本文1列 ── */}
      <main className="tc-center" style={{ background: PAPER, paddingBottom: 72 }}>
        {/* 導入 */}
        <section id="c-philosophy" style={{ padding: "96px 0 0" }}>
          <Reveal>
            <div style={{ padding: "0 36px", textAlign: "center" }}>
              <NightLine color={ORANGE} />
              <p style={{ fontFamily: F.body, fontSize: 15, lineHeight: 2.1, marginTop: 18, color: C.text, whiteSpace: "pre-line" }}>
                {t.philosophy.taglineSub}
              </p>
            </div>
          </Reveal>

          <Wave />
          <SectionTitle sub={t.philosophy.sectionJa}>Philosophy</SectionTitle>
          {phil.map((p, i) => (
            <Reveal key={p.id}>
              <article style={{ margin: "40px 22px 0", padding: "28px 24px 26px", borderRadius: 28,
                background: i % 2 ? "#FFF1E6" : "#fff", border: `2px solid ${ORANGE}`, position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Mark variant={p.variant} size={54} />
                  <div>
                    <p style={{ fontFamily: F.heading, fontWeight: 700, fontSize: 12, letterSpacing: "0.14em", color: C.text }}>0{i + 1} / {p.sub?.toUpperCase()}</p>
                    <h3 style={{ fontFamily: MINCHO, fontWeight: 900, fontSize: 28, lineHeight: 1.2, color: C.text }}>{p.label}</h3>
                  </div>
                </div>
                <p style={{ fontFamily: F.body, fontWeight: 700, fontSize: 17, lineHeight: 1.7, marginTop: 16, color: C.text }}>
                  {p.benefit || p.desc?.replace(/\n/g, "")}
                </p>
                <p style={{ fontFamily: F.body, fontSize: 15, lineHeight: 2, marginTop: 10, color: "#4A453E" }}>{p.detail}</p>
              </article>
            </Reveal>
          ))}
        </section>

        {/* 実績 */}
        <section id="c-works">
          <Wave />
          <SectionTitle sub={t.works.sectionJa}>Works</SectionTitle>
          {INTERIOR_WORKS.map((w, i) => (
            <Reveal key={w.id}>
              <article style={{ marginTop: 44 }}>
                <h3 style={{ ...ITALIC, color: ORANGE, fontSize: 30, textAlign: "center", padding: "0 22px" }}>{w.nameEn}</h3>
                <div style={{ position: "relative", marginTop: 22 }}>
                  <img src={w.image} alt={`${w.nameEn}（${w.locationJa}）`} loading="lazy"
                    style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block",
                      borderRadius: i % 2 ? "48% 0 0 30% / 22% 0 0 18%" : "0 48% 30% 0 / 0 22% 18% 0" }} />
                  {lang === "ja" && (
                    <VBadge style={{ position: "absolute", top: -14, [i % 2 ? "right" : "left"]: 18 }}>
                      {w.tagline.split("、")[0].replace(/。$/, "")}
                    </VBadge>
                  )}
                </div>
                <div style={{ position: "relative", height: 230, marginTop: -40 }}>
                  <img src={w.subImages[0]} alt="" loading="lazy" style={{ position: "absolute",
                    [i % 2 ? "right" : "left"]: 14, top: 0, width: "min(210px, 40vw)", height: "min(210px, 40vw)", borderRadius: "50%",
                    objectFit: "cover", border: `6px solid ${PAPER}` }} />
                  <Note style={{ [i % 2 ? "left" : "right"]: 30, top: 36 }}>{i % 2 ? "BAR!" : "LIGHT!"}</Note>
                  <p style={{ position: "absolute", [i % 2 ? "left" : "right"]: 24, top: 86, width: 170,
                    fontFamily: F.body, fontSize: 14, lineHeight: 1.9, color: C.text }}>
                    {lang === "ja" ? `${w.locationJa.split(" ")[0]}・${w.year}年。設計から施工まで一貫して担当。` : `${w.location}, ${w.year}. Design + Build.`}
                  </p>
                </div>
                <EndCard title={`${w.nameJa}`} meta={`${w.category} ／ ${w.year} ／ ${lang === "ja" ? "設計・施工" : w.scope}`}
                  to="/interior-design" />
              </article>
            </Reveal>
          ))}
        </section>

        {/* 事業 */}
        <section id="business">
          <Wave />
          <SectionTitle sub={t.business.sectionJa}>Business</SectionTitle>
          <div style={{ display: "grid", gap: 14, margin: "36px 22px 0" }}>
            {divisions.map(d => (
              <Reveal key={d.id}>
                <Link to={d.path} style={{ display: "flex", alignItems: "center", gap: 16, padding: 12,
                  borderRadius: 22, border: `2px solid ${C.text}`, background: "#fff", color: C.text, textDecoration: "none" }}>
                  <img src={DIV_PHOTOS[d.id]} alt="" loading="lazy" style={{ width: 76, height: 76, borderRadius: "50%",
                    objectFit: "cover", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: F.body, fontWeight: 900, fontSize: 17 }}>{t.divisions[d.id]?.nameJa || d.nameJa}</p>
                    <p style={{ fontFamily: F.body, fontSize: 13, color: "#4A453E", marginTop: 2 }}>{t.divisions[d.id]?.tagline || d.tagline}</p>
                  </div>
                  <span aria-hidden="true" style={{ fontSize: 22, color: ORANGE, paddingRight: 6 }}>›</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 相談 */}
        <section id="contact">
          <Wave />
          <Reveal>
            <div style={{ margin: "0 22px", padding: "36px 24px", borderRadius: 32, background: ORANGE, textAlign: "center",
              boxShadow: `6px 6px 0 ${C.text}` }}>
              <p style={{ ...ITALIC, fontSize: 34, color: C.text }}>Contact</p>
              <p style={{ fontFamily: F.body, fontWeight: 900, fontSize: 20, marginTop: 10, color: C.text }}>
                {lang === "ja" ? "物件探しの段階から、どうぞ。" : t.contactPage?.sendNote}
              </p>
              <p style={{ fontFamily: F.body, fontSize: 14, marginTop: 8, color: C.text }}>{t.contactPage?.sendNote}</p>
              <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 22,
                minHeight: 54, padding: "0 30px", borderRadius: 999, background: C.text, color: "#fff",
                fontFamily: F.body, fontWeight: 700, fontSize: 16, textDecoration: "none" }}>{t.nav.cta} <span aria-hidden="true">→</span></Link>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ── 右：固定の目次と丸バッジ ── */}
      <aside className="tc-side" style={{ position: "sticky", top: 0, height: "100vh", display: "flex",
        flexDirection: "column", alignItems: "center", padding: "88px 32px 0" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <nav aria-label="page sections" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          {NAV.map(n => (
            <a key={n.id} href={`#${n.id}`} onClick={e => go(e, n.id)} style={{ ...ITALIC, fontSize: 20,
              color: C.text, textDecoration: "none", borderBottom: `2px solid ${current === n.id ? C.text : "transparent"}`,
              paddingBottom: 2, opacity: current === n.id ? 1 : 0.7 }}>{n.label}</a>
          ))}
        </nav>
        <Link to="/contact" style={{ marginTop: 36, width: 150, height: 150, borderRadius: "50%", background: PAPER,
          boxShadow: `4px 4px 0 ${C.text}`, display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: 6, color: C.text, textDecoration: "none", textAlign: "center" }}>
          <Mark size={40} />
          <span style={{ fontFamily: F.body, fontWeight: 900, fontSize: 15, lineHeight: 1.4 }}>
            {lang === "ja" ? <>相談・見積り<br />無料</> : "Free\nconsultation"}
          </span>
        </Link>
        </div>
        <div style={{ marginTop: "auto", width: "100%" }}><NightLine color={C.text} flip /></div>
      </aside>
    </div>
  );
}
