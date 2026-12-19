import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Linkedin, Mail, MessageCircle, QrCode, Share2, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";

const SITE = "https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/";
const LIVRO = "O Mundo Real das Análises de Dados";

interface ShareButtonProps {
  chapterId: string;
  chapterLabel: string;
  chapterTitle: string;
}

export function ShareButton({ chapterId, chapterLabel, chapterTitle }: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  const url = SITE + "#/capitulo/" + chapterId;
  const texto = chapterLabel + " — " + chapterTitle + " · " + LIVRO + ", de José Cabral";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* silencioso */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  const nativo = typeof navigator !== "undefined" && typeof navigator.share === "function";

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="gap-1.5 text-muted-foreground hover:text-foreground"
        onClick={() => setOpen(true)}
        aria-label={"Compartilhar " + chapterLabel}
      >
        <Share2 className="h-4 w-4" />
        <span className="hidden sm:inline">Compartilhar</span>
      </Button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
            <div
              className="animate-fade-in absolute inset-0 bg-ink/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div
              className="animate-slide-up relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Compartilhar"
            >
              <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    <Share2 className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold leading-tight">Compartilhar</h2>
                    <p className="text-xs text-muted-foreground">
                      {chapterLabel} — {chapterTitle}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="iconSm" onClick={() => setOpen(false)} aria-label="Fechar">
                  <X className="h-4 w-4" />
                </Button>
              </header>

              <div className="px-5 py-5">
                <div>
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    Link deste capítulo
                  </span>
                  <div className="flex items-stretch gap-2">
                    <code className="min-w-0 flex-1 truncate rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                      {url}
                    </code>
                    <Button onClick={copy} className="shrink-0 gap-1.5">
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? "Copiado!" : "Copiar"}
                    </Button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button variant="outline" className="gap-2" asChild>
                    <a
                      href={"https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                  <Button variant="outline" className="gap-2" asChild>
                    <a
                      href={"https://wa.me/?text=" + encodeURIComponent(texto + " " + url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" className="gap-2" asChild>
                    <a
                      href={"mailto:?subject=" + encodeURIComponent(texto) + "&body=" + encodeURIComponent(url)}
                    >
                      <Mail className="h-4 w-4" />
                      E-mail
                    </a>
                  </Button>
                  {nativo && (
                    <Button
                      variant="outline"
                      className="gap-2"
                      onClick={async () => {
                        try {
                          await navigator.share({ title: texto, text: texto, url });
                        } catch {
                          /* cancelado */
                        }
                      }}
                    >
                      <Share2 className="h-4 w-4" />
                      Mais…
                    </Button>
                  )}
                </div>

                <div className="mt-5 flex flex-col items-center">
                  <div className="rounded-lg bg-white p-3 shadow-sm ring-1 ring-border">
                    <QRCodeSVG
                      value={url}
                      size={148}
                      level="M"
                      marginSize={1}
                      bgColor="#FFFFFF"
                      fgColor="#000000"
                      title={"QR Code — " + chapterLabel}
                    />
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <QrCode className="h-3 w-3" />
                    Aponte a câmera do celular para o QR Code
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}