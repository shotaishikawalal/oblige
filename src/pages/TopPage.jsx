import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { C, F, fontSize, spacing, timing } from "../styles/design-tokens";
import { divisions } from "../data/divisions";
import { INTERIOR_WORKS } from "../data/interiorWorks";
import { Reveal } from "../components/ui/Reveal";
import { useLang } from "../i18n/LanguageContext";
import { usePageMeta } from "../hooks/usePageMeta";
import ThreeColTop from "./top/ThreeColTop";
import BusinessGrid from "./top/BusinessGrid";
import ContactCTA from "../components/ui/ContactCTA";

/* ═══════════════════════════════════════════════════════
   oblige! — Top Page (White-first + Photo-driven)
   Brand philosophy: 的を射る + ! = precision × surprise
   ═══════════════════════════════════════════════════════ */

/* Photos for divisions (251206=ラウンジ, yamaneya=バー) */
// 事業カードの絵（2026-12-10 実績写真→オブライジくんのイラストへ。飲食もキッチンカーの絵に）
// 元絵：material/card-illust/（Codexの画像生成で作成・指示文も同じフォルダ）
const divisionPhotos = {
  "real-estate":    "/biz-illust/real-estate.webp",
  "interior-design":"/biz-illust/interior-design.webp",
  "food-beverage":  "/biz-illust/food-beverage.webp",
  marketing:        "/biz-illust/marketing.webp",
  branding:         "/biz-illust/branding.webp",
};

/* ── INTRO (session-once, with safety fallback) ── */
function Intro({ onComplete }) {
  const ref = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    if (sessionStorage.getItem("oblige-intro")) {
      document.body.style.overflow = "";
      onComplete();
      return;
    }
    document.body.style.overflow = "hidden";

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("oblige-intro", "1");
      } catch {
        // Some privacy modes can block sessionStorage.
      }
      document.body.style.overflow = "";
      onComplete();
    };

    // Safety net — guarantee finish after 3.5s no matter what GSAP does
    const safety = setTimeout(finish, 3500);

    let tl;
    try {
      tl = gsap.timeline({ onComplete: finish });
      gsap.set(logoRef.current, { scale: 0.8, opacity: 0 });
      tl.to(logoRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" }, 0.3);
      tl.to({}, { duration: 0.6 });
      tl.to(ref.current, { yPercent: -100, duration: 0.7, ease: "power3.inOut" });
    } catch {
      // GSAP failed to load or run — finish immediately
      finish();
    }

    return () => {
      clearTimeout(safety);
      if (tl) tl.kill();
      // Always restore overflow on unmount, even if mid-animation
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div ref={ref} style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: C.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div ref={logoRef} style={{ opacity: 0, textAlign: "center" }}>
        <img src="/logo.svg" alt="oblige!" style={{ width: 168, height: "auto" }} />
      </div>
    </div>
  );
}

/* ── SECTION LABEL ── */
function SectionHead({ en, ja, align = "left", light = false, mb = 40 }) {
  const justifyMap = { left: "flex-start", center: "center", right: "flex-end" };
  return (
    <Reveal>
      <div style={{
        display: "flex", alignItems: "baseline", gap: 16,
        marginBottom: mb,
        justifyContent: justifyMap[align] || "flex-start",
      }}>
        <h2 style={{
          fontFamily: F.heading, fontSize: "clamp(28px, 3.5vw, 44px)",
          fontWeight: 700, color: light ? C.textLight : C.text, lineHeight: 1,
          letterSpacing: "0.04em", textTransform: "uppercase",
        }}>{en}</h2>
        <span style={{
          fontFamily: F.body, fontSize: "clamp(12px, 1vw, 14px)",
          color: light ? "rgba(255,255,255,0.5)" : C.textMuted, letterSpacing: "0.06em",
        }}>— {ja}</span>
      </div>
    </Reveal>
  );
}

/* ── RED LINE DIVIDER ── */
function RedLine({ width = "40px", style: s }) {
  return (
    <Reveal>
      <div style={{ width, height: 2, background: C.accent, ...s }} />
    </Reveal>
  );
}

/* ── HERO — editorial visual first view ── */
function HeroSection({ loaded }) {
  const { t } = useLang();
  const h = t.hero;
  const [hit, setHit] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const tm = setTimeout(() => setHit(true), 300);
    return () => clearTimeout(tm);
  }, [loaded]);

  // Split headline lines so a key phrase can be colored.
  const renderHeadlineLine = (line, accent) => {
    if (!accent || !line.includes(accent)) return line;
    const idx = line.indexOf(accent);
    return (
      <>
        {line.slice(0, idx)}
        <span style={{ color: C.accent }}>{accent}</span>
        {line.slice(idx + accent.length)}
      </>
    );
  };

  return (
    <section className="home-hero" style={{
      minHeight: "100svh",
      background: C.bg,
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      color: C.text,
    }}>
      <div className="hero-grain" aria-hidden="true" />

      <div className="home-hero-inner" style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        maxWidth: 1720,
        margin: "0 auto",
        padding: "clamp(92px, 8vw, 118px) clamp(24px, 3.5vw, 56px) 24px",
        flex: 1,
        display: "grid",
        gridTemplateColumns: "minmax(0, 0.88fr) minmax(520px, 0.95fr)",
        gap: "clamp(28px, 5vw, 82px)",
        alignItems: "center",
      }}>
        <div className="home-hero-copy" style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 820,
          opacity: hit ? 1 : 0,
          transform: `translateY(${hit ? 0 : 28}px)`,
          transition: `opacity 0.9s ease 0.1s, transform 0.9s ${timing.easeOut} 0.1s`,
        }}>
          <p className="home-hero-description" style={{
            fontFamily: F.label,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 5,
            color: C.accentText,
            textTransform: "uppercase",
            marginBottom: 22,
          }}>
            {h.title}
          </p>

          <h1 style={{
            fontFamily: F.mincho,
            fontSize: "clamp(43px, 5.8vw, 88px)",
            fontWeight: 700,
            color: C.text,
            lineHeight: 1.15,
            letterSpacing: "0.04em",
            fontFeatureSettings: '"palt" 0',
            marginBottom: 20,
          }}>
            <span style={{ display: "block" }}>
              {renderHeadlineLine(h.headlineLine1, h.headlineAccent)}
            </span>
            <span style={{ display: "block" }}>
              {renderHeadlineLine(h.headlineLine2, h.headlineAccent)}
            </span>
          </h1>

          <p style={{
            fontFamily: F.heading,
            fontSize: "clamp(15px, 1.3vw, 18px)",
            fontWeight: 600,
            letterSpacing: "0.12em",
            color: C.text,
            textTransform: "uppercase",
            marginBottom: 18,
          }}>
            {h.sub}
          </p>

          <p style={{
            fontFamily: F.body,
            fontSize: "clamp(15px, 1.15vw, 16px)",
            lineHeight: 2,
            color: C.textMuted,
            whiteSpace: "pre-line",
            marginBottom: 28,
            maxWidth: 640,
          }}>
            {h.description}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <a href="#business" onClick={(e) => {
              e.preventDefault();
              document.getElementById("business")?.scrollIntoView({ behavior: "smooth" });
            }} style={{
              display: "inline-flex", alignItems: "center", gap: 14,
              background: C.accent, color: C.white,
              fontFamily: F.label, fontSize: 12, fontWeight: 600,
              letterSpacing: 3, textTransform: "uppercase",
              padding: "16px 28px",
              transition: `all ${timing.fast} ${timing.easeOut}`,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              {h.ctaPrimary}
              <span style={{ fontSize: 16, lineHeight: 1 }}>→</span>
            </a>

            <Link to="/contact" style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              fontFamily: F.label, fontSize: 12, fontWeight: 600,
              letterSpacing: 3, textTransform: "uppercase",
              color: C.text,
              borderBottom: `1px solid ${C.border}`,
              paddingBottom: 4,
              transition: `all ${timing.fast}`,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = C.accent; e.currentTarget.style.borderColor = C.accent; }}
            onMouseLeave={e => { e.currentTarget.style.color = C.text; e.currentTarget.style.borderColor = C.border; }}
            >
              {h.ctaSecondary}
              <span style={{ fontSize: 16, lineHeight: 1 }}>→</span>
            </Link>
          </div>
        </div>

        <HeroEditorialVisual hit={hit} />
      </div>

      <div className="home-hero-business" style={{
        position: "relative",
        zIndex: 2,
        borderTop: `1px solid ${C.border}`,
        background: "rgba(255,255,255,0.66)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}>
        <div style={{
          maxWidth: 1720,
          margin: "0 auto",
          padding: "0 clamp(24px, 3.5vw, 56px)",
          display: "grid",
          gridTemplateColumns: "minmax(240px, 360px) 1fr",
        }} className="home-hero-business-inner">
          <div style={{
            padding: "22px 28px 22px 0",
            borderRight: `1px solid ${C.border}`,
          }}>
            <p style={{
              fontFamily: F.heading,
              fontSize: "clamp(15px, 1.2vw, 16px)",
              fontWeight: 700,
              color: C.text,
              letterSpacing: "0.06em",
              marginBottom: 6,
            }}>{h.tagline}</p>
            <p style={{
              fontFamily: F.body,
              fontSize: 12,
              color: C.textMuted,
              lineHeight: 1.7,
            }}>{h.taglineSub}</p>
          </div>

          <div className="home-hero-business-links" style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
          }}>
            {divisions.map((div, i) => (
              <Link
                key={div.id}
                to={div.path}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 4,
                  minHeight: 96,
                  padding: "18px clamp(12px, 1.6vw, 22px)",
                  borderRight: i === divisions.length - 1 ? "none" : `1px solid ${C.border}`,
                  transition: `background ${timing.fast}, color ${timing.fast}`,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = C.accentSoft; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{
                  fontFamily: F.mono,
                  fontSize: 12,
                  color: C.accentText,
                  letterSpacing: "0.18em",
                }}>0{i + 1}</span>
                <span style={{
                  fontFamily: F.heading,
                  fontSize: "clamp(10px, 0.85vw, 12px)",
                  fontWeight: 700,
                  color: C.text,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  lineHeight: 1.3,
                }}>{div.nameEn}</span>
                <span style={{
                  fontFamily: F.body,
                  fontSize: 12,
                  color: C.textMuted,
                  lineHeight: 1.3,
                }}>{t.divisions[div.id]?.nameJa || div.nameJa}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   HERO — GUNZE-style (Case A) — radial editorial poster
   Activated via ?style=gunze
   ═══════════════════════════════════════════════════════ */
/* キャッチ候補（?catch=N で見比べる用。正本は translations.js の hero.gunze） */
const CATCH_CANDIDATES = {
  1: { headlinePre: "夜の店を", headlineAccent: "企画から設計する", headlinePost: "。" },
  2: { headlinePre: "その物件で、", headlineAccent: "店は開けますか", headlinePost: "。" },
  3: { headlinePre: "開ける前に、", headlineAccent: "ぜんぶ見る", headlinePost: "。" },
  4: { headlinePre: "夜の店づくりを、", headlineAccent: "企画と設計から", headlinePost: "。" },
};

function HeroSectionGunze({ loaded, strong = false, night = false }) {
  // strong: 引き算版（キャラ3体・円の文字なし・見出し大）／night: 夜色の背景（?style=poster2&bg=night）
  const ink = night ? "#F2ECE4" : C.text;
  const { t, lang } = useLang();
  const h = t.hero;
  const [hit, setHit] = useState(false);
  const [dartHit, setDartHit] = useState(false);
  const [noteShown, setNoteShown] = useState(false);
  const dartRef = useRef(null);

  useEffect(() => {
    if (!loaded) return;
    const tm = setTimeout(() => setHit(true), 300);
    return () => clearTimeout(tm);
  }, [loaded]);

  // Orbit text — repeated tile so circle path fills evenly (localized)
  const g0 = h.gunze || {};
  // キャッチ候補の見比べ用（?catch=1〜4、日本語のときだけ）
  const catchIdx = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("catch") : null;
  const cand = lang === "ja" ? CATCH_CANDIDATES[catchIdx] : null;
  const g = cand ? { ...g0, ...cand } : g0;
  const narrow = typeof window !== "undefined" && window.innerWidth <= 768;
  const headLen = narrow
    ? Math.max((g.headlinePre || "").length, `${g.headlineAccent || ""}${g.headlinePost || ""}`.length, 4)
    : (`${g.headlinePre || ""}${g.headlineAccent || ""}${g.headlinePost || ""}`.length || 6);
  const breakAfterPre = narrow && headLen < `${g.headlinePre || ""}${g.headlineAccent || ""}${g.headlinePost || ""}`.length;
  const tile = g.orbitTile || "OBLIGE · NIGHT TIME PRODUCTION · ";
  const hidden = g.hiddenMessage || "You found it.";
  // Insert hidden message only on 3rd repetition
  const orbitText = tile.repeat(3) + tile.slice(0, -3) + hidden + " · ";

  // Dart animation: when user hovers/taps the period (。)
  const handlePeriodHover = (e) => {
    if (!dartRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setDartHit(true);
    setNoteShown(true);
    dartRef.current.style.left = rect.left + "px";
    dartRef.current.style.top = rect.top - 20 + "px";
    gsap.to(dartRef.current, {
      left: `${rect.left + 4}px`,
      top: `${rect.top + 4}px`,
      opacity: 1,
      duration: 0.4,
      ease: "back.out",
      onComplete: () => {
        setTimeout(() => {
          gsap.to(dartRef.current, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => setDartHit(false),
          });
        }, 600);
      },
    });
  };

  // The three brand verbs are fixed English (design tokens), destinations differ.
  const pillNav = [
    { label: "FIND", dest: "#philosophy" },
    { label: "AIM",  dest: "#business" },
    { label: "HIT",  dest: "/contact" },
  ];

  // 6 business mini-characters scattered around the central headline
  const biz = [
    { num: "01", key: "build",  en: "BUILD",  ja: "建設",     src: "/hero-char-build.png" },
    { num: "02", key: "find",   en: "FIND",   ja: "不動産",   src: "/hero-char-find.png" },
    { num: "03", key: "design", en: "DESIGN", ja: "内装",     src: "/hero-char-design.png" },
    { num: "04", key: "serve",  en: "SERVE",  ja: "飲食",     src: "/hero-char-serve.png" },
    { num: "05", key: "reach",  en: "REACH",  ja: "マーケ",   src: "/hero-char-reach.png" },
    { num: "06", key: "shape",  en: "SHAPE",  ja: "ブランド", src: "/hero-char-shape.png" },
  ];

  // Desktop and mobile coordinates for the 6 business characters on the inner ring.
  const bizPositions = [
    { top: "20%", left: "29%", mobileTop: "21%", mobileLeft: "25%" },
    { top: "21%", left: "63%", mobileTop: "21%", mobileLeft: "75%" },
    { top: "43%", left: "80%", mobileTop: "43%", mobileLeft: "91%" },
    { top: "72%", left: "68%", mobileTop: "76%", mobileLeft: "75%" },
    { top: "73%", left: "27%", mobileTop: "76%", mobileLeft: "25%" },
    { top: "44%", left: "13%", mobileTop: "43%", mobileLeft: "9%" },
  ];

  // strong 版の3体（物件を探す→内装をつくる→建てる）は見出しから離して四隅寄りに
  const strongPositions = [
    { top: "24%", left: "19%", mobileTop: "20%", mobileLeft: "20%" },
    { top: "76%", left: "22%", mobileTop: "80%", mobileLeft: "20%" },
    { top: "74%", left: "79%", mobileTop: "80%", mobileLeft: "80%" },
  ];

  return (
    <section className="home-hero-gunze" style={{
      minHeight: "100svh",
      background: night ? C.dark : C.bg,
      position: "relative",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      color: ink,
    }}>
      <div className="hero-grain" aria-hidden="true" />

      {/* ── Stage (the radial composition) ── */}
      <div className="hero-gunze-stage" style={{
        position: "relative",
        flex: 1,
        width: "100%",
        maxWidth: 1720,
        margin: "0 auto",
        padding: "clamp(72px, 7vw, 120px) clamp(24px, 4vw, 64px) clamp(80px, 6vw, 120px)",
      }}>

        {/* ── Double circular orbit text (slow rotate) ── */}
        <div style={{
          position: "absolute",
          left: "50%", top: "50%",
          width: "min(98vmin, 960px)",
          height: "min(98vmin, 960px)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          opacity: hit && !strong ? 1 : 0,
          zIndex: 1,
          transition: `opacity 1.4s ease 0.2s`,
        }}>
          <svg viewBox="0 0 1000 1000" className="hero-gunze-orbit hero-gunze-orbit-outer" style={{ width: "100%", height: "100%" }}>
            <defs>
              <path id="gunze-circle-outer" d="M 500 500 m -460 0 a 460 460 0 1 1 920 0 a 460 460 0 1 1 -920 0" />
            </defs>
            <text fill={C.accent} fontFamily="'Barlow', 'Zen Kaku Gothic New', sans-serif"
                  fontSize="32" fontWeight="700" letterSpacing="2" opacity="0.30">
              <textPath href="#gunze-circle-outer" startOffset="0">{orbitText}</textPath>
            </text>
          </svg>

          <svg viewBox="0 0 1000 1000" className="hero-gunze-orbit hero-gunze-orbit-inner" style={{
            position: "absolute",
            inset: "12%",
            width: "76%",
            height: "76%",
          }}>
            <defs>
              <path id="gunze-circle-inner" d="M 500 500 m -452 0 a 452 452 0 1 1 904 0 a 452 452 0 1 1 -904 0" />
            </defs>
            <text fill={C.text} fontFamily="'Barlow', 'Zen Kaku Gothic New', sans-serif"
                  fontSize="27" fontWeight="700" letterSpacing="2.6" opacity="0.18">
              <textPath href="#gunze-circle-inner" startOffset="14%">{orbitText}</textPath>
            </text>
          </svg>
        </div>

        {/* ── Inner dotted ring for depth ── */}
        <svg viewBox="0 0 1000 1000" style={{
          position: "absolute", left: "50%", top: "50%",
          width: "min(72vmin, 700px)", height: "min(72vmin, 700px)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          opacity: hit ? 0.14 : 0,
          zIndex: 1,
          transition: `opacity 1.2s ease 0.5s`,
        }}>
          <circle cx="500" cy="500" r="490" fill="none" stroke={C.text}
                  strokeWidth="2" strokeDasharray="1 8" style={{ stroke: ink }} />
        </svg>

        {/* ── 6 business characters (decorative) ── */}
        {(strong ? biz.filter(b => ["find", "design", "build"].includes(b.key)) : biz).map((b, i) => (
          <div
            key={b.num}
            className={`hero-gunze-biz-character hero-gunze-biz-character-${b.key}`}
            aria-hidden="true"
            style={{
              "--hero-char-left": (strong ? strongPositions : bizPositions)[i].left,
              "--hero-char-top": (strong ? strongPositions : bizPositions)[i].top,
              "--hero-char-mobile-left": (strong ? strongPositions : bizPositions)[i].mobileLeft,
              "--hero-char-mobile-top": (strong ? strongPositions : bizPositions)[i].mobileTop,
              opacity: hit ? 1 : 0,
              transform: `translate(-50%, -50%) translateY(${hit ? 0 : 14}px) rotate(${i % 2 === 0 ? -4 : 4}deg) scale(${hit ? (strong ? 1.3 : 1) : 0.76})`,
              transition: `opacity 0.7s ease ${0.62 + i * 0.08}s, transform 0.8s ${timing.easeBounce} ${0.62 + i * 0.08}s`,
            }}
          >
            <img src={b.src} alt="" loading="eager" decoding="async" />
          </div>
        ))}

        {/* ── Giant hands (GUNZE-style props) ── */}
        <img
          src="/hero-hand-left.png" alt="" aria-hidden="true"
          className="hero-gunze-hand hero-gunze-hand-left"
          style={{
            opacity: hit ? 1 : 0,
            transition: `opacity 0.9s ease 0.9s, transform 1s ${timing.easeOut} 0.9s`,
          }}
        />
        <img
          src="/hero-hand-right.png" alt="" aria-hidden="true"
          className="hero-gunze-hand hero-gunze-hand-right"
          style={{
            opacity: hit ? 1 : 0,
            transition: `opacity 0.9s ease 1.05s, transform 1s ${timing.easeOut} 1.05s`,
          }}
        />

        {/* ── Central producer figure (bottom-center, reading the plans) ── */}
        {!strong && (
        <img
          src="/hero-main-producer.png" alt="" aria-hidden="true"
          className="hero-gunze-producer"
          style={{
            opacity: hit ? 1 : 0,
            transition: `opacity 0.9s ease 0.75s, transform 0.9s ${timing.easeBounce} 0.75s`,
          }}
        />
        )}

        {/* ── Center headline ── */}
        <div style={{
          position: "absolute", left: "50%", top: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          zIndex: 7,
          opacity: hit ? 1 : 0,
          transition: `opacity 0.9s ease 0.4s, transform 0.9s ${timing.easeOut} 0.4s`,
        }}>
          <p style={{
            fontFamily: F.label, fontSize: "clamp(10px, 1vw, 13px)",
            fontWeight: 700, letterSpacing: 5,
            color: C.accentText, textTransform: "uppercase",
            marginBottom: 10, whiteSpace: "nowrap",
          }}>{h.title}</p>
          <h1 style={{
            fontFamily: F.mincho,
            fontSize: strong
              ? `clamp(36px, min(12vw, ${(88 / headLen).toFixed(2)}vw), 210px)`
              : `clamp(32px, min(8.2vw, ${(88 / headLen).toFixed(2)}vw), 142px)`,
            fontWeight: 700,
            color: ink,
            lineHeight: breakAfterPre ? 1.2 : 1,
            letterSpacing: 0,
            fontFeatureSettings: '"palt" 1',
            whiteSpace: "nowrap",
            textShadow: night ? "none" : "0 4px 20px rgba(242,236,228,0.85)",
          }}>
            {g.headlinePre}{breakAfterPre && <br />}<span style={{ color: C.accent }}>{g.headlineAccent}</span>
            <span
              onMouseEnter={handlePeriodHover}
              onClick={handlePeriodHover}
              style={{
                cursor: "pointer",
                position: "relative",
                display: "inline-block",
              }}
            >
              {g.headlinePost}
              {noteShown && (
                <span className="hero-gunze-period-note" aria-hidden="true">
                  {g.dartNote}
                </span>
              )}
            </span>
          </h1>
          <p style={{
            fontFamily: F.body, fontSize: "clamp(15px, 1.3vw, 18px)",
            fontWeight: 500, color: ink, marginTop: strong ? 28 : 18,
            lineHeight: 1.7, letterSpacing: "0.04em",
            width: "min(88vw, 720px)", position: "relative", left: "50%", transform: "translateX(-50%)",
            whiteSpace: "pre-line",
            textShadow: night ? "none" : "0 2px 12px rgba(242,236,228,0.9)",
          }}>{h.taglineSub}</p>
        </div>

      </div>

      {/* ── Bottom: FIND / AIM / HIT 3-button strip ── */}
      <div style={{
        position: "relative",
        zIndex: 6,
        display: "flex", justifyContent: "center", alignItems: "center", gap: "clamp(8px, 1.5vw, 24px)",
        flexWrap: "wrap", padding: "0 16px",
        paddingBottom: "clamp(32px, 4vw, 56px)",
        opacity: hit ? 1 : 0,
        transform: `translateY(${hit ? 0 : 14}px)`,
        transition: `all 0.9s ${timing.easeOut} 1.1s`,
      }}>
        {pillNav.map((p, i) => {
          const subLabel = h.stats?.[i]?.subLabel || "";
          const primary = i === 2; // contact is the main action
          const pillStyle = {
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "12px 22px",
            background: primary ? C.accent : "transparent",
            color: primary ? C.text : ink,
            border: `1.5px solid ${primary ? C.accent : ink}`,
            borderRadius: 999,
            fontFamily: F.body, fontSize: 14, fontWeight: 700,
            letterSpacing: 1, minHeight: 44, whiteSpace: "nowrap",
            transition: `all ${timing.fast}`,
          };
          const hoverOn = e => {
            e.currentTarget.style.background = primary ? C.accentDark : ink;
            e.currentTarget.style.color = primary ? C.text : (night ? C.dark : C.bg);
            e.currentTarget.style.borderColor = primary ? C.accentDark : ink;
          };
          const hoverOff = e => {
            e.currentTarget.style.background = primary ? C.accent : "transparent";
            e.currentTarget.style.color = primary ? C.text : ink;
            e.currentTarget.style.borderColor = primary ? C.accent : ink;
          };
          const inner = (
            <>
              <span style={{ fontFamily: F.body, fontSize: 12, opacity: 0.7 }}>0{i + 1}</span>
              {h.pills?.[i] || p.label}
            </>
          );
          return p.dest.startsWith("#") ? (
            <a key={p.label} href={p.dest} title={subLabel} onClick={(e) => {
              e.preventDefault();
              document.getElementById(p.dest.slice(1))?.scrollIntoView({ behavior: "smooth" });
            }} style={pillStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>
              {inner}
            </a>
          ) : (
            <Link key={p.label} to={p.dest} title={subLabel}
              style={pillStyle} onMouseEnter={hoverOn} onMouseLeave={hoverOff}>
              {inner}
            </Link>
          );
        })}
      </div>

      {/* ── Dart SVG (appears on period hover) ── */}
      <div
        ref={dartRef}
        style={{
          position: "fixed",
          width: 24,
          height: 24,
          opacity: 0,
          pointerEvents: "none",
          zIndex: 999,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="2" x2="12" y2="16" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="12,18 10,13 14,13" fill={C.accent} />
          <circle cx="12" cy="3" r="1.5" fill={C.accent} opacity="0.6" />
        </svg>
      </div>
    </section>
  );
}

function HeroEditorialVisual({ hit }) {
  return (
    <div className="home-hero-visual home-hero-editorial-visual" style={{
      position: "relative",
      alignSelf: "center",
      justifySelf: "end",
      width: "min(53vw, 780px)",
      minHeight: "clamp(520px, 43vw, 690px)",
      opacity: hit ? 1 : 0,
      transform: `translateY(${hit ? 0 : 20}px) scale(${hit ? 1 : 0.96})`,
      transition: `opacity 0.9s ease 0.45s, transform 1s ${timing.easeOut} 0.45s`,
    }}>
      <div className="hero-editorial-frame" aria-hidden="true">
        <img
          className="hero-editorial-image"
          src="/hero-oblige-editorial-aim-crop.png"
          alt=""
          loading="eager"
          decoding="async"
        />
        <span className="hero-editorial-scan hero-editorial-scan-a" />
        <span className="hero-editorial-scan hero-editorial-scan-b" />
      </div>
    </div>
  );
}

/* ── MARQUEE TICKER BAND ── */
function MarqueeBand() {
  const text = "OBLIGE  ·  INTERIOR DESIGN  ·  BRANDING  ·  GINZA & KITASHINCHI";
  const dot = "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
  // Each copy needs enough repetitions to fill the viewport
  const single = Array(8).fill(text).join(dot) + dot;

  const spanStyle = {
    fontFamily: F.heading,
    fontSize: "clamp(44px, 6vw, 84px)",
    fontWeight: 700,
    color: "#BEB5A6",
    letterSpacing: "0.05em",
    whiteSpace: "nowrap",
    userSelect: "none",
    lineHeight: 1,
    display: "inline-block",
  };

  return (
    <section className="marquee-band" style={{
      background: C.bg,
      padding: "clamp(18px, 2.5vw, 32px) 0",
      overflow: "hidden",
      position: "relative",
    }}>
      <div className="marquee-track">
        <span style={spanStyle}>{single}</span>
        <span style={spanStyle}>{single}</span>
      </div>
    </section>
  );
}

/* ── PHILOSOPHY ICON — hover-animated, clickable ── */
function PhilosophyIcon({ id, label, sub, desc, active, onClick, onHoverEnter, onHoverLeave, delay = 0 }) {
  const [hovered, setHovered] = useState(false);
  const touchedRef = useRef(false);
  const size = 80;

  const iconSvg = {
    target: (
      <svg width={size} height={size} viewBox="-10 -10 100 100" fill="none" style={{ overflow: "visible" }}>
        {/* outer ring */}
        <circle cx="40" cy="40" r="32" stroke={C.accent} strokeWidth="1.5"
          className={hovered ? "" : "target-outer"}
          style={hovered ? {
            animation: "none",
            transform: "scale(1)",
            transformOrigin: "center",
            transition: "transform 0.3s ease",
          } : {}}
        />
        {/* inner ring */}
        <circle cx="40" cy="40" r="18" stroke={C.accent} strokeWidth="1.5"
          className={hovered ? "" : "target-inner"}
          style={hovered ? {
            animation: "none",
            transform: "scale(1)",
            transformOrigin: "center",
            transition: "transform 0.3s ease",
          } : {}}
        />
        {/* center dot — becomes impact flash on hover */}
        <circle cx="40" cy="40" r="4" fill={C.accent}
          className={hovered ? "target-hit-dot" : "target-dot"}
          style={hovered ? {
            animation: "none",
          } : {}}
        />
        {/* arrow — flies in from top-left and hits center on hover */}
        <g style={{
          transform: hovered ? "translate(0px, 0px)" : "translate(-30px, -30px)",
          opacity: hovered ? 1 : 0,
          transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}>
          {/* arrow shaft */}
          <line x1="15" y1="15" x2="36" y2="36" stroke={C.accent} strokeWidth="2" strokeLinecap="round" />
          {/* arrowhead */}
          <polygon points="38,34 40,40 34,38" fill={C.accent} />
        </g>
        {/* impact ripple ring 1 */}
        <circle cx="40" cy="40" r="10" stroke={C.accent} strokeWidth="1"
          style={{
            opacity: hovered ? 0 : 0,
            transform: hovered ? "scale(3)" : "scale(0.5)",
            transformOrigin: "center",
            transition: "all 0.6s ease 0.2s",
            ...(hovered ? { animation: "targetRipple 0.6s ease-out 0.15s forwards" } : {}),
          }}
        />
        {/* impact ripple ring 2 */}
        <circle cx="40" cy="40" r="10" stroke={C.accent} strokeWidth="0.5"
          style={{
            opacity: hovered ? 0 : 0,
            transform: hovered ? "scale(4)" : "scale(0.5)",
            transformOrigin: "center",
            transition: "all 0.8s ease 0.3s",
            ...(hovered ? { animation: "targetRipple 0.7s ease-out 0.25s forwards" } : {}),
          }}
        />
      </svg>
    ),
    surprise: (
      <svg width={size} height={size} viewBox="-10 -10 100 100" fill="none" style={{ overflow: "visible" }}>
        {/* stem */}
        <rect x="37" y="14" width="6" height="36" rx="3" fill={C.accent}
          style={{
            transform: hovered ? "scaleY(1.2) translateY(-8px)" : "scaleY(1)",
            transformOrigin: "center bottom",
            transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        />
        {/* dot — bounces on hover */}
        <circle cx="40" cy="62" r="4.5" fill={C.accent}
          style={{
            transform: hovered ? "scale(2) translateY(4px)" : "scale(1)",
            transformOrigin: "center",
            transition: "transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.1s",
          }}
        />
        {/* spark lines on hover */}
        {hovered && [[-12, -6], [12, -6], [-8, 6], [8, 6]].map(([dx, dy], i) => (
          <line key={i}
            x1={40 + dx * 0.5} y1={62 + dy * 0.5}
            x2={40 + dx} y2={62 + dy}
            stroke={C.accent} strokeWidth="1.5" strokeLinecap="round"
            style={{
              opacity: 0.7,
              transform: `scale(${hovered ? 1 : 0})`,
              transformOrigin: "center",
              transition: `all 0.3s ease ${0.1 + i * 0.05}s`,
            }}
          />
        ))}
      </svg>
    ),
    loop: (
      <svg width={size} height={size} viewBox="-10 -10 100 100" fill="none" style={{ overflow: "visible" }}>
        {/* circular arrow path — idle: spin, hover: fast spin */}
        <path d="M40 16 A24 24 0 1 1 20 28" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round" fill="none"
          className={hovered ? "loop-hover" : "loop-path"}
          style={{ transformOrigin: "40px 40px" }}
        />
        {/* arrowhead */}
        <polygon points="14,24 22,30 20,20" fill={C.accent}
          className={hovered ? "loop-hover" : "loop-arrow"}
          style={{ transformOrigin: "40px 40px" }}
        />
      </svg>
    ),
  };

  const isActive = active || hovered;

  return (
    <div
      className="philosophy-card"
      style={{
        textAlign: "center", cursor: "pointer",
        padding: "24px 16px",
        borderBottom: active ? `2px solid ${C.accent}` : "2px solid transparent",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={() => { setHovered(true); onHoverEnter && onHoverEnter(); }}
      onMouseLeave={() => { setHovered(false); onHoverLeave && onHoverLeave(); }}
      onTouchStart={() => { touchedRef.current = true; }}
      onTouchEnd={(e) => {
        if (touchedRef.current) {
          e.preventDefault();
          setHovered(true);
          onClick && onClick();
          setTimeout(() => { setHovered(false); }, 1500);
          touchedRef.current = false;
        }
      }}
      onClick={() => {
        if (!touchedRef.current) { onClick && onClick(); }
      }}
    >
      <div className="philosophy-icon" style={{
        marginBottom: 24, display: "flex", justifyContent: "center",
        animationDelay: `${delay}s`,
      }}>
        {iconSvg[id]}
      </div>
      <div style={{
        fontFamily: F.heading, fontSize: "clamp(16px, 1.6vw, 20px)", fontWeight: 600,
        color: isActive ? C.accent : C.text, marginBottom: 6, letterSpacing: "-0.01em",
        transition: "color 0.3s ease",
      }}>{label}</div>
      <div style={{
        fontFamily: F.label, fontSize: 12,
        color: C.textDim, letterSpacing: 3, textTransform: "uppercase",
        marginBottom: 16,
      }}>{sub}</div>
      <p style={{
        fontFamily: F.body, fontSize: 12, lineHeight: 2,
        color: C.textMuted, whiteSpace: "pre-line",
      }}>{desc}</p>
    </div>
  );
}

/* ── PHILOSOPHY SECTION — clickable icons with expand panel ── */
const philosophyImages = {
  target: "/251206-029.jpg",
  surprise: "/251206-003.jpg",
  loop: "/251206-098.jpg",
};
function getPhilosophyItems(t) {
  return ["target", "surprise", "loop"].map(id => ({
    id,
    label: t.philosophy[id].label,
    sub: t.philosophy[id].sub,
    desc: t.philosophy[id].desc,
    detail: t.philosophy[id].detail,
    image: philosophyImages[id],
  }));
}

function PhilosophySection() {
  const { t } = useLang();
  const [activeIdx, setActiveIdx] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const items = getPhilosophyItems(t);
  const active = activeIdx !== null ? items[activeIdx] : null;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section id="philosophy" style={{ padding: spacing.sectionPadding + " 0" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <SectionHead en={t.philosophy.sectionEn} ja={t.philosophy.sectionJa} align="center" />

        {/* 3 icons */}
        <div className="philosophy-grid" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: "clamp(16px, 2vw, 32px)",
          maxWidth: 1120, margin: "0 auto",
          overflow: "visible",
        }}>
          {items.map((v, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <PhilosophyIcon
                {...v}
                active={activeIdx === i}
                onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                onHoverEnter={isMobile ? undefined : () => setActiveIdx(i)}
                onHoverLeave={isMobile ? undefined : () => setActiveIdx(null)}
                delay={i * 0.4}
              />
            </Reveal>
          ))}
        </div>

        {/* Expand panel */}
        <div style={{
          maxHeight: active ? (isMobile ? 1200 : 400) : 0,
          opacity: active ? 1 : 0,
          overflow: "hidden",
          transition: "max-height 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease",
          maxWidth: 1120, margin: "0 auto",
        }}>
          {active && (
            <div className="grid-2col" style={{
              display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "clamp(32px, 4vw, 56px)",
              textAlign: "left",
              padding: "48px 0 16px",
            }}>
              {/* Image */}
              <div style={{
                overflow: "hidden", aspectRatio: "4 / 3",
              }}>
                <img
                  src={active.image}
                  alt={active.label}
                  style={{
                    width: "100%", height: "100%", objectFit: "cover",
                  }}
                />
              </div>

              {/* Text */}
              <div style={{
                display: "flex", flexDirection: "column", justifyContent: "center",
              }}>
                <span style={{
                  display: "inline-block", alignSelf: "flex-start",
                  fontFamily: F.label, fontSize: 12, letterSpacing: 3,
                  color: C.accentText, textTransform: "uppercase",
                  marginBottom: 12,
                }}>{active.sub}</span>
                <h3 style={{
                  fontFamily: F.heading, fontSize: "clamp(20px, 2vw, 28px)",
                  fontWeight: 600, color: C.text, lineHeight: 1.4,
                  marginBottom: 20,
                }}>{active.label}</h3>
                <p style={{
                  fontFamily: F.body, fontSize: fontSize.body,
                  lineHeight: 1.9, color: C.textBody,
                }}>{active.detail}</p>
              </div>
            </div>
          )}
        </div>

        {/* Tagline — sub */}
        <div className="philosophy-tagline" style={{ marginTop: active ? 32 : 48, transition: "margin 0.4s ease" }}>

          <Reveal delay={0.5}>
            <p style={{
              fontFamily: F.body, fontSize: fontSize.small,
              lineHeight: 1.9, color: C.textMuted, maxWidth: 480, margin: "20px auto 0",
              whiteSpace: "pre-line",
            }}>
              {t.philosophy.taglineSub}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


/* ── WORKS (selected interior projects → /interior-design) ── */
function WorksSection() {
  const { t, lang } = useLang();
  return (
    <section id="works" style={{ padding: spacing.sectionPadding + " 0" }}>
      <div style={{ maxWidth: 1560, margin: "0 auto", padding: "0 clamp(24px, 3vw, 48px)" }}>
        <SectionHead en={t.works.sectionEn} ja={t.works.sectionJa} />
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",   // 幅300pxの画面でも横にはみ出さない
          gap: "clamp(24px, 3vw, 48px)",
        }}>
          {INTERIOR_WORKS.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.1}>
              <Link to="/interior-design" style={{ display: "block", color: C.text, textDecoration: "none" }}
                onMouseEnter={e => { const im = e.currentTarget.querySelector("img"); if (im) im.style.transform = "scale(1.03)"; }}
                onMouseLeave={e => { const im = e.currentTarget.querySelector("img"); if (im) im.style.transform = "scale(1)"; }}>
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: C.bgAlt || "#E8E1D7" }}>
                  <img src={w.image} alt={`${w.nameEn} — ${lang === "ja" ? w.locationJa : w.location}`}
                    loading="lazy" decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: `transform ${timing.slow || "0.6s"} ease` }} />
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 16, fontFamily: F.heading, fontSize: 12,
                  letterSpacing: "0.12em", textTransform: "uppercase", color: C.textMuted }}>
                  <span>{w.category}</span><span>/</span><span>{w.year}</span><span>/</span><span>{w.scope}</span>
                </div>
                <h3 style={{ fontFamily: F.heading, fontSize: "clamp(22px, 2.2vw, 30px)", fontWeight: 700,
                  letterSpacing: "0.04em", lineHeight: 1.2, marginTop: 8 }}>{w.nameEn}</h3>
                <p style={{ fontFamily: F.body, fontSize: 14, color: C.textMuted, marginTop: 6 }}>
                  {lang === "ja" ? w.locationJa : w.location}
                </p>
                {lang === "ja" && (
                  <p style={{ fontFamily: F.body, fontSize: "clamp(15px, 1.1vw, 16px)", lineHeight: 1.9, marginTop: 12 }}>
                    {w.tagline}
                  </p>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div style={{ marginTop: 40 }}>
            <Link to="/interior-design" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 44,
              fontFamily: F.body, fontSize: 14, fontWeight: 700, letterSpacing: 1, color: C.text,
              textDecoration: "none", borderBottom: `2px solid ${C.accent}` }}>
              {t.works.more} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════ PHOTO VARIANT (?style=photo, 2026-12-07 試作) ═══════
   ヒーロー＝実績写真を暗く敷いて白の大見出し。PHILOSOPHY＝写真カードで常時表示。
   今の既定（ポスター型）は残したまま、見比べるための版。 */
const MINCHO = F.mincho;

function HeroPhoto({ loaded }) {
  const { t, lang } = useLang();
  const h = t.hero;
  const g = h.gunze || {};
  const show = loaded;
  const fade = (d) => ({
    opacity: show ? 1 : 0,
    transform: `translateY(${show ? 0 : 16}px)`,
    transition: `opacity 0.9s ease ${d}s, transform 0.9s ${timing.easeOut} ${d}s`,
  });
  return (
    <section aria-label="hero" style={{
      position: "relative", minHeight: "100svh", overflow: "hidden",
      display: "flex", alignItems: "flex-end",
      background: C.darkAlt, color: "#fff",
    }}>
      <img src="/251206-003.jpg" alt="" aria-hidden="true" fetchPriority="high" style={{
        position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
        transform: show ? "scale(1)" : "scale(1.06)", transition: "transform 2.4s cubic-bezier(0.22,1,0.36,1)",
      }} />
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(14,11,8,0.35) 0%, rgba(14,11,8,0.45) 40%, rgba(14,11,8,0.86) 100%)",
      }} />
      <div style={{
        position: "relative", width: "100%", maxWidth: 1480, margin: "0 auto",
        padding: "0 clamp(24px, 4vw, 64px) clamp(56px, 9vh, 112px)",
      }}>
        <p style={{ ...fade(0.1), fontFamily: F.label, fontSize: 12, fontWeight: 700, letterSpacing: 5,
          color: C.accent, textTransform: "uppercase", marginBottom: 18 }}>{h.title}</p>
        <h1 style={{ ...fade(0.2), fontFamily: MINCHO, fontWeight: 700, lineHeight: 1.05,
          fontSize: "clamp(56px, 10vw, 168px)", letterSpacing: 0, fontFeatureSettings: '"palt" 1' }}>
          {g.headlinePre}<span style={{ color: C.accent }}>{g.headlineAccent}</span>{g.headlinePost}
        </h1>
        <p style={{ ...fade(0.35), fontFamily: F.body, fontWeight: 500, whiteSpace: "pre-line",
          fontSize: "clamp(16px, 1.4vw, 20px)", lineHeight: 1.8, marginTop: 24, maxWidth: 760,
          color: "rgba(255,255,255,0.92)" }}>{h.taglineSub}</p>
        <div style={{ ...fade(0.5), display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}>
          <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 52,
            padding: "0 30px", borderRadius: 999, background: C.accent, color: C.onAccent,
            fontFamily: F.body, fontSize: 15, fontWeight: 700, letterSpacing: 1, textDecoration: "none" }}
            onMouseEnter={e => { e.currentTarget.style.background = C.accentDark; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.accent; }}>
            {t.nav.cta} <span aria-hidden="true">→</span>
          </Link>
          <a href="#works" onClick={e => { e.preventDefault(); document.getElementById("works")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{ display: "inline-flex", alignItems: "center", minHeight: 52, padding: "0 28px",
              borderRadius: 999, border: "1.5px solid rgba(255,255,255,0.8)", color: "#fff",
              fontFamily: F.body, fontSize: 15, fontWeight: 700, letterSpacing: 1, textDecoration: "none" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
            {t.works.more}
          </a>
        </div>
      </div>
      <p style={{ position: "absolute", right: "clamp(24px, 4vw, 64px)", bottom: 20, margin: 0,
        fontFamily: F.label, fontSize: 12, letterSpacing: 2, color: "rgba(255,255,255,0.75)" }}>
        CLUB SHUKI — {lang === "ja" ? "北新地" : "Kitashinchi"} 2025
      </p>
    </section>
  );
}

/* 的から作る3つのマーク：外形（円）は共通、操作だけ替える
   01 的を射る＝中心に当てる／02 狙いを変える＝的をずらす／03 義務を果たす＝中心を満たす */
function PhilosophyMark({ id, size = 56 }) {
  const ring = { target: [50, 50], surprise: [62, 40], loop: [50, 50] }[id] || [50, 50];
  const dotR = id === "loop" ? 22 : 9;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <mask id={`pm-${id}`}>
          <rect width="100" height="100" fill="#fff" />
          <circle cx={ring[0]} cy={ring[1]} r="31" fill="none" stroke="#000" strokeWidth="11" />
        </mask>
      </defs>
      <circle cx="50" cy="50" r="48" fill={C.accent} mask={`url(#pm-${id})`} />
      <circle cx={ring[0]} cy={ring[1]} r={dotR} fill={C.text} />
    </svg>
  );
}

function PhilosophyCards() {
  const { t } = useLang();
  const items = getPhilosophyItems(t);
  return (
    <section id="philosophy" style={{ padding: spacing.sectionPadding + " 0" }}>
      <div style={{ maxWidth: 1480, margin: "0 auto", padding: "0 clamp(24px, 3vw, 48px)" }}>
        <SectionHead en={t.philosophy.sectionEn} ja={t.philosophy.sectionJa} mb={40} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "clamp(28px, 3vw, 48px)" }}>
          {items.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.1}>
              <article>
                <div style={{ aspectRatio: "4 / 3", overflow: "hidden", background: C.bgAlt }}>
                  <img src={v.id === "surprise" ? "/yamaneya_1229.JPG" : v.image} alt="" loading="lazy" decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22 }}>
                  <PhilosophyMark id={v.id} size={44} />
                  <span style={{ fontFamily: F.heading, fontSize: 13, fontWeight: 700, letterSpacing: "0.14em",
                    color: C.text, textTransform: "uppercase" }}>0{i + 1} / {v.sub}</span>
                </div>
                <h3 style={{ fontFamily: F.heading, fontWeight: 900, fontSize: "clamp(26px, 2.4vw, 36px)",
                  lineHeight: 1.3, letterSpacing: "0.04em", marginTop: 14, color: C.text }}>{v.label}</h3>
                <p style={{ fontFamily: F.body, fontWeight: 700, fontSize: "clamp(16px, 1.25vw, 18px)",
                  lineHeight: 1.7, marginTop: 12, color: C.text }}>
                  {t.philosophy[v.id].benefit || v.desc.replace(/\n/g, "")}
                </p>
                <p style={{ fontFamily: F.body, fontSize: 15, lineHeight: 2, marginTop: 12, color: "#4A453E" }}>
                  {v.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        {/* 「的を、決める。夜を、動かす。」は石川の指示で外した（2026-12-07） */}
      </div>
    </section>
  );
}

/* PHILOSOPHY 引き算版（?style=poster2）：写真なし・ホバーなしで3つを常に見せる */
function PhilosophyStrong() {
  const { t } = useLang();
  const items = getPhilosophyItems(t);
  return (
    <section id="philosophy" style={{ padding: spacing.sectionPadding + " 0" }}>
      <div className="container" style={{ maxWidth: 1240 }}>
        <SectionHead en={t.philosophy.sectionEn} ja={t.philosophy.sectionJa} align="center" mb={56} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "clamp(40px, 4vw, 64px)" }}>
          {items.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.12}>
              {/* 2026-12-08 読みやすく：1項目＝見出し→一言→本文2行。全部中央にそろえ、
                  本文は1行20字前後で手で改行（スマホ幅でも折り返さない長さ） */}
              <article style={{ textAlign: "center" }}>
                <PhilosophyMark id={v.id} size={80} />
                <p style={{ fontFamily: F.heading, fontSize: 12, fontWeight: 700, letterSpacing: "0.18em",
                  textTransform: "uppercase", marginTop: 20, color: C.accentText }}>0{i + 1} / {v.sub}</p>
                {/* 2026-12-10 石川「ここら辺、明朝じゃない方がいい」→ キャッチと同じ角ゴシックの太字に */}
                <h3 style={{ fontFamily: F.heading, fontWeight: 900, fontSize: "clamp(30px, 2.8vw, 42px)",
                  lineHeight: 1.3, letterSpacing: "0.04em", marginTop: 8, color: C.text }}>{v.label}</h3>
                <p style={{ fontFamily: F.body, fontWeight: 700, fontSize: "clamp(16px, 1.25vw, 18px)",
                  lineHeight: 1.6, marginTop: 18, color: C.text }}>
                  {t.philosophy[v.id].benefit || v.desc.replace(/\n/g, "")}
                </p>
                <span aria-hidden="true" style={{ display: "block", width: 24, height: 2, background: C.accent,
                  margin: "16px auto 0" }} />
                <p style={{ fontFamily: F.body, fontSize: 15, lineHeight: 1.9, marginTop: 16, color: "#4A453E",
                  whiteSpace: "pre-line" }}>{v.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
        {/* 「的を、決める。夜を、動かす。」は石川の指示で外した（2026-12-07） */}
      </div>
    </section>
  );
}

/* ═══════ SCROLL HERO (?style=scroll, 2026-12-07 試作) ═══════
   参考：巨大な一色の英字がスクロールで横に流れ、キャラが歩き、吹き出しに言葉が出る。
   その後、的（円）の窓が広がって夜の写真へ。原理だけ借り、言葉・絵・形はobligeのもの。 */
// 吹き出しの言葉は translations.js の hero.scrollWords（ja/en/zh）
const SCROLL_WORDS_JA = ["立地を見る", "客層を読む", "動線を引く", "光を組む", "店をつくる"];
// 言葉ごとにキャラが替わる（鍵＝物件／スマホ＝客層／椅子と色見本＝動線と内装／料理＝収益／的＝見立て）
const SCROLL_CHARS = ["/hero-char-find.png", "/hero-char-reach.png", "/hero-char-design.png", "/hero-char-serve.png", "/hero-char-shape.png"];

const TURN_FRAMES = 72;
const turnSrc = (i) => `/char3d/turn_${String(i).padStart(2, "0")}.webp`;

function HeroScroll() {
  const { t, lang } = useLang();
  const h = t.hero;
  const catchIdx = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("catch") : null;
  const cand = lang === "ja" && catchIdx ? CATCH_CANDIDATES[catchIdx] : null;
  const cg = cand || h.gunze || {};
  const catchPre = cg.headlinePre || "";
  const catchRest = `${cg.headlineAccent || ""}${cg.headlinePost || ""}`;
  const wrapRef = useRef(null);
  const textRef = useRef(null);
  const walkerRef = useRef(null);
  const tagRef = useRef(null);
  const holeRef = useRef(null);
  const stateRef = useRef(null);
  const [word, setWord] = useState("");
  const [wIdx, setWIdx] = useState(0);

  // 次のキャラ画像を先に読んでおく（切り替えでちらつかないように）
  useEffect(() => { SCROLL_CHARS.forEach(src => { const im = new Image(); im.src = src; }); }, []);

  // 既定＝Meshyで作った鍵の女の子（立体）をスクロールで1回転させる（2026-12-07 既定に）
  //   72コマ＝5°刻み。歩き出しは正面、歩きながら1回転して、右端で正面に戻る
  //   ?char=flat … 前の版（言葉ごとに手描きのキャラが入れ替わる）
  //   2026-12-08 既定をキャラ「オブライジくん」（赤い全身タイツ＋黒ジャケット）に替えた
  //   ?char=girl … 鍵の女の子（立体・1回転）／?char=flat … 手描きのキャラ
  const charParam = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("char") : null;
  const char3d = charParam === "girl";
  const charFlat = charParam === "flat";
  const frameRef = useRef(null);
  const lastFrame = useRef(1);
  useEffect(() => {
    if (!char3d) return;
    for (let i = 1; i <= TURN_FRAMES; i++) { const im = new Image(); im.src = turnSrc(i); }
  }, [char3d]);

  // 吹き出し：言葉を1字ずつ打って、消して、次へ
  const scrollWords = h.scrollWords || SCROLL_WORDS_JA;
  useEffect(() => {
    let wi = 0, ci = 0, del = false, tm;
    const tick = () => {
      const w = scrollWords[wi];
      if (!del) { ci++; if (ci > w.length) { del = true; tm = setTimeout(tick, 1100); return; } }
      else { ci--; if (ci < 0) { del = false; ci = 0; wi = (wi + 1) % scrollWords.length; setWIdx(wi); } }
      setWord(w.slice(0, Math.max(ci, 0)));
      tm = setTimeout(tick, del ? 45 : 110);
    };
    tm = setTimeout(tick, 600);
    return () => clearTimeout(tm);
  }, [scrollWords]);   // 言語を切り替えたら吹き出しの言葉も入れ替える

  // スクロール量 → 英字の横移動・キャラの歩き・円の窓
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      // 2026-12-10：区間を 420vh→340vh に縮め、78% で出し切る。残りは相談ボタンを留めて見せる
      const a = Math.min(1, p / 0.55);              // 前半：英字が流れる
      const b = Math.min(1, Math.max(0, (p - 0.45) / 0.33)); // 後半：円が開く
      const vw = window.innerWidth;
      const tw = textRef.current ? textRef.current.scrollWidth : vw * 3;
      if (textRef.current) textRef.current.style.transform = `translate3d(${vw * 0.08 - a * (tw - vw * 0.7)}px, -50%, 0)`;
      // 出発は、キャラも吹き出しも左に切れない位置から（キャラの半幅と吹き出しの半幅の大きい方＋余白）
      if (walkerRef.current) {
        const half = Math.max(walkerRef.current.offsetWidth, 150) / 2 + 14;
        const startPx = Math.max(vw * 0.08, half);
        walkerRef.current.style.left = `${startPx + a * (vw * 0.74 - startPx)}px`;
      }
      if (char3d && frameRef.current) {
        const f = 1 + (Math.round(a * TURN_FRAMES) % TURN_FRAMES);
        if (f !== lastFrame.current) { frameRef.current.src = turnSrc(f); lastFrame.current = f; }
      }
      if (tagRef.current) {
        tagRef.current.style.opacity = String(1 - b * 1.6);
        tagRef.current.style.pointerEvents = b > 0.4 ? "none" : "auto";   // 消えたあとのボタンは押せないように
      }
      const rad = b * Math.hypot(vw, window.innerHeight) * 0.62;
      if (holeRef.current) holeRef.current.style.clipPath = `circle(${rad}px at 50% 52%)`;
      if (stateRef.current) stateRef.current.style.opacity = String(Math.max(0, (b - 0.55) / 0.45));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={wrapRef} aria-label="hero" style={{ position: "relative", height: "340vh" }}>
      {/* 2026-12-10 組み直し：上に「文字の段」（和文の見出し→説明→二択。左端をそろえる）、
          下に「キャラの帯」（流れる英字・歩くキャラ・吹き出し）。段と帯は重ならない作りにした。
          以前は英字とキャラが画面の中央、和文が右下で、狭い幅や低い高さで重なっていた。 */}
      <div className="hero-stage" style={{ background: C.bg }}>
        {/* 文字の段 */}
        <div ref={tagRef} className="hero-copy">
          <h1 className="hero-copy__title">
            {/* 読点のあとで折れるよう、2つの塊にする（PCは1行、スマホは2行） */}
            <span>{catchPre}</span><span>{catchRest}</span>
          </h1>
          <p className="hero-copy__sub">{h.taglineSub}</p>
          {h.askOpts && (
            <div className="hero-ask">
              <span className="hero-ask__lead">{h.askLead}</span>
              <div className="hero-ask__btns">
                {h.askOpts.map((o, i) => (
                  <Link key={o} to={`/contact?stage=${i === 0 ? "open" : "renew"}`} className="hero-ask__btn">
                    {o} <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* キャラの帯：流れる英字（1色）＋歩くキャラ＋吹き出し */}
        <div className="hero-band" aria-hidden="true">
          <div ref={textRef} className="hero-band__text">WE DESIGN THE NIGHT.</div>
          <div ref={walkerRef} className="hero-band__walker">
            <div className="hero-band__bubble">
              {word}<span style={{ opacity: 0.4 }}>|</span>
              <span className="hero-band__tail" />
            </div>
            {!char3d && !charFlat ? (
              <img src="/obliger.webp" alt="" width="880" height="880"
                style={{ width: "100%", height: "auto", display: "block", animation: "heroWalkBob 0.7s ease-in-out infinite",
                  // 赤い英字の上でも輪郭が消えないよう、地の色で細い縁取り
                  filter: "drop-shadow(3px 0 0 #F2ECE4) drop-shadow(-3px 0 0 #F2ECE4) drop-shadow(0 3px 0 #F2ECE4) drop-shadow(0 -3px 0 #F2ECE4)" }} />
            ) : char3d ? (
              <img ref={frameRef} src={turnSrc(1)} alt="" width="440" height="440"
                style={{ width: "100%", height: "auto", display: "block", animation: "heroWalkBob 0.7s ease-in-out infinite" }} />
            ) : (
              <div key={wIdx} style={{ animation: "heroCharPop 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }}>
                <img src={SCROLL_CHARS[wIdx]} alt="" style={{ width: "100%", display: "block",
                  animation: "heroWalkBob 0.7s ease-in-out infinite" }} />
              </div>
            )}
          </div>
        </div>

        {/* 的（円）の窓 → 夜の写真 */}
        <div ref={holeRef} style={{ position: "absolute", inset: 0, zIndex: 4, clipPath: "circle(0px at 50% 52%)",
          background: C.darkAlt, willChange: "clip-path" }}>
          <img src="/251206-003.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: 0,
            width: "100%", height: "100%", objectFit: "cover", opacity: 0.55 }} />
          <div ref={stateRef} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff", padding: "0 24px", opacity: 0 }}>
            <p style={{ fontFamily: F.heading, fontWeight: 300, fontSize: "clamp(32px, 4.4vw, 64px)", lineHeight: 1.1 }}>We are</p>
            <p style={{ fontFamily: F.heading, fontWeight: 800, fontSize: "clamp(34px, 5.6vw, 84px)", lineHeight: 1.1,
              letterSpacing: "0.02em" }}>NIGHT TIME PRODUCERS</p>
            <p style={{ fontFamily: F.body, fontWeight: 700, fontSize: "clamp(15px, 1.2vw, 18px)", lineHeight: 2,
              marginTop: 28, maxWidth: 640, whiteSpace: "pre-line" }}>
              {h.statement || h.taglineSub}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── STRENGTH（選ばれる理由）— 2026-12-10 組み直し ──
   石川「ここがダサい。参考ページ（foodnia.co.jp/about）みたいに」。原理だけ借りる：
   ・細い罫線で欄を区切り、左に欄の名前。行は「小さな番号＋太い見出し」と「説明文」を左右に分けて、間を広く空ける
   ・写真は行ごとに付けず、角を丸くして大きさを変えて散らす。丸いシールを1つ添える
   以前は「写真と文を左右交互に3回」で、どの行も同じ重さだった。 */
const STRENGTH_PHOTOS = ["/251206-017.jpg", "/yamaneya_1255.JPG", "/251206-102.jpg"];
function StrengthSection() {
  const { t } = useLang();
  const st = t.strength;
  return (
    <section id="strength" className="stg" style={{ padding: spacing.sectionPadding + " 0" }}>
      <div className="container">
        <div className="stg__rule" />
        <div className="stg__grid">
          {/* 左：欄の名前＋大きい写真（PCは読み進める間ついてくる） */}
          <div className="stg__side">
            <Reveal>
              <h2 className="stg__label">
                <span>{st.sectionEn}</span>
                <small>{st.sectionJa}</small>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="stg__hero">
                <img src={STRENGTH_PHOTOS[0]} alt="" loading="lazy" />
              </div>
            </Reveal>
          </div>

          {/* 右：番号＋見出し ｜ 説明 */}
          <div className="stg__rows" role="list">
            {st.items.map((item, i) => (
              <Reveal key={item.num} delay={0.06 * i}>
                <div className="stg__row" role="listitem">
                  <div className="stg__head">
                    <span className="stg__num">{item.num}</span>
                    <h3 className="stg__title">{item.title}</h3>
                  </div>
                  <p className="stg__desc">{item.desc}</p>
                </div>
              </Reveal>
            ))}
            {/* 散らした小さい写真 */}
            <Reveal delay={0.1}>
              <div className="stg__photos" aria-hidden="true">
                <img src={STRENGTH_PHOTOS[1]} alt="" loading="lazy" />
                <img src={STRENGTH_PHOTOS[2]} alt="" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════ TOP PAGE ═══════ */
export default function TopPage() {
  const { t } = useLang();
  usePageMeta();
  const [loaded, setLoaded] = useState(false);
  const [introDone, setIntroDone] = useState(() => !!sessionStorage.getItem("oblige-intro"));

  // 既定（2026-12-07〜）：スクロールで英字が流れ、的の窓が開くヒーロー＋強い版の Philosophy。
  // 旧版は ?style=gunze（放射ポスター）／poster2／photo／classic、Philosophy の旧版は ?phil=old。
  const styleParam = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("style") : null;
  const useClassic = styleParam === "classic";
  const usePhoto = styleParam === "photo";
  const usePoster2 = styleParam === "poster2";
  const useScroll = !styleParam || styleParam === "scroll";
  const night = typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("bg") === "night";
  const useGunze = !useClassic;
  // ?phil=strong … スクロール版でも Philosophy を強い版（poster2 と同じ）にする
  const philStrong = typeof window !== "undefined" &&
    (new URLSearchParams(window.location.search).get("phil") === "strong" ||
     (useScroll && new URLSearchParams(window.location.search).get("phil") !== "old"));

  useEffect(() => {
    if (introDone) setTimeout(() => setLoaded(true), 100);
  }, [introDone]);

  // ?layout=3col … 参考ページ型の3段組（左右固定＋真ん中1列）の試作。ファーストビューは HeroScroll
  const threeCol = typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("layout") === "3col";
  if (threeCol) {
    const ci = new URLSearchParams(window.location.search).get("catch");
    const cand = CATCH_CANDIDATES[ci] || CATCH_CANDIDATES[1];
    return (
      <div>
        {!introDone && <Intro onComplete={() => setIntroDone(true)} />}
        <HeroScroll />
        <ThreeColTop catchText={`${cand.headlinePre}${cand.headlineAccent}${cand.headlinePost}`} />
      </div>
    );
  }

  return (
    <div>
      {!introDone && <Intro onComplete={() => setIntroDone(true)} />}

      {/* ═══════ HERO ═══════ */}
      {useScroll
        ? <HeroScroll />
        : usePhoto
        ? <HeroPhoto loaded={loaded} />
        : useGunze
        ? <HeroSectionGunze loaded={loaded} strong={usePoster2} night={usePoster2 && night} />
        : <HeroSection loaded={loaded} />}

      {/* ═══════ MARQUEE TICKER ═══════ */}
      <MarqueeBand />

      {/* ═══════ WORKS — 実績はヒーローのすぐ下へ（2026-12-10 石川の決定。本物の店の写真を早く見せる） ═══════ */}
      <WorksSection />

      {/* ═══════ PHILOSOPHY — icons first ═══════ */}
      {usePhoto ? <PhilosophyCards /> : (usePoster2 || philStrong) ? <PhilosophyStrong /> : <PhilosophySection />}

      {/* ═══════ BUSINESS — bento grid ═══════ */}
      <section id="business" style={{ padding: spacing.sectionPadding + " 0" }}>
        <div style={{ maxWidth: 1560, margin: "0 auto", padding: "0 clamp(24px, 3vw, 48px)" }}>
          <SectionHead en={t.business.sectionEn} ja={t.business.sectionJa} />

          <BusinessGrid photos={divisionPhotos} />
        </div>
      </section>

      {/* ═══════ STRENGTH — 参考ページ型（罫線・番号と見出し・説明の3列＋角丸の写真） ═══════ */}
      <StrengthSection />

      {/* ═══════ COMPANY (light surface) ═══════ */}
      <section id="company" style={{ padding: spacing.sectionPadding + " 0" }}>
        <div className="container">
          <SectionHead en={t.company.sectionEn} ja={t.company.sectionJa} />

          <Reveal delay={0.2}>
            <div style={{
              display: "grid", gridTemplateColumns: "100px 1fr",
              gap: "16px 32px", fontFamily: F.body, fontSize: 14, lineHeight: 2,
              maxWidth: 600,
            }}>
              {t.company.rows.map(([label, value], i) => (
                <div key={i} style={{ display: "contents" }}>
                  <span style={{ color: C.textDim, fontSize: 12 }}>{label}</span>
                  <span style={{ color: C.text }}>{value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════ CONTACT CTA — hive-inspired color-shift ═══════ */}
      <ContactCTA />
    </div>
  );
}
