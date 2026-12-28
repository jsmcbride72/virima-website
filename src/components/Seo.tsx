import { useEffect } from "react";

export function Seo({
  title,
  description,
  robots,
}: {
  title: string;
  description: string;
  robots?: string;
}) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    if (!robots) return;
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", robots);
    return () => {
      robotsMeta?.remove();
    };
  }, [title, description, robots]);

  return null;
}
