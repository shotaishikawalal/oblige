import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import { useLang } from "../../i18n/LanguageContext";

/* Tab-away easter egg: when the visitor switches tabs, the title quietly
   nags them about losing sight of the night. Restored on return. */
function useAwayTitle() {
  const { t } = useLang();
  useEffect(() => {
    const away = t?.hero?.awayTitle;
    if (!away) return;
    // Remember the page's own title at the moment the tab is hidden,
    // so per-page titles (usePageMeta) are restored correctly.
    let saved = null;
    const onVis = () => {
      if (document.hidden) {
        saved = document.title;
        document.title = away;
      } else if (saved) {
        document.title = saved;
        saved = null;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (saved) document.title = saved;
    };
  }, [t]);
}

export default function Layout() {
  useScrollToTop();
  useAwayTitle();

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
