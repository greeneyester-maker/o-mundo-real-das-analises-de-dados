import { ExternalLink } from "lucide-react";

const PORTFOLIO_URL = "https://jose-cabral-perfil-profissional.lovable.app/";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold">O Mundo Real das Análises de Dados: desmistificando o que acontece nos bastidores das empresas</p>
          <p className="text-xs text-muted-foreground">
            José Cabral · São Paulo, 2026 · Edição digital interativa — leitura completa na web.
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground/80">
            © 2026 José Cabral. Todos os direitos reservados. Proibida reprodução, obra
            derivada ou mineração de dados/IA sem autorização expressa. Marcas citadas
            pertencem a seus respectivos proprietários.
          </p>
        </div>
        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          Sobre o autor
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
