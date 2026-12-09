import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { BOOK } from "@/data/bookData";
import { useTheme } from "@/hooks/useTheme";
import { useLocalStorage, useLocalStorageString } from "@/hooks/useLocalStorage";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useReadTracker, useScrollProgress } from "@/hooks/useReadingProgress";
import { Header, type FontSize } from "@/components/book/Header";
import { Sidebar } from "@/components/book/Sidebar";
import { MobileDrawer } from "@/components/book/MobileDrawer";
import { SearchDialog } from "@/components/book/SearchDialog";
import { ChapterView } from "@/components/book/ChapterView";
import { HeroCover } from "@/components/book/HeroCover";
import { Footer } from "@/components/book/Footer";
import { PixModal } from "@/components/book/PixModal";

export default function App() {
  const { theme, toggle } = useTheme();
  // livro 3: chaves com prefixo proprio — a origem do GitHub Pages eh compartilhada
  // com os livros 1 e 2, e sem prefixo o progresso de um vazaria no outro.
  const [fontSize, setFontSize] = useLocalStorageString<FontSize>("l3-book-font-size", "m");
  const [readIds, setReadIds] = useLocalStorage<string[]>("l3-book-read", []);
  const [checked, setChecked] = useLocalStorage<Record<string, boolean>>("l3-book-checklists", {});
  const [collapsed, setCollapsed] = useLocalStorage<boolean>("l3-book-sidebar-collapsed", false);
  const [lastChapterId, setLastChapterId] = useLocalStorageString<string>("l3-book-last-chapter", "");
  const { route, navigate } = useHashRoute();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pixOpen, setPixOpen] = useState(false);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);
  const [navNonce, setNavNonce] = useState(0);
  const progress = useScrollProgress();

  const chapters = BOOK.chapters;
  const totalMinutes = chapters.reduce((a, c) => a + c.readingMinutes, 0);

  useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
  }, [fontSize]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const currentIndex = chapters.findIndex((c) => c.id === route.chapterId);
  const current = currentIndex >= 0 ? chapters[currentIndex] : null;
  const prev = currentIndex > 0 ? chapters[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < chapters.length - 1 ? chapters[currentIndex + 1] : null;
  // ultimo capitulo acessado; sem registro, usa o ultimo marcado como lido
  const lastReadChapter = useMemo(() => {
    for (let i = chapters.length - 1; i >= 0; i--) {
      if (readIds.includes(chapters[i].id)) return chapters[i];
    }
    return null;
  }, [chapters, readIds]);
  const lastChapter =
    chapters.find((c) => c.id === lastChapterId) ?? lastReadChapter ?? null;
  const hasProgress = readIds.length > 0;

  const markRead = useCallback(
    (id: string) => {
      setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [setReadIds],
  );

  const toggleRead = useCallback(
    (id: string) => {
      setReadIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );
    },
    [setReadIds],
  );

  const resetProgress = useCallback(() => {
    setReadIds([]);
    setChecked({});
  }, [setReadIds, setChecked]);

  const restart = useCallback(() => {
    resetProgress();
    setLastChapterId("");
    // navega sem marcar o capítulo atual como lido (senão o reset é anulado)
    setNavNonce((n) => n + 1);
    navigate(chapterIdOf("prefacio"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetProgress, setLastChapterId, navigate]);

  useReadTracker(current?.id ?? "", () => {
    if (current) markRead(current.id);
  });

  // rolagem: topo do capítulo ou trecho buscado
  // (sem navNonce nas deps: o efeito deve rodar somente quando a ROTA mudar,
  //  senão o scrollTarget é consumido antes do capítulo alvo renderizar)
  useEffect(() => {
    if (scrollTarget) {
      let cancelled = false;
      let tries = 0;
      // o capítulo alvo pode ainda não ter renderizado quando o hash muda;
      // tenta localizar o elemento por até ~600ms antes de desistir
      const attempt = () => {
        if (cancelled) return;
        const el = document.getElementById(scrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.classList.add("rounded", "ring-2", "ring-primary/40");
          window.setTimeout(
            () => el.classList.remove("rounded", "ring-2", "ring-primary/40"),
            1800,
          );
          setScrollTarget(null);
          return;
        }
        if (++tries < 10) {
          window.setTimeout(attempt, 60);
        } else {
          setScrollTarget(null);
        }
      };
      const raf = requestAnimationFrame(attempt);
      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
      };
    }
    window.scrollTo({ top: 0 });
  }, [route.chapterId, route.view]);

  /** Rola até um bloco e o destaca; tenta por até ~1,2s (render do capítulo). */
  const scrollToBlock = useCallback((blockId: string) => {
    let tries = 0;
    const attempt = () => {
      const el = document.getElementById(blockId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("rounded", "ring-2", "ring-primary/40");
        window.setTimeout(
          () => el.classList.remove("rounded", "ring-2", "ring-primary/40"),
          1800,
        );
        return;
      }
      if (++tries < 20) window.setTimeout(attempt, 60);
    };
    window.setTimeout(attempt, 80);
  }, []);

  /** Monta a hash de destino de um capítulo ("" = capa). */
  const chapterIdOf = useCallback(
    (chapterId: string) =>
      chapterId === ""
        ? "/"
        : chapterId === "aprenda-mais"
          ? "/aprenda-mais"
          : `/capitulo/${chapterId}`,
    [],
  );

  /** Navega; se o destino for a página atual, força o scroll ao topo. */
  const goTo = useCallback(
    (chapterId: string) => {
      if (current) markRead(current.id);
      if (chapterId !== "") setLastChapterId(chapterId);
      const destino = chapterIdOf(chapterId);
      if (window.location.hash === `#${destino}` || window.location.hash === `#/${destino}`) {
        window.scrollTo({ top: 0 });
      }
      navigate(destino);
    },
    [current, markRead, navigate, setLastChapterId, chapterIdOf],
  );

  const goHome = useCallback(() => {
    setNavNonce((n) => n + 1);
    navigate("/");
  }, [navigate]);

  const goToGlossary = useCallback(
    (term?: string) => {
      navigate(term ? `/glossario?termo=${encodeURIComponent(term)}` : "/glossario");
    },
    [navigate],
  );

  const onToggleCheck = useCallback(
    (id: string, value: boolean) => {
      setChecked((prev) => ({ ...prev, [id]: value }));
    },
    [setChecked],
  );

  const onSelectSearch = useCallback(
    (chapterId: string, blockId: string) => {
      setSearchOpen(false);
      if (chapterId !== "") setLastChapterId(chapterId);
      const destino = chapterIdOf(chapterId);
      navigate(destino);
      // rola/destaca o trecho após a navegação (retry interno)
      scrollToBlock(blockId);
    },
    [navigate, setLastChapterId, chapterIdOf, scrollToBlock],
  );

  let content: ReactNode;
  if (route.view === "cover") {
    content = (
      <HeroCover
        chapters={chapters}
        onStart={() => goTo("prefacio")}
        onNavigate={goTo}
        onGlossary={() => goToGlossary()}
        hasProgress={hasProgress}
        lastChapter={lastChapter}
        onContinue={() => lastChapter && goTo(lastChapter.id)}
        onRestart={restart}
      />
    );
  } else if (current) {
    content = (
      <ChapterView
        chapter={current}
        glossary={BOOK.glossary}
        checked={checked}
        onToggleCheck={onToggleCheck}
        onOpenGlossary={goToGlossary}
        prev={prev}
        next={next}
        onNavigate={goTo}
        focusTerm={route.term}
        isRead={readIds.includes(current.id)}
        onToggleRead={toggleRead}
      />
    );
  } else {
    content = (
      <div className="py-24 text-center">
        <p className="text-sm text-muted-foreground">Capítulo não encontrado.</p>
      </div>
    );
  }

  const isChapterView = route.view !== "cover";

  return (
    <div className="min-h-screen bg-background">
      <Header
        theme={theme}
        onToggleTheme={toggle}
        fontSize={fontSize as FontSize}
        onFontSize={(s) => setFontSize(s)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setDrawerOpen(true)}
        progress={progress}
        onOpenPix={() => setPixOpen(true)}
      />

      <div className="mx-auto flex max-w-[110rem]">
        <aside
          className={
            collapsed
              ? "sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[76px] shrink-0 border-r border-border transition-[width] duration-200 lg:block"
              : "sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 border-r border-border transition-[width] duration-200 lg:block"
          }
        >
          <Sidebar
            chapters={chapters}
            currentId={route.chapterId || null}
            readIds={readIds}
            onNavigate={goTo}
            onHome={goHome}
            totalMinutes={totalMinutes}
            collapsed={collapsed}
            onToggleCollapsed={() => setCollapsed((v) => !v)}
            onResetProgress={resetProgress}
            onToggleRead={toggleRead}
            onOpenPix={() => setPixOpen(true)}
          />
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10">
          {isChapterView ? (
            <div className="mx-auto max-w-3xl">{content}</div>
          ) : (
            content
          )}
          <div className={isChapterView ? "mx-auto max-w-3xl" : ""}>
            <Footer />
          </div>
        </main>
      </div>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        chapters={chapters}
        currentId={route.chapterId || null}
        readIds={readIds}
        onNavigate={goTo}
        onHome={goHome}
        totalMinutes={totalMinutes}
        onResetProgress={resetProgress}
        onToggleRead={toggleRead}
        onOpenPix={() => {
          setDrawerOpen(false);
          setPixOpen(true);
        }}
      />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={onSelectSearch}
      />

      <PixModal open={pixOpen} onClose={() => setPixOpen(false)} />
    </div>
  );
}