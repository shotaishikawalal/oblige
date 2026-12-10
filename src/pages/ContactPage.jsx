import { useState, useRef, useEffect } from "react";
import { C, F, fontSize, spacing, timing } from "../styles/design-tokens";
import { Reveal } from "../components/ui/Reveal";
import { useLang } from "../i18n/LanguageContext";
import { usePageMeta } from "../hooks/usePageMeta";

/* ── ロボット対策（2026-12-09 計算問題をやめ、スライドパズル＋Cloudflare Turnstile に）──
   0. スライドパズル — 人が見て分かる確認（下の SlidePuzzle）
   1. Turnstile — 人は何もしなくてよい。怪しいときだけチェック欄が1つ出る。
      判定の札（トークン）はサーバー（api/contact.js）で Cloudflare に確かめる
   2. 見えない欄（honeypot）— ロボットだけが埋める
   3. 開いてから3秒以内の送信は捨てる
   4. URL を含む文は断る
   サイトキーは Vercel の環境変数 VITE_TURNSTILE_SITE_KEY。未設定のときは
   Cloudflare の試験用キー（必ず通る）で動く。秘密の鍵（TURNSTILE_SECRET_KEY）と必ず対で入れる */
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function Turnstile({ lang, onToken }) {
  const box = useRef(null);
  useEffect(() => {
    let widgetId = null;
    let cancelled = false;
    const render = () => {
      if (cancelled || !box.current || !window.turnstile || widgetId != null) return;
      widgetId = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY,
        language: lang === "zh" ? "zh-cn" : lang,
        theme: "light",
        appearance: "interaction-only",
        callback: (token) => onToken(token),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };
    let script = document.getElementById("cf-turnstile");
    if (window.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.id = "cf-turnstile";
        script.src = TURNSTILE_SRC;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      cancelled = true;
      script?.removeEventListener("load", render);
      if (widgetId != null && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [lang, onToken]);
  return <div ref={box} style={{ marginBottom: 16 }} />;
}

/* ── スライドパズル（2026-12-09）：つまみを右へ動かして、写真のくぼみ（的）にピースをはめる。
   人が見て分かる確認として置く。ロボットの判定の本命は裏の Turnstile（サーバーで確かめる） */
const PUZZLE_PHOTOS = ["/251206-003.jpg", "/251206-017.jpg", "/251206-051.jpg"];
const PW = 320, PH = 160, PS = 52; // 写真の幅・高さ、ピースの直径
function SlidePuzzle({ t, onSolved }) {
  const [seed, setSeed] = useState(null);       // { gx, gy, img }
  const [x, setX] = useState(0);
  const [state, setState] = useState("idle");    // idle | drag | ok | ng
  const drag = useRef(null);
  const fails = useRef(0);

  const newSeed = () => setSeed({
    gx: Math.round(PW * 0.42 + Math.random() * (PW * 0.58 - PS - 8)),
    gy: Math.round(10 + Math.random() * (PH - PS - 20)),
    img: PUZZLE_PHOTOS[Math.floor(Math.random() * PUZZLE_PHOTOS.length)],
  });
  useEffect(() => { const id = setTimeout(newSeed, 0); return () => clearTimeout(id); }, []);

  const max = PW - PS;
  const check = (pos, human) => {
    if (!seed) return;
    if (Math.abs(pos - seed.gx) <= 5 && human) {
      setX(seed.gx); setState("ok"); onSolved(true);
    } else {
      setState("ng"); onSolved(false);
      fails.current += 1;
      setTimeout(() => {
        setX(0); setState("idle");
        if (fails.current >= 3) { fails.current = 0; newSeed(); }
      }, 650);
    }
  };
  const down = (e) => {
    if (state === "ok" || !seed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { start: e.clientX - x, t0: performance.now(), moves: 0 };
    setState("drag");
  };
  const move = (e) => {
    if (!drag.current) return;
    drag.current.moves += 1;
    setX(Math.min(max, Math.max(0, e.clientX - drag.current.start)));
  };
  const up = () => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    check(x, performance.now() - d.t0 > 250 && d.moves > 4);
  };
  const key = (e) => {
    if (state === "ok" || !seed) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 2;
      setX(v => Math.min(max, Math.max(0, v + (e.key === "ArrowRight" ? step : -step))));
    }
    if (e.key === "Enter") { e.preventDefault(); check(x, true); }
  };

  const ring = "inset 0 0 0 2px rgba(255,255,255,0.95), inset 0 0 0 9px rgba(255,255,255,0.0), 0 0 0 1px rgba(0,0,0,0.15)";
  return (
    <div className={`puzzle${state === "ng" ? " is-ng" : ""}`} style={{ width: "100%", maxWidth: PW }}>
      <div style={{ position: "relative", width: PW, maxWidth: "100%", height: PH, overflow: "hidden", background: "#1A1714" }}>
        {seed && <>
          <img src={seed.img} alt="" draggable={false} style={{ width: PW, height: PH, objectFit: "cover", display: "block", filter: "brightness(0.85)" }} />
          {/* くぼみ（的） */}
          <span aria-hidden="true" style={{
            position: "absolute", left: seed.gx, top: seed.gy, width: PS, height: PS, borderRadius: "50%",
            background: "rgba(17,17,17,0.55)", boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.7)",
          }}>
            <span style={{ position: "absolute", inset: 17, borderRadius: "50%", border: "2px dashed rgba(255,255,255,0.55)" }} />
          </span>
          {/* ピース */}
          <span aria-hidden="true" style={{
            position: "absolute", left: x, top: seed.gy, width: PS, height: PS, borderRadius: "50%",
            backgroundImage: `url(${seed.img})`, backgroundSize: `${PW}px ${PH}px`,
            backgroundPosition: `-${seed.gx}px -${seed.gy}px`,
            boxShadow: `${ring}, 0 6px 18px rgba(0,0,0,0.45)`,
            transition: state === "drag" ? "none" : "left 0.35s cubic-bezier(0.22,1,0.36,1)",
          }}>
            <span style={{ position: "absolute", left: "50%", top: "50%", width: 10, height: 10, margin: -5, borderRadius: "50%", background: "#E83919", boxShadow: "0 0 0 2px #fff" }} />
          </span>
          {state === "ok" && (
            <span style={{
              position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(232,57,25,0.18)", color: "#fff", fontFamily: F.display, fontWeight: 800,
              fontSize: 22, letterSpacing: "0.08em", textShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}>{t.contactPage.puzzle.ok}</span>
          )}
        </>}
      </div>
      {/* つまみ */}
      <div style={{ position: "relative", width: PW, maxWidth: "100%", height: 48, marginTop: 10, background: "#EAE3D8", borderRadius: 24 }}>
        <span style={{
          position: "absolute", inset: 0, paddingLeft: 52, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: F.body, fontSize: 12, color: C.textMuted, letterSpacing: "0.04em", pointerEvents: "none",
          opacity: x > 8 || state === "ok" ? 0 : 1, transition: "opacity 0.2s",
        }}>{t.contactPage.puzzle.hint}</span>
        <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: x + PS / 2 + 24, borderRadius: 24, background: state === "ok" ? "rgba(232,57,25,0.22)" : "rgba(232,57,25,0.10)", pointerEvents: "none" }} />
        <button
          type="button" role="slider" aria-label={t.contactPage.puzzle.aria}
          aria-valuemin={0} aria-valuemax={max} aria-valuenow={x}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}
          style={{
            position: "absolute", top: 0, left: x - (48 - PS) / 2, width: 48, height: 48, borderRadius: "50%",
            background: state === "ok" ? "#2E7D4F" : C.dark, color: "#fff", border: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: state === "ok" ? "default" : "grab", touchAction: "none",
            boxShadow: "0 4px 14px rgba(26,23,20,0.25)",
            transition: state === "drag" ? "none" : "left 0.35s cubic-bezier(0.22,1,0.36,1), background 0.2s",
          }}
        >
          {state === "ok"
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12" /></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12" /><polyline points="13,5 20,12 13,19" /></svg>}
        </button>
      </div>
    </div>
  );
}

const URL_REGEX = /https?:\/\/|www\.|\.com\/|\.net\/|\.org\/|bit\.ly|goo\.gl/i;

/* ═══════════════════════════════════════════════════════
   oblige! — Contact Page（2026-12-10 コンサル5人の指摘で組み直し）
   ・2段に分ける：1段目はタップだけ（段階と場所）、2段目は連絡先（必須は名前とメールだけ）
   ・ラベルは濃く、入力の文字は16px（iPhoneで画面が拡大しない大きさ）、下線は見える濃さ
   ・送信ボタンはヘッダーと同じ朱色の丸ボタン（1画面で朱色の塗りはこれ1つ）
   ・?stage=open|renew（トップの二択）、?topic=…（事業カード）、?like=…（実績）で入口の答えを引き継ぐ
   ═══════════════════════════════════════════════════════ */

const inputBase = {
  width: "100%",
  fontFamily: F.body,
  fontSize: 16,
  color: C.text,
  background: "transparent",
  border: "none",
  borderBottom: `1px solid ${C.inputLine}`,
  padding: "12px 0",
  minHeight: 48,
  outline: "none",
  transition: `border-color ${timing.fast}, box-shadow ${timing.fast}`,
  letterSpacing: "0.02em",
};
const focusLine = (on) => on
  ? { borderBottomColor: C.accent, boxShadow: `0 1px 0 0 ${C.accent}` }
  : { borderBottomColor: C.inputLine, boxShadow: "none" };

const labelStyle = {
  fontFamily: F.body,
  fontSize: 13,
  fontWeight: 500,
  letterSpacing: "0.04em",
  color: C.text,
  marginBottom: 8,
  display: "block",
};

/* 任意の札（入力すると消える枠の中ではなく、ラベルの横に出す） */
function Optional({ label }) {
  return (
    <span style={{
      marginLeft: 8, padding: "1px 8px", borderRadius: 999,
      fontSize: 11, fontWeight: 500, color: C.textMuted,
      border: `1px solid ${C.border}`, verticalAlign: "1px",
    }}>{label}</span>
  );
}

/* タップで選ぶ札（1つ選ぶ／いくつでも） */
function Chip({ on, onClick, children }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} style={{
      minHeight: 48, padding: "0 20px", borderRadius: 999,
      fontFamily: F.body, fontSize: 15, fontWeight: on ? 700 : 500, letterSpacing: "0.02em",
      color: on ? C.white : C.text,
      background: on ? C.dark : "rgba(255,255,255,0.55)",
      border: `1px solid ${on ? C.dark : "rgba(26,23,20,0.28)"}`,
      cursor: "pointer", transition: `background ${timing.fast}, color ${timing.fast}, border-color ${timing.fast}`,
    }}>{children}</button>
  );
}

export default function ContactPage() {
  const { t, lang } = useLang();
  usePageMeta("無料相談・お問い合わせ", "クラブ・ラウンジ・バーの内装設計、ブランディング、物件探し、集客のご相談はこちらから。ご相談・お見積りは無料です。");
  const cp = t.contactPage;

  // 入口の答えを引き継ぐ（トップの二択・事業カード・実績のボタン）
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const stage0 = { open: 0, renew: 1 }[params.get("stage")] ?? null;
  const topic0 = { "interior-design": 0, branding: 1, "real-estate": 2, marketing: 3, "food-beverage": 4 }[params.get("topic")];
  const like0 = params.get("like");

  const [step, setStep] = useState(1);
  const [stage, setStage] = useState(stage0);       // いまの段階（番号）
  const [area, setArea] = useState(null);           // 場所（番号）
  const [topics, setTopics] = useState(topic0 != null ? [topic0] : []);
  // 実績のボタンから来たときは「ひとこと」に店名を入れておく
  const [form, setForm] = useState(() => {
    const likeName = like0 && cp.likeNames?.[like0];
    return { name: "", email: "", phone: "", message: likeName ? cp.likeText(likeName) : "" };
  });
  const [focused, setFocused] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [cfToken, setCfToken] = useState("");
  const [solved, setSolved] = useState(false);
  const [cfKey, setCfKey] = useState(0); // 送信に失敗したら札を取り直す（札は1回しか使えない）
  const mountTime = useRef(0);
  const formTop = useRef(null);
  useEffect(() => { mountTime.current = Date.now(); }, []);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  const toggleTopic = (i) => setTopics(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  const goStep = (n) => {
    setStep(n); setError("");
    requestAnimationFrame(() => formTop.current?.scrollIntoView({ block: "start", behavior: "auto" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // prevent double submit

    // 見えない欄 — ロボットだけが埋める
    if (honeypot) return;

    // 開いてから3秒以内の送信は捨てる
    const elapsed = Date.now() - mountTime.current;
    if (elapsed < 3000) { setError(cp.errors.tooFast); return; }

    // URL を含む文は断る
    if (URL_REGEX.test(form.message) || URL_REGEX.test(form.name)) { setError(cp.errors.hasUrl); return; }

    // パズルがまだ
    if (!solved) { setError(cp.errors.puzzle); return; }

    // Turnstile の判定がまだ出ていない
    if (!cfToken) { setError(cp.errors.verifying); return; }

    // 選んだ答えは「ご相談の種類」の欄にまとめて送る（サーバーとメールの形は変えない）
    const summary = [
      stage != null && `${cp.summary.stage}：${cp.step1.q1opts[stage]}`,
      area != null && `${cp.summary.area}：${cp.step1.q2opts[area]}`,
      topics.length > 0 && `${cp.summary.topics}：${[...topics].sort().map(i => cp.step2.topicOpts[i]).join("・")}`,
    ].filter(Boolean).join(" ／ ");

    setError("");
    setSubmitting(true);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: "", name: form.name, email: form.email, phone: form.phone,
          category: summary, message: form.message.trim() || cp.summary.noMessage,
          website: honeypot, elapsed, turnstileToken: cfToken,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.ok) {
        setSubmitted(true);
        window.scrollTo(0, 0);
        return;
      }
      const known = data.error && cp.errors[data.error];
      setError(known || cp.errors.sendFailed);
    } catch {
      setError(cp.errors.sendFailed);
    }
    setCfToken(""); setSolved(false); setCfKey(k => k + 1);
    setSubmitting(false);
  };

  const pill = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 12,
    minHeight: 56, padding: "0 32px", borderRadius: 999, border: "none",
    fontFamily: F.body, fontSize: 15, fontWeight: 700, letterSpacing: "0.06em",
    transition: `background ${timing.fast}, color ${timing.fast}, opacity ${timing.fast}`,
  };
  const arrow = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="13,6 19,12 13,18" />
    </svg>
  );

  if (submitted) {
    return (
      <div style={{ paddingTop: "clamp(140px, 18vw, 220px)", paddingBottom: spacing.sectionPadding, minHeight: "70vh" }}>
        <div className="container" style={{ maxWidth: 700, textAlign: "center" }}>
          <Reveal>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: "#2E7D4F", margin: "0 auto 32px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 style={{
              fontFamily: F.heading, fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 700, color: C.text, marginBottom: 20,
            }}>{cp.success.heading}</h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{
              fontFamily: F.body, fontSize: fontSize.body,
              color: C.textBody, lineHeight: 1.9, whiteSpace: "pre-line",
            }}>{cp.success.body}</p>
          </Reveal>
          {/* 送ったあとの次の一手：返事までに用意しておくと話が早いもの */}
          <Reveal delay={0.2}>
            <div style={{
              margin: "40px auto 0", maxWidth: 460, textAlign: "left",
              padding: "24px 28px", background: "rgba(255,255,255,0.55)", border: `1px solid ${C.border}`,
            }}>
              <p style={{ fontFamily: F.body, fontSize: 15, fontWeight: 700, color: C.text }}>{cp.success.prepLead}</p>
              <ol style={{ margin: "12px 0 0", padding: 0, listStyle: "none" }}>
                {cp.success.prep.map((p, i) => (
                  <li key={p} style={{
                    display: "flex", gap: 12, alignItems: "baseline",
                    fontFamily: F.body, fontSize: 15, lineHeight: 1.9, color: C.textBody,
                  }}>
                    <span style={{ fontFamily: F.label, fontWeight: 700, color: C.accentText }}>{i + 1}</span>{p}
                  </li>
                ))}
              </ol>
              <p style={{ fontFamily: F.body, fontSize: 13, color: C.textMuted, marginTop: 10 }}>{cp.success.prepNote}</p>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
              <a href="/interior-design" style={{ ...pill, background: C.dark, color: C.white }}>{cp.success.toWorks}{arrow}</a>
              <a href="https://www.instagram.com/oblige.co.ltd/" target="_blank" rel="noopener noreferrer"
                style={{ ...pill, background: "transparent", color: C.text, border: `1px solid ${C.text}` }}>{cp.success.toInsta}</a>
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  const stepReady = stage != null && area != null;

  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ paddingTop: "clamp(120px, 14vw, 180px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <Reveal>
            <span style={{
              fontFamily: F.label, fontSize: fontSize.label,
              letterSpacing: "0.14em", color: C.accentText, textTransform: "uppercase",
              fontWeight: 600,
            }}>{cp.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 style={{
              fontFamily: F.heading, fontSize: "clamp(32px, 4.4vw, 56px)",
              fontWeight: 700, color: C.text, lineHeight: 1.3,
              letterSpacing: "0.02em", marginTop: 16,
            }}>{cp.heading}</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{
              fontFamily: F.body, fontSize: fontSize.body,
              color: C.textBody, lineHeight: 1.9, marginTop: 20,
              maxWidth: 520, whiteSpace: "pre-line",
            }}>{cp.desc}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Form ── */}
      <section style={{ paddingBottom: spacing.sectionPadding }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <form onSubmit={handleSubmit} ref={formTop} style={{ scrollMarginTop: 96 }}>
            {/* いまどこか（1／2・2／2）— 本当の残りを書く */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
              <span style={{
                fontFamily: F.label, fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", color: C.text,
              }}>{step === 1 ? cp.step1.count : cp.step2.count}</span>
              <span aria-hidden="true" style={{ flex: 1, height: 2, background: C.surface, position: "relative" }}>
                <span style={{
                  position: "absolute", left: 0, top: 0, bottom: 0, background: C.accent,
                  width: step === 1 ? "50%" : "100%", transition: `width 0.4s ${timing.easeOut}`,
                }} />
              </span>
            </div>

            {step === 1 && (
              <div>
                <p style={{
                  fontFamily: F.heading, fontSize: "clamp(18px, 1.6vw, 22px)", fontWeight: 700,
                  color: C.text, lineHeight: 1.6, marginBottom: 32,
                }}>{cp.step1.lead}</p>

                <fieldset style={{ border: "none", marginBottom: 32 }}>
                  <legend style={{ ...labelStyle, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>{cp.step1.q1}</legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {cp.step1.q1opts.map((o, i) => (
                      <Chip key={o} on={stage === i} onClick={() => setStage(i)}>{o}</Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset style={{ border: "none", marginBottom: 40 }}>
                  <legend style={{ ...labelStyle, fontSize: 15, fontWeight: 700, marginBottom: 12 }}>{cp.step1.q2}</legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {cp.step1.q2opts.map((o, i) => (
                      <Chip key={o} on={area === i} onClick={() => setArea(i)}>{o}</Chip>
                    ))}
                  </div>
                </fieldset>

                <button type="button" className="cta-wide" disabled={!stepReady} onClick={() => goStep(2)} style={{
                  ...pill, background: C.accent, color: C.onAccent,
                  opacity: stepReady ? 1 : 0.4, cursor: stepReady ? "pointer" : "not-allowed",
                }}>
                  {cp.step1.next}{arrow}
                </button>
                <p style={{ fontFamily: F.body, fontSize: 13, fontWeight: 500, lineHeight: 1.7, color: C.textMuted, marginTop: 14 }}>
                  {cp.step1.note}
                </p>
              </div>
            )}

            {step === 2 && (
              <div>
                <p style={{
                  fontFamily: F.heading, fontSize: "clamp(18px, 1.6vw, 22px)", fontWeight: 700,
                  color: C.text, lineHeight: 1.6, marginBottom: 8,
                }}>{cp.step2.lead}</p>
                <button type="button" onClick={() => goStep(1)} style={{
                  fontFamily: F.body, fontSize: 13, fontWeight: 500, color: C.textMuted,
                  textDecoration: "underline", textUnderlineOffset: 3, minHeight: 44, padding: 0, marginBottom: 20,
                }}>← {cp.step2.back}（{[stage != null && cp.step1.q1opts[stage], area != null && cp.step1.q2opts[area]].filter(Boolean).join("・")}）</button>

                {/* Name */}
                <div style={{ marginBottom: 32 }}>
                  <label htmlFor="cf-name" style={labelStyle}>{cp.labels.name} <span style={{ color: C.accentText }}>*</span></label>
                  <input
                    id="cf-name" type="text" required autoComplete="name"
                    value={form.name}
                    onChange={e => update("name", e.target.value)}
                    onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                    placeholder={cp.placeholders.name}
                    style={{ ...inputBase, ...focusLine(focused === "name") }}
                  />
                </div>

                {/* Email + Phone */}
                <div className="grid-2col" style={{
                  display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 3vw, 40px)",
                  marginBottom: 32,
                }}>
                  <div>
                    <label htmlFor="cf-email" style={labelStyle}>{cp.labels.email} <span style={{ color: C.accentText }}>*</span></label>
                    <input
                      id="cf-email" type="email" required autoComplete="email" inputMode="email"
                      value={form.email}
                      onChange={e => update("email", e.target.value)}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                      placeholder={cp.placeholders.email}
                      style={{ ...inputBase, ...focusLine(focused === "email") }}
                    />
                  </div>
                  <div>
                    <label htmlFor="cf-phone" style={labelStyle}>{cp.labels.phone}<Optional label={cp.step2.optional} /></label>
                    <input
                      id="cf-phone" type="tel" autoComplete="tel" inputMode="tel"
                      value={form.phone}
                      onChange={e => update("phone", e.target.value)}
                      onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                      placeholder={cp.placeholders.phone}
                      style={{ ...inputBase, ...focusLine(focused === "phone") }}
                    />
                  </div>
                </div>

                {/* 気になること（いくつでも） */}
                <fieldset style={{ border: "none", marginBottom: 32 }}>
                  <legend style={{ ...labelStyle, marginBottom: 12 }}>{cp.step2.topics}<Optional label={cp.step2.optional} /></legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {cp.step2.topicOpts.map((o, i) => (
                      <Chip key={o} on={topics.includes(i)} onClick={() => toggleTopic(i)}>{o}</Chip>
                    ))}
                  </div>
                </fieldset>

                {/* ひとこと */}
                <div style={{ marginBottom: 40 }}>
                  <label htmlFor="cf-message" style={labelStyle}>{cp.step2.messageLabel}<Optional label={cp.step2.optional} /></label>
                  <textarea
                    id="cf-message" rows={4}
                    value={form.message}
                    onChange={e => update("message", e.target.value)}
                    onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                    placeholder={cp.placeholders.message}
                    style={{ ...inputBase, ...focusLine(focused === "message"), resize: "vertical", minHeight: 112, lineHeight: 1.8 }}
                  />
                </div>

                {/* 見えない欄 — ロボットだけが埋める */}
                <div style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }} aria-hidden="true">
                  <input type="text" name="website_url" tabIndex={-1} autoComplete="off"
                    value={honeypot} onChange={e => setHoneypot(e.target.value)} />
                </div>

                {/* ロボット対策：パズル（人が見て分かる確認）＋ Turnstile（ふだんは見えない） */}
                <div style={{ marginBottom: 32 }}>
                  <p style={{ ...labelStyle, marginBottom: 4 }}>{cp.step2.puzzleLabel}</p>
                  <p style={{ fontFamily: F.body, fontSize: 13, lineHeight: 1.7, color: C.textMuted, marginBottom: 12 }}>
                    {cp.step2.puzzleNote}
                  </p>
                  <SlidePuzzle key={`p-${cfKey}`} t={t} onSolved={(v) => { setSolved(v); if (v) setError(""); }} />
                  <div style={{ marginTop: 12 }}>
                    <Turnstile key={cfKey} lang={lang} onToken={setCfToken} />
                  </div>
                </div>

                {error && (
                  <p role="alert" style={{
                    fontFamily: F.body, fontSize: 14, fontWeight: 700,
                    color: "#A33600", marginBottom: 16,
                  }}>{error}</p>
                )}

                {/* 送信 */}
                <button
                  type="submit" className="cta-wide" disabled={submitting} aria-busy={submitting}
                  style={{
                    ...pill, background: C.accent, color: C.onAccent,
                    cursor: submitting ? "wait" : "pointer", opacity: submitting ? 0.6 : 1,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.color = C.white; }}
                  onMouseLeave={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.color = C.onAccent; }}
                >
                  {cp.send}{arrow}
                </button>
                {/* ボタンのすぐ下で「無料か・いつ返事が来るか・断れるか」に答える */}
                <p style={{
                  fontFamily: F.body, fontSize: 13, fontWeight: 500, lineHeight: 1.8,
                  color: C.textBody, marginTop: 14,
                }}>{cp.sendNote}</p>
                <p style={{ fontFamily: F.body, fontSize: 12, lineHeight: 1.8, color: C.textMuted, marginTop: 8 }}>
                  {cp.labels.spamNote}
                </p>
              </div>
            )}
          </form>

          {/* ── 直接の連絡先 ── */}
          <Reveal delay={0.1}>
            <div className="contact-direct" style={{
              marginTop: 72, paddingTop: 36,
              borderTop: `1px solid ${C.border}`,
              display: "grid", gridTemplateColumns: "repeat(3, auto)", justifyContent: "start",
              gap: "28px clamp(32px, 5vw, 64px)",
            }}>
              <div>
                <span style={{ ...labelStyle, color: C.textMuted, marginBottom: 8 }}>{cp.directLabels.email}</span>
                <a href="mailto:info@oblige-design.com" style={{
                  fontFamily: F.body, fontSize: fontSize.body,
                  color: C.text, borderBottom: `1px solid ${C.inputLine}`,
                  paddingBottom: 2, transition: `border-color ${timing.fast}`,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.inputLine; }}
                >info@oblige-design.com</a>
              </div>
              <div>
                <span style={{ ...labelStyle, color: C.textMuted, marginBottom: 8 }}>{cp.directLabels.instagram}</span>
                <a href="https://www.instagram.com/oblige.co.ltd/" target="_blank" rel="noopener noreferrer" style={{
                  fontFamily: F.body, fontSize: fontSize.body,
                  color: C.text, borderBottom: `1px solid ${C.inputLine}`,
                  paddingBottom: 2, transition: `border-color ${timing.fast}`,
                  display: "inline-flex", alignItems: "center", gap: 8,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.inputLine; }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                  @oblige.co.ltd
                </a>
              </div>
              <div className="contact-direct__addr">
                <span style={{ ...labelStyle, color: C.textMuted, marginBottom: 8 }}>{cp.directLabels.address}</span>
                <p style={{
                  fontFamily: F.body, fontSize: fontSize.body,
                  color: C.text, lineHeight: 1.8, whiteSpace: "pre-line",
                }}>{cp.addressFull}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
