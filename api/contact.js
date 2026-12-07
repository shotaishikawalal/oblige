/* お問い合わせフォームの送信（Vercel Serverless Function, 2026-12-07）

   送り方：Resend（メール送信API）に fetch で投げる。追加パッケージなし。
   Vercel の Environment Variables に次を入れると動く（未設定なら 503 を返し、
   画面は「info@oblige.jp へ直接メールしてください」と案内する）：
     RESEND_API_KEY  … Resend の API キー（必須）
     CONTACT_TO      … 受け取るアドレス（省略時 info@oblige.jp）
     CONTACT_FROM    … 送信元（Resend で認証したドメインのアドレス。
                        省略時 "oblige website <onboarding@resend.dev>"＝テスト用）
   ※ 送信方法・宛先は施主確認事項。別のサービス（Formspree 等）にする場合は
     この関数か ContactPage の fetch 先だけ差し替えればよい。 */

const URL_REGEX = /https?:\/\/|www\.|\.com\b|\.net\b|\.org\b|\.ru\b|\.cn\b/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { company: 100, name: 60, email: 120, phone: 30, category: 60, message: 4000 };

const clean = (v, max) => String(v ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // ボット対策（画面側と同じ考え方をサーバーでも）
  if (body.website) return res.status(200).json({ ok: true }); // honeypot: 黙って捨てる
  if (typeof body.elapsed === "number" && body.elapsed < 3000) {
    return res.status(400).json({ ok: false, error: "tooFast" });
  }

  const f = {};
  for (const [k, max] of Object.entries(LIMITS)) f[k] = clean(body[k], max);

  if (!f.name || !f.email || !f.message || !EMAIL_REGEX.test(f.email)) {
    return res.status(400).json({ ok: false, error: "invalid" });
  }
  if (URL_REGEX.test(f.message) || URL_REGEX.test(f.name) || URL_REGEX.test(f.company)) {
    return res.status(400).json({ ok: false, error: "hasUrl" });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false, error: "notConfigured" });

  const to = process.env.CONTACT_TO || "info@oblige.jp";
  const from = process.env.CONTACT_FROM || "oblige website <onboarding@resend.dev>";
  const rows = [
    ["会社名", f.company], ["お名前", f.name], ["メール", f.email],
    ["電話", f.phone], ["ご相談の種類", f.category], ["ご相談内容", f.message],
  ];
  const text = rows.map(([k, v]) => `■${k}\n${v || "-"}`).join("\n\n");
  const html = rows
    .map(([k, v]) => `<p><b>${k}</b><br>${esc(v || "-").replace(/\n/g, "<br>")}</p>`)
    .join("");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: f.email,
        subject: `【HPお問い合わせ】${f.category || "ご相談"}｜${f.company || f.name}`,
        text, html,
      }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: "sendFailed" });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false, error: "sendFailed" });
  }
}
