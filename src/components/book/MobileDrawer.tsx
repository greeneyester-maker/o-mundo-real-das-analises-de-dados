import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "./Sidebar";
import type { Chapter } from "@/data/types";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  chapters: Chapter[];
  currentId: string | null;
  readIds: string[];
  onNavigate: (chapterId: string) => void;
  onHome: () => void;
  totalMinutes: number;
  onResetProgress: () => void;
  onToggleRead: (chapterId: string) => void;
  onOpenPix: () => void;
}

export function MobileDrawer({
  open,
  onClose,
  chapters,
  currentId,
  readIds,
  onNavigate,
  onHome,
  totalMinutes,
  onResetProgress,
  onToggleRead,
  onOpenPix,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="animate-fade-in absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="animate-slide-up absolute inset-y-0 left-0 w-[19rem] max-w-[88vw] border-r border-border bg-background shadow-2xl">
        <Button
          variant="ghost"
          size="iconSm"
          className="absolute right-3 top-3 z-10"
          onClick={onClose}
          aria-label="Fechar sumário"
        >
          <X className="h-4 w-4" />
        </Button>
        <div className="h-full overflow-y-auto pt-2">
          <Sidebar
            chapters={chapters}
            currentId={currentId}
            readIds={readIds}
            onNavigate={(id) => {
              onNavigate(id);
              onClose();
            }}
            onHome={() => {
              onHome();
              onClose();
            }}
            totalMinutes={totalMinutes}
            collapsed={false}
            onToggleCollapsed={() => {}}
            onResetProgress={onResetProgress}
            onToggleRead={onToggleRead}
            onOpenPix={onOpenPix}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}