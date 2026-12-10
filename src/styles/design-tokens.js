/* ═══════ DESIGN TOKENS — oblige! Brand System ═══════ */
/* Philosophy: 的を射る (hitting the mark) + ! (surprise & strong will) */
/* White-first: クリーンでラグジュアリーな白基調 */

export const C = {
  // Base — warm cream (catalog spec: #F2ECE4)
  bg:           "#F2ECE4",
  bgAlt:        "#EAE3D8",
  surface:      "#E0D8CB",
  surfaceHover: "#D6CCBC",

  // Dark sections — 純黒にしない。茶みのある黒 #1A1714 系にそろえる（2026-12-10 色コンサル）
  dark:         "#1A1714",
  darkAlt:      "#14110E",
  darkSurface:  "#26211D",

  // Text — 小さい文字でも読める濃さ（クリーム地で 4.5:1 以上。2026-12-10 色・フォントコンサル）
  text:         "#1A1714",   // 15.2:1
  textBody:     "#4A453E",   // 本文（8.1:1）
  textMuted:    "#5F5A52",   // 補助の文字（5.8:1）
  textDim:      "#6A645A",   // いちばん薄い文字（5.0:1）。これより薄い色は文字に使わない
  textFaint:    "#9A958B",   // 飾り専用（薄い大きな英字・罫）。文字には使わない
  textLight:    "#F2ECE4",
  onAccent:     "#111111",   // 朱色の上にのる文字（4.5:1。#1A1714 だと足りない）
  inputLine:    "#8A8275",   // 入力欄の下線（3.2:1）

  // Brand red（朱色）— ロゴのAIデータ CMYK 0/90/95/0 → #E83919（2026-12-08 オレンジから変更）
  accent:       "#E83919",
  accentLight:  "#EE5F44",
  accentDark:   "#C42E12",
  accentText:   "#BF2D11",   // 18px未満の朱色の文字用（同じ色相で濃く。クリーム地で 5.0:1）
  accentGlow:   "rgba(232,57,25,0.12)",
  accentSoft:   "rgba(232,57,25,0.06)",

  // Utility
  white:        "#FFFFFF",
  black:        "#000000",
  border:       "rgba(26,23,20,0.10)",
  borderActive: "rgba(232,57,25,0.25)",
  borderDark:   "rgba(242,236,228,0.10)",
};

/* 書体は CSS 変数で持つ。中身は global.css の :root。
   2026-12-08 A案に決定＝Barlow／Zen Kaku Gothic New／Shippori Mincho B1（ロゴのDINに合わせる） */
export const F = {
  display:  "var(--f-display)",   // 大きな英字・数字
  heading:  "var(--f-heading)",   // 見出し（欧文→和文の順に並べる）
  body:     "var(--f-body)",      // 本文
  mono:     "var(--f-mono)",      // データ表示
  mincho:   "var(--f-mincho)",    // 見出しのアクセント
  label:    "var(--f-label)",     // 小さな英字ラベル
};

export const fontSize = {
  hero:     "clamp(48px, 8vw, 120px)",
  display:  "clamp(32px, 5vw, 72px)",
  section:  "clamp(20px, 3vw, 36px)",
  subhead:  "clamp(16px, 2vw, 24px)",
  body:     "clamp(15px, 1.1vw, 16px)",   // 本文：PC16px・スマホ15px、行間1.9
  small:    "clamp(13px, 1vw, 14px)",
  label:    "12px",                       // 英字ラベルの下限（Barlow 600・字間0.14em）
  data:     "11px",                       // 数字だけ（写真の番号など）
};

export const spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 40,
  xl: 64,
  xxl: 100,
  sectionPadding: "clamp(64px, 8vw, 112px)",   // 欄の間 320→224px（2026-12-10 デザインコンサル）
  containerMax: 1480,
  containerNarrow: 900,
};

export const timing = {
  instant:    "0.1s",
  fast:       "0.25s",
  normal:     "0.4s",
  slow:       "0.8s",
  reveal:     "1.2s",
  easeOut:    "cubic-bezier(0.22, 1, 0.36, 1)",
  easeSnap:   "cubic-bezier(0.85, 0, 0.15, 1)",
  easeBounce: "cubic-bezier(0.34, 1.56, 0.64, 1)",
};

export const breakpoints = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
};
