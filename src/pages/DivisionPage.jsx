import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { C, F, fontSize, spacing, timing } from "../styles/design-tokens";
import { INTERIOR_WORKS } from "../data/interiorWorks";
import { divisions } from "../data/divisions";
import { Reveal } from "../components/ui/Reveal";
import { useLang } from "../i18n/LanguageContext";
import { useReveal } from "../hooks/useReveal";
import { DIVISION_MARKS } from "../components/ui/divisionMarks";
import { usePageMeta } from "../hooks/usePageMeta";
import ContactCTA from "../components/ui/ContactCTA";

/* ═══════════════════════════════════════════════════════
   oblige! — Division Page (White-first + Photo-driven)
   ═══════════════════════════════════════════════════════ */

/* Hero photos per division (251206=ラウンジ, yamaneya=バー) */
const heroPhotos = {
  "real-estate":     "/251206-051.jpg",
  "interior-design": "/251206-003.jpg",
  "food-beverage":   "/yamaneya_1642.jpg",
  marketing:         "/yamaneya_1229.JPG",
  branding:          "/251206-017.jpg",
};

/* Overview section side photos (different from hero) */
const overviewPhotos = {
  "real-estate":     "/251206-029.jpg",
  "interior-design": "/251206-102.jpg",
  "food-beverage":   "/yamaneya_1229.JPG",
  marketing:         "/yamaneya_1151.JPG",
  branding:          "/251206-098.jpg",
};

/* ── SECTION LABEL — unified style ── */
function SectionHead({ en, ja, light = false }) {
  return (
    <Reveal>
      <div style={{
        display: "flex", alignItems: "baseline", gap: 16,
        marginBottom: 48,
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

export default function DivisionPage() {
  const { t } = useLang();
  const { id } = useParams();
  const div = divisions.find(d => d.path === `/${id}`);
  usePageMeta(div ? `${div.nameJa}（${div.nameEn}）` : "ページが見つかりません", div?.description);

  if (!div) return (
    <div style={{
      padding: "200px 24px", textAlign: "center",
      background: C.bg, color: C.text, minHeight: "100vh",
    }}>
      <p style={{ fontFamily: F.heading, fontSize: fontSize.section }}>
        Page Not Found
      </p>
    </div>
  );

  const tDiv = t.divisions[div.id] || {};

  return (
    <div style={{ background: C.bg }}>

      {/* ═══════ HERO〜OVERVIEW（2026-12-08 組み直し）═══════
          写真を画面いっぱいに敷き、英語の事業名を大きく（ジャンプ率を上げて迫力を出す）。
          下の端は曲線で地の色へつなぐ。動きは「読み込みで一度」と「スクロールに合わせる」だけ。 */}
      <DivisionHero key={div.id} div={div} tDiv={tDiv} t={t} />

      {/* スマホだけ：セクションへ飛ぶ札（PCはヒーローの右下に置く） */}
      <nav className="division-anchor-nav dv-mobile-only" style={{
        padding: "28px 0",
        borderBottom: `1px solid ${C.border}`,
      }}>
        <div className="container anchor-nav" style={{
          display: "flex", alignItems: "center", gap: "clamp(24px, 4vw, 48px)",
          flexWrap: "wrap",
        }}>
          {anchorItems(t).map((item) => (
            <button
              key={item.anchor}
              className="anchor-arrow"
              onClick={() => jumpTo(item.anchor)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                fontFamily: F.heading, fontSize: "clamp(13px, 1.1vw, 15px)",
                fontWeight: 500, color: C.text, letterSpacing: "0.02em",
                cursor: "pointer", padding: 0,
              }}
            >
              <span className="arrow-circle" style={{
                width: 28, height: 28, borderRadius: "50%",
                background: C.accent,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={C.white} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="6" y1="1" x2="6" y2="11" />
                  <polyline points="2,7 6,11 10,7" />
                </svg>
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <DivisionOverview key={`ov-${div.id}`} div={div} tDiv={tDiv} t={t} />

      {/* ═══════ TAIHO SEIKA — Food & Beverage exclusive launch showcase ═══════ */}
      {div.id === "food-beverage" && <TaihoSeikaShowcase />}

      {/* ═══════ INTERIOR — Featured projects (Club Shuki / Collectons Bar) ═══════ */}
      {div.id === "interior-design" && <InteriorWorksShowcase />}

      {/* ═══════ STRENGTHS（2026-12-08 見やすく）═══════
          ・強みは順番ではないので番号を外し、「流れ」と見分けがつくようにした
          ・説明文は13pxの薄いグレー → 15pxの濃い色に。見出しは20px
          ・押せないものに浮き上がる動きは付けない（押せるように見えるため） */}
      <section id="sec-strengths" style={{ padding: spacing.sectionPadding + " 0", background: C.bgAlt }}>
        <div className="container">
          <SectionHead en={t.division.sections.strengths.en} ja={t.division.sections.strengths.ja} />
          <div className="strength-list" style={{
            display: "grid", gridTemplateColumns: "repeat(2, 1fr)",
            columnGap: "clamp(32px, 5vw, 80px)", rowGap: "clamp(32px, 4vw, 48px)",
          }}>
            {(tDiv.strengths || div.strengths).map((s, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div style={{ borderTop: `2px solid ${C.text}`, paddingTop: 20, height: "100%" }}>
                  <h3 style={{
                    fontFamily: F.heading, fontSize: "clamp(18px, 1.6vw, 22px)", fontWeight: 700,
                    color: C.text, lineHeight: 1.5, letterSpacing: "0.02em",
                    display: "flex", alignItems: "baseline", gap: 12,
                  }}>
                    <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: C.accent,
                      flexShrink: 0, transform: "translateY(-3px)" }} />
                    {s.title}
                  </h3>
                  <p style={{
                    fontFamily: F.body, fontSize: 15, lineHeight: 1.9, marginTop: 10,
                    color: "#4A453E", paddingLeft: 20,
                  }}>
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FLOW（2026-12-08 見やすく）═══════
          ・番号を丸に入れて線でつなぎ、順番が目で追えるようにした（スマホは縦に並ぶ）
          ・説明文は11〜13px → 15px */}
      <section id="sec-flow" style={{ padding: spacing.sectionPadding + " 0", background: C.bg }}>
        <div className="container">
          <SectionHead en={t.division.sections.flow.en} ja={t.division.sections.flow.ja} />
          <div className="flow-steps" role="list" style={{ "--n": (tDiv.process || div.process).length }}>
            {(tDiv.process || div.process).map((p, i) => (
              <Reveal key={i} delay={0.06 + i * 0.06}>
                <div className="flow-step" role="listitem">
                  <span className="flow-num" aria-hidden="true">{p.step}</span>
                  <p style={{
                    fontFamily: F.label, fontSize: 12, fontWeight: 700, letterSpacing: "0.18em",
                    color: C.accentText, textTransform: "uppercase",
                  }}>Step {p.step}</p>
                  <h3 style={{
                    fontFamily: F.heading, fontSize: "clamp(17px, 1.4vw, 19px)", fontWeight: 700,
                    color: C.text, lineHeight: 1.5, marginTop: 6, letterSpacing: "0.02em",
                  }}>
                    {p.title}
                  </h3>
                  <p style={{
                    fontFamily: F.body, fontSize: 15, lineHeight: 1.9, marginTop: 8, color: "#4A453E",
                  }}>
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FAQ (light surface) ═══════ */}
      <section id="sec-faq" style={{ padding: spacing.sectionPadding + " 0", background: C.bgAlt }}>
        <div className="container-narrow">
          <SectionHead en={t.division.sections.faq.en} ja={t.division.sections.faq.ja} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            {(tDiv.faq || div.faq).map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 関連事業セクションは 12/08 打合せで外した */}

      {/* ═══════ CTA — hive-inspired color-shift ═══════ */}
      <ContactCTA desc={t.division.cta.desc} />
    </div>
  );
}

/* ── CTA — hive-inspired hover color shift ── */
/* ═══════ HERO〜OVERVIEW の部品（2026-12-08）═══════ */
const anchorItems = (t) => [
  { label: t.division.anchorNav.overview, anchor: "sec-overview" },
  { label: t.division.anchorNav.strengths, anchor: "sec-strengths" },
  { label: t.division.anchorNav.flow, anchor: "sec-flow" },
  { label: t.division.anchorNav.faq, anchor: "sec-faq" },
];
const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/* 概要文の1文目を大きな見出しに、残りを本文に分ける（日・英・中） */
function splitLead(text = "") {
  const m = text.match(/^(.+?[。．.!?！？])\s*([\s\S]*)$/);
  if (!m) return [text, ""];
  let lead = m[1];
  if (lead.length > 12) lead = lead.replace(/([、，])/, "$1\n");
  return [lead, m[2]];
}

function DivisionHero({ div, tDiv, t }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  /* スクロールの進み具合 --p（0〜1）と、窓の開き --o（0〜1）／残り --r を CSS に渡す。
     画面に貼りついたまま、アーチの窓が画面いっぱいまで開く */
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 40);
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce) return () => clearTimeout(id);
    let raf = 0;
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - window.innerHeight);
        const p = Math.min(1, Math.max(0, -r.top / span));
        const o = ease(Math.min(1, p / 0.75));
        el.style.setProperty("--p", p.toFixed(4));
        el.style.setProperty("--o", o.toFixed(4));
        el.style.setProperty("--r", (1 - o).toFixed(4));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      clearTimeout(id); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const words = div.nameEn.split(" ");
  const ring = `OBLIGE · ${div.nameEn.toUpperCase()} · GINZA & KITASHINCHI · `;

  return (
    <section ref={ref} className={`dv-hero${ready ? " is-ready" : ""}`}>
      <div className="dv-stage">
        {/* 写真：はじめはアーチ形の窓。スクロールで画面いっぱいに開き、寄りから引きへ */}
        <div className="dv-hero__photo" aria-hidden="true">
          <div className="dv-hero__zoom">
            <img src={heroPhotos[div.id] || "/251206-003.jpg"} alt="" />
          </div>
          <div className="dv-hero__shade" />
        </div>

        {/* 右：事業マークを、回る英字の輪で囲む（スクロールに合わせて回る） */}
        <div className="dv-badge" aria-hidden="true">
          <svg className="dv-badge__ring" viewBox="0 0 200 200">
            <defs>
              <path id={`dv-ring-${div.id}`} d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text fill="rgba(255,255,255,0.88)" fontSize="13.2" fontWeight="600" letterSpacing="3.1"
                  style={{ fontFamily: "var(--f-label)" }}>
              <textPath href={`#dv-ring-${div.id}`} textLength="510">{ring}</textPath>
            </text>
          </svg>
          <div className="dv-badge__core">
            <svg viewBox="0 0 24 24" fill="#fff" width="46%" height="46%"
                 dangerouslySetInnerHTML={{ __html: DIVISION_MARKS[div.id] || "" }} />
          </div>
        </div>

        <div className="container dv-hero__inner">
          <p className="dv-hero__meta">
            <b>{div.number}</b><i />{tDiv.nameJa || div.nameJa}
          </p>
          <h1 className="dv-hero__title">
            {words.map((w, i) => (
              <span key={w} className="dv-line">
                <span style={{ transitionDelay: `${0.1 + i * 0.12}s` }}>
                  {w}{i === words.length - 1 && <em className="dv-dot">.</em>}
                </span>
              </span>
            ))}
          </h1>
          <p className="dv-hero__tag">{tDiv.tagline || div.tagline}</p>
        </div>

        {/* PC：右下にセクションへ飛ぶ札 */}
        <nav className="dv-hero__nav" aria-label="このページの目次">
          {anchorItems(t).map((item) => (
            <button key={item.anchor} onClick={() => jumpTo(item.anchor)}>{item.label}</button>
          ))}
        </nav>

        <p className="dv-hero__scroll" aria-hidden="true">Scroll<i /></p>

        <svg className="dv-hero__curve" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,0 Q720,96 1440,0 L1440,80 L0,80 Z" fill={C.bg} />
        </svg>
      </div>
    </section>
  );
}

/* 概要の大見出し：読む速さに合わせて、薄い字が1字ずつ濃くなる */
function FillText({ text }) {
  const ref = useRef(null);
  const chars = Array.from(text);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setN(chars.length), 0);
      return () => clearTimeout(id);
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const prog = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.42)));
        setN(Math.round(prog * chars.length));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, [chars.length]);
  return (
    <h2 ref={ref} className="dv-ov__lead" aria-label={text}>
      {chars.map((c, i) =>
        c === "\n" ? <br key={i} /> :
        <span key={i} aria-hidden="true" className={i < n ? "is-on" : undefined}>{c}</span>
      )}
    </h2>
  );
}

function DivisionOverview({ div, tDiv, t }) {
  const [lead, body] = splitLead(tDiv.description || div.description);
  const [ref, vis] = useReveal(0.2);
  return (
    <section id="sec-overview" className="dv-ov">
      <div className="container dv-ov__grid">
        <div>
          <Reveal>
            <p className="dv-ov__label">
              <b>{t.division.sections.overview.en}</b>— {t.division.sections.overview.ja}
            </p>
          </Reveal>
          <FillText text={lead} />
          {body && (
            <Reveal delay={0.16}>
              <p className="dv-ov__body">{body}</p>
            </Reveal>
          )}
        </div>
        {/* 見え始めの判定は外側の枠で取る（写真そのものは切り抜いて隠しているため） */}
        <div ref={ref}>
          <figure className={`dv-ov__photo${vis ? " is-in" : ""}`}>
            <img src={overviewPhotos[div.id] || "/251206-003.jpg"} alt={tDiv.nameJa || div.nameJa} loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}


/* ── TAIHO SEIKA — Cinematic editorial showcase ── */
function TaihoSeikaShowcase() {
  const { t, lang } = useLang();
  const [hovered, setHovered] = useState(false);
  const p = t.partnership;
  const work = {
    nameEn: p.titleEn,
    nameJa: p.titleSubJa,
    category: p.category,
    location: p.location,
    locationJa: p.dataValues.location,
    type: p.dataValues.type,
    release: p.dataValues.release,
    scope: p.scope,
    tagline: p.tagline,
    description: p.description,
    link: "https://taiho-seika.com/",
    linkLabel: "taiho-seika.com",
    linkType: "web",
    image: "/taiho-seika-package.png",
    logo: "/taiho-seika-logo.png",
  };

  return (
    <section style={{
      padding: "clamp(80px, 12vw, 160px) 0",
      background: C.bg,
      position: "relative", overflow: "hidden",
      borderTop: `2px solid ${C.accent}`,
    }}>
      {/* Giant backdrop type */}
      <span aria-hidden style={{
        position: "absolute", top: "clamp(40px, 6vw, 80px)", left: "-2vw",
        fontFamily: F.display,
        fontSize: "clamp(140px, 22vw, 340px)",
        fontWeight: 700, color: "rgba(26,23,20,0.04)", lineHeight: 0.85,
        letterSpacing: "-0.04em", userSelect: "none", pointerEvents: "none",
        whiteSpace: "nowrap", textTransform: "uppercase",
      }}>
        {work.nameEn}
      </span>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Section eyebrow header */}
        <Reveal>
          <p style={{
            fontFamily: F.label, fontSize: 12, fontWeight: 500,
            letterSpacing: 4, textTransform: "uppercase",
            color: C.accentText, marginBottom: 14,
          }}>
            {p.eyebrow}
          </p>
        </Reveal>

        {/* Meta strip */}
        <Reveal delay={0.05}>
          <div style={{
            display: "flex", alignItems: "center", gap: 20,
            marginBottom: 28, flexWrap: "wrap",
          }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              fontFamily: F.label, fontSize: 12, fontWeight: 500,
              letterSpacing: 3, textTransform: "uppercase",
              color: C.accentText,
              padding: "6px 14px",
              border: `1px solid ${C.accent}`,
              borderRadius: 20,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: C.accent,
                boxShadow: `0 0 8px ${C.accent}`,
              }} />
              {p.comingBadge}
            </span>
            <span style={{
              fontFamily: F.label, fontSize: 12, fontWeight: 500,
              letterSpacing: 3, textTransform: "uppercase",
              color: C.textMuted,
            }}>
              {work.category}
            </span>
            <span style={{
              flex: 1, height: 1, background: C.border,
              minWidth: 40,
            }} />
            <span style={{
              fontFamily: F.mono, fontSize: 12, fontWeight: 500,
              letterSpacing: "0.2em", color: C.textDim,
            }}>
              {work.release} · {work.scope}
            </span>
          </div>
        </Reveal>

        {/* Title */}
        <Reveal delay={0.08}>
          <h2 style={{
            fontFamily: F.heading,
            fontSize: "clamp(40px, 6.5vw, 88px)",
            fontWeight: 700, color: C.text, lineHeight: 0.95,
            letterSpacing: "-0.01em", textTransform: "uppercase",
            marginBottom: 16,
          }}>
            {work.nameEn}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p style={{
            fontFamily: F.body, fontSize: "clamp(15px, 1.3vw, 18px)",
            fontWeight: 500, color: C.text, letterSpacing: "0.04em",
            marginBottom: 48,
          }}>
            {work.nameJa}
          </p>
        </Reveal>

        {/* Hero image — cinematic package */}
        <Reveal delay={0.12}>
          <a
            href={work.link}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              display: "block", position: "relative",
              width: "100%",
              aspectRatio: "16 / 10",
              overflow: "hidden",
              background: C.white,
              cursor: "pointer",
              marginBottom: "clamp(40px, 5vw, 72px)",
              border: `1px solid ${C.border}`,
            }}
          >
            <img
              src={work.image}
              alt="大宝青果 パッケージデザイン"
              style={{
                width: "100%", height: "100%", objectFit: "contain",
                padding: "clamp(24px, 4vw, 56px)",
                transform: hovered ? "scale(1.04)" : "scale(1)",
                transition: `transform 1.2s ${timing.easeOut}`,
              }}
            />
            {/* Corner label */}
            <div style={{
              position: "absolute", top: 0, left: 0,
              padding: "20px 24px",
              display: "flex", alignItems: "center", gap: 10,
              fontFamily: F.mono, fontSize: 12, fontWeight: 500,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: C.text,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: C.accent,
                boxShadow: `0 0 8px ${C.accent}`,
              }} />
              {work.location}
            </div>
            {/* Hover hint */}
            <div style={{
              position: "absolute", bottom: 24, right: 24,
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "14px 20px",
              background: hovered ? C.accent : "rgba(255,255,255,0.95)",
              color: hovered ? C.white : C.text,
              fontFamily: F.label, fontSize: 12, fontWeight: 600,
              letterSpacing: 3, textTransform: "uppercase",
              transition: `all ${timing.fast}`,
              transform: hovered ? "translate(-4px, -4px)" : "none",
              border: `1px solid ${hovered ? C.accent : C.border}`,
            }}>
              <PlatformIcon type={work.linkType} size={14} />
              {work.linkLabel}
              <span style={{ fontSize: 14 }}>↗</span>
            </div>
          </a>
        </Reveal>

        {/* Data + narrative row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "clamp(40px, 5vw, 80px)",
          marginBottom: "clamp(40px, 5vw, 72px)",
        }} className="grid-2col">
          {/* Left — data */}
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { k: p.dataLabels.location, v: work.locationJa },
                { k: p.dataLabels.type, v: work.type },
                { k: p.dataLabels.release, v: work.release },
                { k: p.dataLabels.scope, v: work.scope },
              ].map(({ k, v }) => (
                <div key={k} style={{
                  paddingBottom: 12,
                  borderBottom: `1px solid ${C.border}`,
                }}>
                  <p style={{
                    fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                    letterSpacing: "0.24em", textTransform: "uppercase",
                    color: C.accentText, marginBottom: 6,
                  }}>
                    / {k}
                  </p>
                  <p style={{
                    fontFamily: F.body, fontSize: 14,
                    color: C.text, letterSpacing: "0.02em",
                    lineHeight: 1.6,
                  }}>
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — narrative */}
          <div>
            <Reveal delay={0.15}>
              <p style={{
                fontFamily: F.body, fontSize: "clamp(18px, 1.6vw, 24px)",
                fontWeight: 500, color: C.text, lineHeight: 1.7,
                letterSpacing: "0.02em", marginBottom: 32,
              }}>
                {lang === "en" ? `“${work.tagline}”` : `「${work.tagline}」`}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p style={{
                fontFamily: F.body, fontSize: fontSize.body,
                color: C.textBody, lineHeight: 1.9, maxWidth: "38em",
              }}>
                {work.description}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Logo lockup */}
        <Reveal delay={0.1}>
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: 12,
              marginBottom: 20,
            }}>
              <span style={{
                fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                letterSpacing: "0.24em", textTransform: "uppercase",
                color: C.accentText,
              }}>
                {p.brandIdentity}
              </span>
              <span style={{ flex: 1, height: 1, background: C.border }} />
              <span style={{
                fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                letterSpacing: "0.2em", color: C.textDim,
              }}>
                {p.logoNote}
              </span>
            </div>
            <div style={{
              background: C.white,
              border: `1px solid ${C.border}`,
              padding: "clamp(40px, 6vw, 72px)",
              display: "flex", alignItems: "center", justifyContent: "center",
              minHeight: 180,
            }}>
              <img
                src={work.logo}
                alt="大宝青果 ロゴ"
                style={{
                  width: "100%", maxWidth: 420, height: "auto",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Platform icons for external links ── */
function PlatformIcon({ type, size = 16, color = "currentColor" }) {
  if (type === "instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  // web / globe
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

/* ── INTERIOR WORKS — Cinematic editorial showcase ── */

function InteriorWorksShowcase() {
  const { t } = useLang();
  return (
    <section style={{
      padding: "clamp(80px, 12vw, 160px) 0 0",
      background: C.bg,
      position: "relative", overflow: "hidden",
    }}>
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: 2, background: C.accent,
      }} />

      {/* Header */}
      <div className="container" style={{
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        gap: 32, flexWrap: "wrap", marginBottom: "clamp(48px, 6vw, 88px)",
      }}>
        <div>
          <Reveal>
            <p style={{
              fontFamily: F.label, fontSize: 12, fontWeight: 500,
              letterSpacing: 4, textTransform: "uppercase",
              color: C.accentText, marginBottom: 14,
            }}>
              ● Selected Projects
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 style={{
              fontFamily: F.heading,
              fontSize: "clamp(40px, 7vw, 96px)",
              fontWeight: 700, color: C.text, lineHeight: 0.95,
              letterSpacing: "-0.01em", textTransform: "uppercase",
            }}>
              Works<span style={{ color: C.accent }}>.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p style={{
              fontFamily: F.body, fontSize: "clamp(15px, 1vw, 15px)",
              color: C.textMuted, letterSpacing: "0.06em",
              marginTop: 16,
            }}>
              {t.works.lead}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div style={{
            fontFamily: F.mono, fontSize: 12, fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: C.textDim, textAlign: "right",
            lineHeight: 1.8,
          }}>
            <div>{String(INTERIOR_WORKS.length).padStart(2, "0")} Works</div>
            <div style={{ color: C.textMuted }}>Scroll ↓</div>
          </div>
        </Reveal>
      </div>

      {/* Works */}
      <div>
        {INTERIOR_WORKS.map((work, i) => (
          <InteriorWorkSpread key={work.id} work={work} index={i} />
        ))}
      </div>
    </section>
  );
}

function InteriorWorkSpread({ work: work0, index }) {
  const { lang } = useLang();
  const work = { ...work0, ...(work0[lang] || {}) };   // 英語・中国語の文で上書き
  const [hovered, setHovered] = useState(false);
  const [zoom, setZoom] = useState(null);           // 拡大中の写真の番号（null＝閉じている）
  const num = String(index + 1).padStart(2, "0");
  const allImages = [work.image, ...(work.subImages || [])];

  return (
    <article style={{
      padding: "clamp(80px, 10vw, 160px) 0",
      position: "relative",
      borderTop: index > 0 ? `1px solid ${C.border}` : "none",
    }}>
      {/* Giant backdrop type */}
      <span aria-hidden style={{
        position: "absolute", top: "clamp(40px, 6vw, 80px)", left: "-2vw",
        fontFamily: F.display,
        fontSize: "clamp(140px, 22vw, 340px)",
        fontWeight: 700, color: "rgba(26,23,20,0.04)", lineHeight: 0.85,
        letterSpacing: "-0.04em", userSelect: "none", pointerEvents: "none",
        whiteSpace: "nowrap", textTransform: "uppercase",
      }}>
        {work.nameEn}
      </span>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Meta strip */}
        <Reveal>
          <div style={{
            display: "flex", alignItems: "center", gap: 20,
            marginBottom: 28, flexWrap: "wrap",
          }}>
            <span style={{
              fontFamily: F.display, fontSize: 14, fontWeight: 600,
              letterSpacing: "0.12em", color: C.accentText,
            }}>
              — {num}
            </span>
            <span style={{
              fontFamily: F.label, fontSize: 12, fontWeight: 500,
              letterSpacing: 3, textTransform: "uppercase",
              color: C.textMuted,
            }}>
              {work.category}
            </span>
            <span style={{
              flex: 1, height: 1, background: C.border,
              minWidth: 40,
            }} />
            <span style={{
              fontFamily: F.mono, fontSize: 12, fontWeight: 500,
              letterSpacing: "0.2em", color: C.textDim,
            }}>
              {work.year} · {work.scope}
            </span>
          </div>
        </Reveal>

        {/* Title */}
        <Reveal delay={0.05}>
          <h3 style={{
            fontFamily: F.heading,
            fontSize: "clamp(40px, 6.5vw, 88px)",
            fontWeight: 700, color: C.text, lineHeight: 0.95,
            letterSpacing: "-0.01em", textTransform: "uppercase",
            marginBottom: 16,
          }}>
            {work.nameEn}
          </h3>
        </Reveal>
        <Reveal delay={0.08}>
          <p style={{
            fontFamily: F.body, fontSize: "clamp(15px, 1.3vw, 18px)",
            fontWeight: 500, color: C.text, letterSpacing: "0.04em",
            marginBottom: 48,
          }}>
            {work.nameJa}
          </p>
        </Reveal>

        {/* Hero image — tall cinematic（クリックで拡大。右下の札だけが外部リンク） */}
        <Reveal delay={0.12}>
          <div
            role="button"
            tabIndex={0}
            aria-label={`${work.nameJa}の写真を拡大`}
            onClick={() => setZoom(0)}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setZoom(0); } }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              display: "block", position: "relative",
              width: "100%",
              aspectRatio: "16 / 10",
              overflow: "hidden",
              background: C.surface,
              cursor: "zoom-in",
              marginBottom: "clamp(40px, 5vw, 72px)",
            }}
          >
            <img
              src={work.image}
              alt={work.nameJa}
              style={{
                width: "100%", height: "100%", objectFit: "cover",
                transform: hovered ? "scale(1.06)" : "scale(1)",
                transition: `transform 1.2s ${timing.easeOut}`,
              }}
            />
            {/* Corner label */}
            <div style={{
              position: "absolute", top: 0, left: 0,
              padding: "20px 24px",
              display: "flex", alignItems: "center", gap: 10,
              fontFamily: F.mono, fontSize: 12, fontWeight: 500,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: C.white,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: C.accent,
                boxShadow: `0 0 8px ${C.accent}`,
              }} />
              {work.location}
            </div>
            {/* 外部リンクの札 */}
            <a
              href={work.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                position: "absolute", bottom: 24, right: 24,
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "14px 20px",
                background: hovered ? C.accent : "rgba(255,255,255,0.95)",
                color: hovered ? C.white : C.text,
                fontFamily: F.label, fontSize: 12, fontWeight: 600,
                letterSpacing: 3, textTransform: "uppercase",
                transition: `all ${timing.fast}`,
                transform: hovered ? "translate(-4px, -4px)" : "none",
                cursor: "pointer", textDecoration: "none",
              }}>
              <PlatformIcon type={work.linkType} size={14} />
              {work.linkLabel}
              <span style={{ fontSize: 14 }}>↗</span>
            </a>
          </div>
        </Reveal>

        {/* Data + narrative row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "clamp(40px, 5vw, 80px)",
          marginBottom: "clamp(40px, 5vw, 72px)",
        }} className="grid-2col">
          {/* Left — data */}
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { k: "Location", v: work.locationJa },
                { k: "Type", v: work.category },
                { k: "Completed", v: work.year },
                { k: "Scope", v: work.scope },
              ].map(({ k, v }) => (
                <div key={k} style={{
                  paddingBottom: 12,
                  borderBottom: `1px solid ${C.border}`,
                }}>
                  <p style={{
                    fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                    letterSpacing: "0.24em", textTransform: "uppercase",
                    color: C.accentText, marginBottom: 6,
                  }}>
                    / {k}
                  </p>
                  <p style={{
                    fontFamily: F.body, fontSize: 14,
                    color: C.text, letterSpacing: "0.02em",
                    lineHeight: 1.6,
                  }}>
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — narrative */}
          <div>
            <Reveal delay={0.15}>
              <p style={{
                fontFamily: F.body, fontSize: "clamp(18px, 1.6vw, 24px)",
                fontWeight: 500, color: C.text, lineHeight: 1.7,
                letterSpacing: "0.02em", marginBottom: 32,
              }}>
                {lang === "en" ? `“${work.tagline}”` : `「${work.tagline}」`}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p style={{
                fontFamily: F.body, fontSize: fontSize.body,
                color: C.textBody, lineHeight: 1.9, maxWidth: "38em",
              }}>
                {work.description}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal scrolling gallery */}
        {work.subImages && work.subImages.length > 0 && (
          <Reveal delay={0.1}>
            <div>
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                marginBottom: 20,
              }}>
                <span style={{
                  fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                  letterSpacing: "0.24em", textTransform: "uppercase",
                  color: C.accentText,
                }}>
                  / Gallery
                </span>
                <span style={{ flex: 1, height: 1, background: C.border }} />
                <span style={{
                  fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                  letterSpacing: "0.2em", color: C.textDim,
                }}>
                  {String(work.subImages.length).padStart(2, "0")} IMAGES · SCROLL →
                </span>
              </div>
              <div
                className="works-gallery"
                style={{
                  display: "flex", gap: 16, overflowX: "auto",
                  scrollSnapType: "x mandatory",
                  paddingBottom: 20,
                  scrollbarWidth: "thin",
                }}
              >
                {work.subImages.map((src, i) => (
                  <button type="button" key={i} onClick={() => setZoom(i + 1)} aria-label={`${work.nameJa}の写真${i + 1}を拡大`} style={{
                    display: "block", padding: 0, border: "none", cursor: "zoom-in",
                    flex: "0 0 clamp(260px, 32vw, 420px)",
                    aspectRatio: "3 / 4",
                    overflow: "hidden",
                    background: C.surface,
                    scrollSnapAlign: "start",
                    position: "relative",
                  }}>
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      style={{
                        width: "100%", height: "100%", objectFit: "cover",
                        transition: `transform 0.8s ${timing.easeOut}`,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.06)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                    />
                    <span style={{
                      position: "absolute", bottom: 12, left: 12,
                      fontFamily: F.mono, fontSize: 12, fontWeight: 500,
                      letterSpacing: "0.2em", color: C.white,
                      background: "rgba(26,23,20,0.55)", backdropFilter: "blur(6px)",
                      padding: "3px 8px",
                    }}>
                      {num}·{String(i + 1).padStart(2, "0")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
      {zoom !== null && (
        <Lightbox images={allImages} index={zoom} alt={work.nameJa} onIndex={setZoom} onClose={() => setZoom(null)} />
      )}
    </article>
  );
}

/* ── 写真の拡大表示（12/08打合せ：Worksの写真はクリックで拡大）
   Esc・背景クリックで閉じる、← → で前後、スマホは左右の矢印ボタン ── */
function Lightbox({ images, index, alt, onIndex, onClose }) {
  const n = images.length;
  const go = (d) => onIndex((index + d + n) % n);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [index, n, onClose, onIndex]);
  const btn = {
    position: "absolute", width: 48, height: 48, borderRadius: "50%",
    background: "rgba(255,255,255,0.12)", color: C.white, border: "1px solid rgba(255,255,255,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
    fontSize: 22, lineHeight: 1,
  };
  return (
    <div role="dialog" aria-modal="true" aria-label={`${alt}の写真`} onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 1000, background: "rgba(20,17,15,0.92)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "clamp(16px, 4vw, 64px)",
    }}>
      <img src={images[index]} alt={alt} onClick={e => e.stopPropagation()} style={{
        maxWidth: "100%", maxHeight: "100%", objectFit: "contain", boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
      }} />
      <button type="button" aria-label="閉じる" onClick={onClose} style={{ ...btn, top: 16, right: 16 }}>×</button>
      {n > 1 && (<>
        <button type="button" aria-label="前の写真" onClick={e => { e.stopPropagation(); go(-1); }} style={{ ...btn, left: 12, top: "50%", transform: "translateY(-50%)" }}>‹</button>
        <button type="button" aria-label="次の写真" onClick={e => { e.stopPropagation(); go(1); }} style={{ ...btn, right: 12, top: "50%", transform: "translateY(-50%)" }}>›</button>
        <span style={{
          position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)",
          fontFamily: F.mono, fontSize: 12, letterSpacing: "0.2em", color: "rgba(255,255,255,0.7)",
        }}>{String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
      </>)}
    </div>
  );
}

/* ── FAQ Accordion ── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${C.border}` }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", padding: "24px 0", display: "flex",
          justifyContent: "space-between", alignItems: "center", textAlign: "left",
          cursor: "pointer",
        }}
      >
        <span style={{
          fontFamily: F.body, fontSize: 16, fontWeight: 500, lineHeight: 1.6,
          color: C.text,
        }}>{q}</span>
        <span style={{
          fontFamily: F.display, fontSize: 20, color: C.accent,
          fontWeight: 500,
          transform: open ? "rotate(45deg)" : "none",
          transition: `transform ${timing.fast}`,
          flexShrink: 0, marginLeft: 16,
        }}>+</span>
      </button>
      <div style={{
        maxHeight: open ? 320 : 0, overflow: "hidden",
        transition: `max-height ${timing.normal} ease`,
      }}>
        <p style={{
          fontFamily: F.body, fontSize: 15, lineHeight: 1.9,
          color: C.textBody, paddingBottom: 24, maxWidth: "40em",
        }}>
          {a}
        </p>
      </div>
    </div>
  );
}
