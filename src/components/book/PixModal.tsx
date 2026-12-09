import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, HeartHandshake, QrCode, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { PIX_BENEFICIARY, PIX_CITY, PIX_PAYLOAD } from "@/lib/pix";

interface PixModalProps {
  open: boolean;
  onClose: () => void;
}

export function PixModal({ open, onClose }: PixModalProps) {
  const [copied, setCopied] = useState(false);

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

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  if (!open) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PIX_PAYLOAD);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PIX_PAYLOAD;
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

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div
        className="animate-fade-in absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className="animate-slide-up relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Apoiar o autor"
      >
        <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <HeartHandshake className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-bold leading-tight">Apoiar o autor</h2>
              <p className="text-xs text-muted-foreground">
                Qualquer valor ajuda a manter a obra acessível
              </p>
            </div>
          </div>
          <Button variant="ghost" size="iconSm" onClick={onClose} aria-label="Fechar">
            <X className="h-4 w-4" />
          </Button>
        </header>

        <div className="px-5 py-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Se este livro trouxe clareza para o seu trabalho, apoie com qualquer valor via Pix.
            O pagamento é instantâneo e vai direto para{" "}
            <span className="font-semibold text-foreground">{PIX_BENEFICIARY}</span> ({PIX_CITY}).
          </p>

          <div className="mt-5 flex justify-center">
            <div className="rounded-lg bg-white p-3 shadow-sm ring-1 ring-border">
              <QRCodeSVG
                value={PIX_PAYLOAD}
                size={188}
                level="M"
                marginSize={1}
                bgColor="#FFFFFF"
                fgColor="#000000"
                title="Pix Copia e Cola"
              />
            </div>
          </div>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
            <QrCode className="h-3 w-3" />
            Aponte a câmera do celular para o QR Code
          </p>

          <div className="mt-5">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground">
              Pix Copia e Cola
            </span>
            <div className="flex items-stretch gap-2">
              <code className="min-w-0 flex-1 truncate rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {PIX_PAYLOAD}
              </code>
              <Button onClick={copy} className="shrink-0 gap-1.5">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Código copiado!" : "Copiar código Pix"}
              </Button>
            </div>
          </div>
        </div>

        <footer className="border-t border-border px-5 py-3 text-center text-[11px] text-muted-foreground">
          Obrigado por apoiar a leitura independente. — José Cabral
        </footer>
      </div>
    </div>,
    document.body,
  );
}