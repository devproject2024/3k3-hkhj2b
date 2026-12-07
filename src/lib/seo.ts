import { useEffect } from "react";
import { BRAND } from "./brand";

type Seo = { title: string; description?: string };

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setProp(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Keeps <title>, the description and the social cards in sync with the current
 * route. Hash routing means the document never reloads, so this has to be done
 * imperatively.
 */
export function useSeo({ title, description = BRAND.description }: Seo) {
  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setProp("og:title", title);
    setProp("og:description", description);
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.origin + window.location.pathname + window.location.hash;
  }, [title, description]);
}
