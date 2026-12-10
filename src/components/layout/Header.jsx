import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { C, F, timing } from "../../styles/design-tokens";
import { useLang } from "../../i18n/LanguageContext";

const navLinkDefs = [
  { key: "business", path: "/#business", subJa: "事業内容" },
  { key: "about", path: "/about", subJa: "私たちについて" },
  { key: "company", path: "/#company", subJa: "会社情報" },
  // 「お問い合わせ」は外した（2026-12-10 石川：隣に「無料で相談する」のボタンがあり、同じ行き先が2つ並ぶため）
];

const langOptions = [
  { code: "ja", label: "JA" },
  { code: "en", label: "EN" },
  { code: "zh", label: "ZH" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isTop = location.pathname === "/";
  const { lang, setLang, t } = useLang();

  const navLinks = navLinkDefs.map(d => ({ label: t.nav[d.key], path: d.path, subJa: d.subJa }));

  // 事業ページの暗い写真の上にいる間は、ヘッダーを透明にして白い字にする（2026-12-08）
  const [onDark, setOnDark] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const hero = document.querySelector(".dv-hero");
      setOnDark(!!hero && hero.getBoundingClientRect().bottom > 96);
    };
    const id = setTimeout(onScroll, 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(id); window.removeEventListener("scroll", onScroll); };
  }, [location.pathname]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMenuOpen(false));
    return () => cancelAnimationFrame(id);
  }, [location]);

  const handleNavClick = (e, path) => {
    if (path.startsWith("/#") && isTop) {
      e.preventDefault();
      const id = path.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Cream-based hero — header always uses dark text on translucent cream
  const dark = onDark && !menuOpen;
  const headerBg = dark ? "transparent" : scrolled ? "rgba(242,236,228,0.92)" : "rgba(242,236,228,0.6)";
  const borderBottom = scrolled && !dark ? `1px solid ${C.border}` : "1px solid transparent";
  const ink = dark ? "#FFFFFF" : C.text;
  const inkSub = dark ? "rgba(255,255,255,0.72)" : C.textMuted;
  const navColor = inkSub;
  const navHover = C.accent;

  return (
    <>
      <header className="site-header" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: headerBg,
        backdropFilter: scrolled && !dark ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled && !dark ? "blur(16px)" : "none",
        borderBottom,
        transition: `all ${timing.normal} ease`,
        padding: "0 clamp(24px, 3vw, 48px)",
      }}>
        <div style={{
          maxWidth: 1480, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 72,
        }}>
          {/* Logo + tagline */}
          <Link to="/" aria-label="oblige home" style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img
              src="/logo.svg"
              alt="oblige!"
              className="site-logo"
              style={{
                display: "block",
                width: 96,
                height: "auto",
              }}
            />
            <span className="hide-mobile" style={{
              fontFamily: F.label, fontSize: 11, fontWeight: 600,
              letterSpacing: "0.14em", color: inkSub,
              textTransform: "uppercase", lineHeight: 1.4,
              borderLeft: `1px solid ${dark ? "rgba(255,255,255,0.2)" : C.border}`,
              paddingLeft: 16,
            }}>
              WE DESIGN<br/>THE NIGHT.
            </span>
          </Link>

          {/* Desktop Nav — stacked EN + JA */}
          <nav className="nav-wide" style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {navLinks.map(l => (
              <Link
                key={l.path}
                to={l.path}
                onClick={(e) => handleNavClick(e, l.path)}
                style={{
                  display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 2,
                  textDecoration: "none",
                  transition: `color ${timing.fast}`,
                }}
                onMouseEnter={e => {
                  const en = e.currentTarget.querySelector(".nav-en");
                  if (en) en.style.color = navHover;
                }}
                onMouseLeave={e => {
                  const en = e.currentTarget.querySelector(".nav-en");
                  if (en) en.style.color = ink;
                }}
              >
                <span className="nav-en" style={{
                  fontFamily: F.label, fontSize: 12, fontWeight: 600,
                  letterSpacing: "0.14em", color: ink,
                  textTransform: "uppercase",
                  transition: `color ${timing.fast}`,
                }}>{l.label}</span>
                <span style={{
                  fontFamily: F.body, fontSize: 11, fontWeight: 500,
                  color: inkSub, lineHeight: 1,
                }}>{lang === "ja" ? l.subJa : "\u00a0"}</span>
              </Link>
            ))}

            {/* Consultation CTA — always visible (hp-consult: CTA in header) */}
            {/* お問い合わせページでは出さない（押しても同じページ。朱色のボタンは送信の1つだけにする） */}
            {location.pathname !== "/contact" && <CtaButton label={t.nav.cta} />}

            {/* Language Switcher */}
            <div style={{ display: "flex", alignItems: "center", marginLeft: 4 }}>
              {langOptions.map((opt, i) => (
                <span key={opt.code}>
                  {i > 0 && (
                    <span style={{
                      fontFamily: F.label, fontSize: 12, color: navColor,
                      margin: "0 4px", userSelect: "none",
                    }}>/</span>
                  )}
                  <button
                    onClick={() => setLang(opt.code)}
                    style={{
                      fontFamily: F.label, fontSize: 12, fontWeight: 600,
                      letterSpacing: "0.1em",
                      color: lang === opt.code ? C.accent : inkSub,
                      cursor: "pointer", padding: 0,
                      transition: `color ${timing.fast}`,
                    }}
                  >
                    {opt.label}
                  </button>
                </span>
              ))}
            </div>
          </nav>

          {/* Mobile: CTA + Burger (44px tap targets) */}
          <div className="nav-narrow" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {location.pathname !== "/contact" && <CtaButton label={t.nav.cta} compact />}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ width: 44, height: 44, position: "relative", marginRight: -6 }}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                position: "absolute", left: 10, width: 24, height: 1.5,
                background: ink,
                top: menuOpen ? 21 : 16 + i * 5,
                opacity: menuOpen && i === 1 ? 0 : 1,
                transform: menuOpen ? (i === 0 ? "rotate(45deg)" : i === 2 ? "rotate(-45deg)" : "none") : "none",
                transition: `all ${timing.fast} ease`,
              }} />
            ))}
          </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "rgba(255,255,255,0.98)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 32,
        }}>
          {navLinks.map(l => (
            <Link
              key={l.path}
              to={l.path}
              onClick={(e) => { handleNavClick(e, l.path); setMenuOpen(false); }}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                fontFamily: F.label, fontSize: 14, fontWeight: 500,
                letterSpacing: 4, color: C.text, textTransform: "uppercase",
              }}
            >
              {l.label}
              {lang === "ja" && (
                <span style={{
                  fontFamily: F.body, fontSize: 12, fontWeight: 400,
                  letterSpacing: 1, color: C.textMuted, textTransform: "none",
                }}>{l.subJa}</span>
              )}
            </Link>
          ))}

          {/* Mobile Language Switcher */}
          <div style={{ display: "flex", alignItems: "center", marginTop: 16 }}>
            {langOptions.map((opt, i) => (
              <span key={opt.code}>
                {i > 0 && (
                  <span style={{
                    fontFamily: F.label, fontSize: 12, color: C.textMuted,
                    margin: "0 6px", userSelect: "none",
                  }}>/</span>
                )}
                <button
                  onClick={() => setLang(opt.code)}
                  style={{
                    fontFamily: F.label, fontSize: 12, fontWeight: 600,
                    letterSpacing: 2,
                    color: lang === opt.code ? C.accent : C.textMuted,
                    cursor: "pointer", padding: 0,
                    transition: `color ${timing.fast}`,
                  }}
                >
                  {opt.label}
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* Header consultation button — accent fill, the one loud element in the header.
   Always links to the contact page (not the #contact anchor) so the form is one tap away. */
function CtaButton({ label, compact = false }) {
  return (
    <Link
      to="/contact"
      className={compact ? "cta-header cta-header--compact" : "cta-header"}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        minHeight: 44,
        padding: compact ? "0 14px" : "0 22px",
        borderRadius: 999,
        background: C.accent, color: C.onAccent,
        fontFamily: F.body, fontSize: compact ? 12 : 13, fontWeight: 700,
        letterSpacing: compact ? 0.5 : 1, whiteSpace: "nowrap",
        textDecoration: "none",
        transition: `background ${timing.fast}`,
      }}
      onMouseEnter={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.color = C.white; }}
      onMouseLeave={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.color = C.onAccent; }}
    >
      {label}
    </Link>
  );
}
