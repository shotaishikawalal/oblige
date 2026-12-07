import { useEffect } from "react";

/* ページごとの <title> と meta description（2026-12-07）
   title を渡さなければトップ用の既定値。SPAなので検索エンジンには
   JS実行後の値が見える（事前生成はしていない）。 */
export const SITE = "oblige";
export const DEFAULT_TITLE = "oblige | ナイトタイムエコノミーのトータルプロデュース";
export const DEFAULT_DESC =
  "obligeは、建設・不動産・インテリア設計・飲食・マーケティング・ブランディングの6事業で、ナイトタイムエコノミーをトータルプロデュースします。";

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : DEFAULT_TITLE;
    const d = (description || DEFAULT_DESC).replace(/\s+/g, " ").trim();
    setMeta("description", d.length > 120 ? d.slice(0, 119) + "…" : d);
  }, [title, description]);
}
