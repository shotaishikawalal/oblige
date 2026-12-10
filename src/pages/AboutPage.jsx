import { C, F, fontSize, spacing } from "../styles/design-tokens";
import { Reveal } from "../components/ui/Reveal";
import { useLang } from "../i18n/LanguageContext";
import { usePageMeta } from "../hooks/usePageMeta";
import ContactCTA from "../components/ui/ContactCTA";

/* ═══════════════════════════════════════════════════════
   oblige! — About Page
   hive-inspired: clean, generous whitespace, narrative CEO message
   ═══════════════════════════════════════════════════════ */

/* ── Section heading — inline English + Japanese ── */
function SectionLabel({ en, ja }) {
  return (
    <Reveal>
      <div style={{
        display: "flex", alignItems: "baseline", gap: 16,
        marginBottom: 48,
      }}>
        <h2 style={{
          fontFamily: F.heading, fontSize: "clamp(28px, 3.5vw, 44px)",
          fontWeight: 700, color: C.text, lineHeight: 1,
          letterSpacing: "0.04em", textTransform: "uppercase",
        }}>{en}</h2>
        <span style={{
          fontFamily: F.body, fontSize: "clamp(12px, 1vw, 14px)",
          color: C.textMuted, letterSpacing: "0.06em",
        }}>— {ja}</span>
      </div>
    </Reveal>
  );
}

/* ── Page hero — minimal, text only ── */
function AboutHero({ t }) {
  return (
    <section style={{
      paddingTop: "clamp(140px, 18vw, 220px)",
      paddingBottom: "clamp(60px, 8vw, 100px)",
    }}>
      <div className="container">
        <Reveal>
          <p style={{
            fontFamily: F.label, fontSize: fontSize.label,
            letterSpacing: 4, color: C.accentText, textTransform: "uppercase",
            fontWeight: 500, marginBottom: 16,
          }}>About</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 style={{
            fontFamily: F.heading, fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 700, color: C.text, lineHeight: 1.3,
            letterSpacing: "0.02em",
          }}>
            {t.about.heroTitle}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <div style={{
            width: 40, height: 2, background: C.accent, marginTop: 32,
          }} />
        </Reveal>
      </div>
    </section>
  );
}

/* ── CEO Message ── */
function CEOMessage({ t }) {
  return (
    <section style={{ paddingBottom: spacing.sectionPadding }}>
      <div className="container">
        <SectionLabel en={t.about.message.sectionEn} ja={t.about.message.sectionJa} />

        <div className="grid-2col" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px, 6vw, 80px)",
          alignItems: "start",
        }}>
          {/* Photo */}
          <Reveal>
            <div style={{ overflow: "hidden", maxWidth: 480 }}>
              <img
                src="/ceo-kayama.jpg"
                alt="代表 香山 達也"
                style={{
                  width: "100%", height: "auto", objectFit: "cover",
                  aspectRatio: "3 / 4", objectPosition: "50% 30%",
                }}
              />
            </div>
          </Reveal>

          {/* Text */}
          <div>
            {t.about.message.paragraphs.map((para, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p style={{
                  fontFamily: F.body, fontSize: fontSize.body,
                  lineHeight: 2.0, color: C.textBody, letterSpacing: "0.02em", maxWidth: "36em",
                  marginTop: i === 0 ? 0 : 24,
                }}>
                  {para}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div style={{ marginTop: 48 }}>
                <p style={{
                  fontFamily: F.label, fontSize: 12, letterSpacing: 3,
                  color: C.textDim, textTransform: "uppercase", marginBottom: 8,
                }}>{t.about.message.ceoLabel}</p>
                <p style={{
                  fontFamily: F.heading, fontSize: "clamp(18px, 2vw, 24px)",
                  fontWeight: 600, color: C.text, letterSpacing: "0.02em",
                }}>{t.about.message.ceoName}</p>
                <p style={{
                  fontFamily: F.label, fontSize: 12, letterSpacing: 2,
                  color: C.textMuted, marginTop: 4,
                }}>{t.about.message.ceoNameEn}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Philosophy / Vision ── */
function PhilosophySection({ t }) {
  return (
    <section style={{
      padding: spacing.sectionPadding + " 0",
      background: C.dark,
    }}>
      <div className="container" style={{ textAlign: "center" }}>
        <Reveal>
          <p style={{
            fontFamily: F.label, fontSize: fontSize.label,
            letterSpacing: 4, color: C.accentLight, textTransform: "uppercase",
            fontWeight: 500, marginBottom: 20,
          }}>Philosophy</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 style={{
            fontFamily: F.heading, fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700, color: C.textLight, lineHeight: 1.6,
            letterSpacing: "0.06em", whiteSpace: "pre-line",
          }}>
            {t.about.philosophy.tagline}
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{
            width: 40, height: 2, background: C.accent,
            margin: "40px auto 40px",
          }} />
        </Reveal>

        <Reveal delay={0.25}>
          <p style={{
            fontFamily: F.body, fontSize: fontSize.body,
            lineHeight: 2.0, color: "rgba(242,236,228,0.8)",
            maxWidth: 560, margin: "0 auto",
            letterSpacing: "0.04em", whiteSpace: "pre-line",
          }}>
            {t.about.philosophy.desc}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Company Info ── */
function CompanySection({ t }) {
  const rows = t.company.rows;

  return (
    <section style={{ padding: spacing.sectionPadding + " 0" }}>
      <div className="container">
        <SectionLabel en={t.about.company.sectionEn} ja={t.about.company.sectionJa} />

        <Reveal delay={0.1}>
          <div style={{ maxWidth: 700 }}>
            {rows.map(([label, value], i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "120px 1fr",
                gap: 24, padding: "20px 0",
                borderBottom: `1px solid ${C.border}`,
              }}>
                <span style={{
                  fontFamily: F.body, fontSize: 12, color: C.textDim,
                  letterSpacing: "0.04em",
                }}>{label}</span>
                <span style={{
                  fontFamily: F.body, fontSize: 14, color: C.text,
                  lineHeight: 1.8, letterSpacing: "0.02em",
                }}>{value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}


/* ═══════ ABOUT PAGE ═══════ */
export default function AboutPage() {
  const { t } = useLang();
  usePageMeta("私たちについて", "株式会社オブライジの代表挨拶・考え方・会社概要。銀座・北新地を中心に、クラブ・ラウンジ・バーの空間設計とブランディングを手がけています。");
  return (
    <div>
      <AboutHero t={t} />
      <CEOMessage t={t} />
      <PhilosophySection t={t} />
      <CompanySection t={t} />
      <ContactCTA />
    </div>
  );
}
