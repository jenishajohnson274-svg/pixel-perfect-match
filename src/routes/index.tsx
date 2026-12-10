import { createFileRoute } from "@tanstack/react-router";
import { memo, useEffect } from "react";
import bodyHtml from "@/fridgechef/body.html?raw";

// The FridgeChef site is the user's original hand-written HTML/CSS/JS, kept as it was:
// markup in src/fridgechef/body.html, styles and scripts in public/fridgechef/.
// Bump this when a file in public/fridgechef/ changes so browsers fetch the new copy.
const SITE_VERSION = "2";

const TITLE = "FridgeChef — What's in My Fridge?";
const DESCRIPTION =
  "FridgeChef helps you manage your fridge ingredients, track expiry dates, reduce food waste, and discover delicious recipes with ingredients you already have.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: `/fridgechef/style.css?v=${SITE_VERSION}` },
      { rel: "stylesheet", href: `/fridgechef/chatbot.css?v=${SITE_VERSION}` },
    ],
  }),
  component: Index,
});

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.body.appendChild(script);
  });
}

// Rendered once and never re-rendered: the site's own scripts own this DOM afterwards.
const SiteMarkup = memo(function SiteMarkup() {
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
});

function Index() {
  useEffect(() => {
    const w = window as Window & { __fridgechefLoaded?: boolean };
    if (w.__fridgechefLoaded) return;
    w.__fridgechefLoaded = true;
    loadScript(`/fridgechef/script.js?v=${SITE_VERSION}`)
      .then(() => loadScript(`/fridgechef/chatbot.js?v=${SITE_VERSION}`))
      .catch((error: unknown) => console.error(error));
  }, []);

  return <SiteMarkup />;
}
