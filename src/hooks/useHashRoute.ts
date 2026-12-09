import { useCallback, useEffect, useState } from "react";

export interface Route {
  view: "cover" | "chapter" | "glossary";
  chapterId: string; // "capitulo-1", "prefacio", "sobre-o-autor", "glossario", ""
  term?: string; // destaque no glossário
}

function parseHash(hash: string): Route {
  const h = hash.replace(/^#\/?/, "");
  const [path, query] = h.split("?");
  const parts = path.split("/").filter(Boolean);
  if (parts.length === 0) return { view: "cover", chapterId: "" };
  if (parts[0] === "glossario") {
    const term = new URLSearchParams(query || "").get("termo") ?? undefined;
    return { view: "glossary", chapterId: "glossario", term };
  }
  if (parts[0] === "capitulo" && parts[1]) {
    const id = decodeURIComponent(parts[1]);
    return { view: id === "glossario" ? "glossary" : "chapter", chapterId: id };
  }
  // rota legada: #/prefacio
  const id = decodeURIComponent(parts[0]);
  return { view: id === "glossario" ? "glossary" : "chapter", chapterId: id };
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((to: string) => {
    if (window.location.hash === `#${to}` || window.location.hash === `#/${to}`) {
      setRoute(parseHash(window.location.hash));
    } else {
      window.location.hash = to;
    }
  }, []);

  return { route, navigate };
}