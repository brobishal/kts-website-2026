import { useEffect } from "react";

export const useMeta = ({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogUrl,
  ogImage,
}) => {
  useEffect(() => {
    document.title = title;

    const upsertMeta = (attr, key, value) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (el) {
        el.setAttribute("content", value);
      } else {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        el.setAttribute("content", value);
        document.head.appendChild(el);
      }
    };

    // Basic meta
    if (description) upsertMeta("name", "description", description);

    // Canonical
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (link) {
        link.href = canonical;
      } else {
        link = document.createElement("link");
        link.rel = "canonical";
        link.href = canonical;
        document.head.appendChild(link);
      }
    }

    // Open Graph
    if (ogTitle) upsertMeta("property", "og:title", ogTitle);
    if (ogDescription) upsertMeta("property", "og:description", ogDescription);
    if (ogUrl) upsertMeta("property", "og:url", ogUrl);
    if (ogImage) upsertMeta("property", "og:image", ogImage);
  }, [title, description, canonical, ogTitle, ogDescription, ogUrl, ogImage]);
};
