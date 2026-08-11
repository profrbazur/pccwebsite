import { useEffect } from "react";

const SITE_URL = import.meta.env.VITE_SITE_URL || "https://polanguicommunitycollege.edu.ph";
const SITE_NAME = "Polangui Community College";

interface SeoProps {
  title: string;
  description: string;
  path: string;
}

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/** Sets per-page title, description, canonical URL, and Open Graph tags. */
export function Seo({ title, description, path }: SeoProps) {
  useEffect(() => {
    const fullTitle = path === "/" ? SITE_NAME : `${title} | ${SITE_NAME}`;
    const url = `${SITE_URL}${path}`;

    document.title = fullTitle;
    setMetaTag("name", "description", description);
    setLinkTag("canonical", url);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", url);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", SITE_NAME);
  }, [title, description, path]);

  return null;
}
