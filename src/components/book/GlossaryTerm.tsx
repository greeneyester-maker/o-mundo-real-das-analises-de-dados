import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookOpen, Building2 } from "lucide-react";
import type { GlossaryEntry } from "@/data/types";
import { cn } from "@/lib/utils";

interface GlossaryTermProps {
  display: string;
  entry: GlossaryEntry | null;
  onOpenGlossary?: (term: string) => void;
}

const HOVER_DELAY = 140;
const CLOSE_DELAY = 220;

export function GlossaryTerm({ display, entry, onOpenGlossary }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const updatePosition = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cardWidth = Math.min(320, window.innerWidth - 24);
    const cardHeight = 190;
    let left = r.left + r.width / 2 - cardWidth / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - cardWidth - 12));
    let top = r.bottom + 8;
    if (top + cardHeight > window.innerHeight - 8) {
      top = Math.max(8, r.top - cardHeight - 8);
    }
    setCoords({ top, left });
  }, []);

  const clearOpenTimer = useCallback(() => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    openTimer.current = null;
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const show = useCallback(() => {
    clearOpenTimer();
    openTimer.current = window.setTimeout(() => {
      updatePosition();
      setOpen(true);
    }, HOVER_DELAY);
  }, [updatePosition]);

  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
  }, []);

  const hideNow = useCallback(() => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => hideNow();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, hideNow]);

  useEffect(
    () => () => {
      if (openTimer.current) window.clearTimeout(openTimer.current);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  if (!entry) {
    return <span>{display.replace(/\*$/, "").trim()}</span>;
  }

  const Icon = BookOpen;
  const rotulo = display.replace(/\*$/, "").trim();

  return (
    <>
      <span
        ref={spanRef}
        role="button"
        tabIndex={0}
        data-open={open}
        className="glossary-term"
        onMouseEnter={show}
        onMouseLeave={scheduleClose}
        onClick={(e) => {
          e.stopPropagation();
          if (open) hideNow();
          else {
            cancelClose();
            updatePosition();
            setOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            updatePosition();
            setOpen((v) => !v);
          }
          if (e.key === "Escape") hideNow();
        }}
      >
        {rotulo}
      </span>
      {open &&
        coords &&
        createPortal(
          <div
            className="glossary-pop fixed z-50"
            style={{ top: coords.top, left: coords.left, width: Math.min(320, window.innerWidth - 24) }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="rounded-lg border border-border bg-popover p-3.5 text-popover-foreground shadow-[0_10px_25px_-5px_rgba(15,23,42,0.18)]">
              <div className="mb-1 flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-primary" />
                <span className="text-sm font-bold">{entry.term}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {entry.definition}
              </p>
              {onOpenGlossary && (
                <button
                  type="button"
                  className="mt-2 text-[11px] font-semibold text-primary hover:underline"
                  onClick={() => {
                    hideNow();
                    onOpenGlossary(entry.term);
                  }}
                >
                  Ver no glossário completo
                </button>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/** Etiqueta de empresa: mesma mecanica do glossario, icone de predio. */
export function CompanyLabelTerm({ display, label }: { display: string; label: string | null }) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const updatePosition = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cardWidth = Math.min(300, window.innerWidth - 24);
    let left = r.left + r.width / 2 - cardWidth / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - cardWidth - 12));
    let top = r.bottom + 8;
    if (top + 190 > window.innerHeight - 8) top = Math.max(8, r.top - 190 - 8);
    setCoords({ top, left });
  }, []);

  const show = useCallback(() => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => {
      updatePosition();
      setOpen(true);
    }, HOVER_DELAY);
  }, [updatePosition]);

  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => {
      if (openTimer.current) window.clearTimeout(openTimer.current);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(
    () => () => {
      if (openTimer.current) window.clearTimeout(openTimer.current);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  if (!label) return <span>{display}</span>;

  return (
    <>
      <span
        ref={spanRef}
        role="button"
        tabIndex={0}
        data-open={open}
        className="glossary-term company-term"
        onMouseEnter={show}
        onMouseLeave={scheduleClose}
        onClick={(e) => {
          e.stopPropagation();
          if (open) setOpen(false);
          else {
            updatePosition();
            setOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            updatePosition();
            setOpen((v) => !v);
          }
          if (e.key === "Escape") setOpen(false);
        }}
      >
        {display}
      </span>
      {open &&
        coords &&
        createPortal(
          <div
            className="glossary-pop fixed z-50"
            style={{ top: coords.top, left: coords.left, width: Math.min(300, window.innerWidth - 24) }}
            onMouseEnter={() => {
              if (closeTimer.current) window.clearTimeout(closeTimer.current);
            }}
            onMouseLeave={scheduleClose}
          >
            <div className="rounded-lg border border-border bg-popover p-3.5 text-popover-foreground shadow-[0_10px_25px_-5px_rgba(15,23,42,0.18)]">
              <div className="mb-1 flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-primary" />
                <span className="text-sm font-bold">{display}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{label}</p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}