import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { C, F, fontSize, timing } from "../../styles/design-tokens";
import { Reveal } from "./Reveal";
import { useLang } from "../../i18n/LanguageContext";

/* ═══════════════════════════════════════════════════════
   相談の帯（ページのいちばん下）— トップ・会社概要・事業ページで共通
   2026-12-10 コンサルの指摘で1つの部品にまとめた：
   ・以前は会社概要と事業ページの帯が「押せそうで押せない」状態だった
   ・帯の中に、ヘッダーと同じ言葉・同じ形の相談ボタンを置く（大＝56px）
   ・帯のどこを押しても /contact へ進む。触れると朱色に変わる
   ═══════════════════════════════════════════════════════ */
export default function ContactCTA({ desc, id = "contact" }) {
  const { t } = useLang();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const ink = hovered ? C.onAccent : C.text;
  const body = hovered ? "rgba(17,17,17,0.82)" : C.textBody;
  const line = hovered ? "rgba(17,17,17,0.45)" : "rgba(26,23,20,0.32)";

  const linkStyle = {
    display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44,
    fontFamily: F.label, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em",
    color: ink, borderBottom: `1px solid ${line}`,
    transition: `color 0.5s ease, border-color ${timing.fast}`,
  };

  // 帯全体をリンクとして扱う。中に本物の <a> があるので、外側は div（section）にしている
  return (
    <section
      id={id}
      role="link"
      tabIndex={0}
      aria-label={t.contact.heading}
      onClick={() => navigate("/contact")}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navigate("/contact"); }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "clamp(72px, 10vw, 136px) 0",
        background: hovered ? C.accent : C.bgAlt,
        position: "relative", overflow: "hidden",
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        transition: "background 0.5s ease",
        cursor: "pointer",
      }}
    >
      <div className="container" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 40,
      }}>
        <div style={{ maxWidth: 720 }}>
          <Reveal>
            <p style={{
              fontFamily: F.label, fontSize: fontSize.label, fontWeight: 600,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: hovered ? C.onAccent : C.accentText, marginBottom: 16,
              transition: "color 0.5s ease",
            }}>Contact</p>
            <h2 style={{
              fontFamily: F.heading, fontSize: "clamp(28px, 3.6vw, 52px)",
              fontWeight: 700, color: ink, lineHeight: 1.35, letterSpacing: "0.02em",
              marginBottom: 20, transition: "color 0.5s ease",
            }}>
              {t.contact.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{
              fontFamily: F.body, fontSize: fontSize.body,
              color: body, lineHeight: 1.9, whiteSpace: "pre-line",
              transition: "color 0.5s ease",
            }}>
              {desc || t.contact.desc}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link
              to="/contact"
              onClick={(e) => e.stopPropagation()}
              className="cta-main"
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 12,
                minHeight: 56, padding: "0 32px", marginTop: 28, borderRadius: 999,
                background: hovered ? "#1A1714" : C.accent,
                color: hovered ? C.white : C.onAccent,
                fontFamily: F.body, fontSize: 15, fontWeight: 700, letterSpacing: "0.06em",
                transition: "background 0.5s ease, color 0.5s ease",
              }}
            >
              {t.nav.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="13,6 19,12 13,18" />
              </svg>
            </Link>
            {t.contact.note && (
              <p style={{
                fontFamily: F.body, fontSize: 13, fontWeight: 500, lineHeight: 1.7,
                color: body, marginTop: 14, transition: "color 0.5s ease",
              }}>{t.contact.note}</p>
            )}
          </Reveal>
          <Reveal delay={0.24}>
            <div style={{ display: "flex", gap: "8px 28px", marginTop: 24, flexWrap: "wrap" }}>
              <a href="mailto:info@oblige-design.com" onClick={(e) => e.stopPropagation()} style={linkStyle}>
                info@oblige-design.com
              </a>
              <a href="https://www.instagram.com/oblige.co.ltd/" target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()} style={linkStyle}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
            </div>
          </Reveal>
        </div>

        {/* 右端の矢印（飾り）。押す場所は左のボタン */}
        <div className="hide-mobile" aria-hidden="true" style={{
          width: 56, height: 56,
          display: "flex", alignItems: "center", justifyContent: "center",
          transform: hovered ? "translate(8px, -8px)" : "none",
          transition: `transform 0.4s ${timing.easeOut}`,
        }}>
          <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke={hovered ? C.onAccent : C.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.5s ease" }}>
            <line x1="8" y1="40" x2="40" y2="8" />
            <polyline points="20,8 40,8 40,28" />
          </svg>
        </div>
      </div>
    </section>
  );
}
