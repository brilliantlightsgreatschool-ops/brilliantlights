import { useEffect } from "react";

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");

type SeoProps = {
  /** Page title. Keep it under about 60 characters. */
  title: string;
  /** Page summary shown in Google results. Keep it under about 155 characters. */
  description: string;
  /** Route path, for example "/about". Used for the canonical link. */
  path: string;
  /** Set on pages that should stay out of Google, such as the 404 page. */
  noIndex?: boolean;
};

/** Finds a head tag by selector, or creates it, then sets one attribute. */
function upsertHeadTag(tagName: "meta" | "link", selector: string, attributes: Record<string, string>, valueAttribute: string, value: string) {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = document.createElement(tagName);
    Object.entries(attributes).forEach(([name, attributeValue]) => element!.setAttribute(name, attributeValue));
    document.head.appendChild(element);
  }
  element.setAttribute(valueAttribute, value);
}

function removeHeadTag(selector: string) {
  document.head.querySelector(selector)?.remove();
}

/**
 * Sets the per page title, description, canonical link and social preview.
 * It updates the tags already in index.html so there is never a duplicate.
 */
export function Seo({ title, description, path, noIndex = false }: SeoProps) {
  useEffect(() => {
    document.title = title;
    upsertHeadTag("meta", 'meta[name="description"]', { name: "description" }, "content", description);
    upsertHeadTag("meta", 'meta[property="og:title"]', { property: "og:title" }, "content", title);
    upsertHeadTag("meta", 'meta[property="og:description"]', { property: "og:description" }, "content", description);
    upsertHeadTag("meta", 'meta[name="twitter:title"]', { name: "twitter:title" }, "content", title);
    upsertHeadTag("meta", 'meta[name="twitter:description"]', { name: "twitter:description" }, "content", description);

    if (noIndex) {
      upsertHeadTag("meta", 'meta[name="robots"]', { name: "robots" }, "content", "noindex");
    } else {
      removeHeadTag('meta[name="robots"]');
    }

    if (SITE_URL) {
      const pageUrl = `${SITE_URL}${path === "/" ? "" : path}`;
      upsertHeadTag("meta", 'meta[property="og:url"]', { property: "og:url" }, "content", pageUrl);
      if (noIndex) {
        removeHeadTag('link[rel="canonical"]');
      } else {
        upsertHeadTag("link", 'link[rel="canonical"]', { rel: "canonical" }, "href", pageUrl);
      }
    }
  }, [title, description, path, noIndex]);

  return null;
}
