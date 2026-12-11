import { ExternalLink, Eye, EyeOff, Menu, Moon, Search, Sun, Type } from "lucide-react";
import { BookLogo } from "@/components/book/BookLogo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Progress } from "@/components/ui/progress";
import { SupportButton } from "@/components/book/SupportButton";
import { LinkedInIcon } from "@/components/book/LinkedInIcon";
import { cn } from "@/lib/utils";
import { toggleFocusMode, useFocusMode } from "@/lib/focusMode";

const PORTFOLIO_URL = "https://greeneyester-maker.github.io/jose-cabral";
const LINKEDIN_URL = "https://www.linkedin.com/in/jos%C3%A9-cabral-81721a8a";

export type FontSize = "p" | "m" | "g";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  fontSize: FontSize;
  onFontSize: (s: FontSize) => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  progress: number;
  onOpenPix: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  fontSize,
  onFontSize,
  onOpenSearch,
  onOpenMenu,
  progress,
  onOpenPix,
}: HeaderProps) {
  const focus = useFocusMode();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[var(--header-surface)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[100rem] items-center gap-2 px-4 lg:px-6">
        <Button
          variant="ghost"
          size="iconSm"
          className="lg:hidden"
          onClick={onOpenMenu}
          aria-label="Abrir sumário"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <a href="#/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <BookLogo className="h-[18px] w-[18px]" />
          </span>
          <span className="hidden min-w-0 flex-col leading-none sm:flex">
            <span className="truncate text-[13px] font-extrabold tracking-tight">
              O Mundo Real das Análises de Dados
            </span>
            <span className="truncate text-[10px] font-medium text-muted-foreground">
              José Cabral · edição digital
            </span>
          </span>
        </a>

        <div className="flex-1" />

        {/* Apoiar o autor · Buscar — grupo alinhado, compacto no mobile */}
        {/* (o atalho "Início / Capa" migrou para o topo da barra lateral) */}
        <div className="flex items-center gap-1.5">
          <SupportButton compact onSupport={onOpenPix} />
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden h-8 items-center gap-2 rounded-md border border-border bg-transparent px-2.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground md:inline-flex"
            aria-label="Buscar no livro"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Buscar no livro…</span>
            <Kbd>Ctrl K</Kbd>
          </button>
          <Button
            variant="ghost"
            size="iconSm"
            className="md:hidden"
            onClick={onOpenSearch}
            aria-label="Buscar no livro"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>

        <div
          className="flex shrink-0 items-center gap-0.5 rounded-md border border-border p-0.5"
          role="group"
          aria-label="Tamanho da fonte"
        >
          <span className="hidden px-1 text-muted-foreground sm:block">
            <Type className="h-3.5 w-3.5" />
          </span>
          {(["p", "m", "g"] as FontSize[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onFontSize(s)}
              className={cn(
                "inline-flex h-6 min-w-6 items-center justify-center rounded px-1.5 text-[11px] font-bold uppercase transition-colors",
                fontSize === s
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
              aria-pressed={fontSize === s}
              title={`Fonte ${s.toUpperCase()}`}
            >
              {s}
            </button>
          ))}
        </div>

        <Button
          variant="ghost"
          size="iconSm"
          onClick={toggleFocusMode}
          aria-pressed={focus}
          aria-label={
            focus
              ? "Desativar Modo Foco (mostrar ilustrações)"
              : "Ativar Modo Foco (ocultar imagens)"
          }
          title={
            focus
              ? "Modo Foco ativo — clique para mostrar as ilustrações"
              : "Modo Foco (ocultar imagens)"
          }
          className={focus ? "text-primary hover:bg-primary/10 hover:text-primary" : undefined}
        >
          {focus ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>

        <Button
          variant="ghost"
          size="iconSm"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          title={theme === "dark" ? "Modo claro" : "Modo escuro"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden lg:inline-flex")}
        >
          Sobre o autor
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn de José Cabral"
          title="LinkedIn"
          className={cn(
            buttonVariants({ variant: "ghost", size: "iconSm" }),
            "shrink-0 text-muted-foreground hover:text-primary",
          )}
        >
          <LinkedInIcon className="h-4 w-4" />
        </a>
      </div>
      <Progress value={progress} className="absolute bottom-0 left-0 h-0.5 rounded-none" />
    </header>
  );
}