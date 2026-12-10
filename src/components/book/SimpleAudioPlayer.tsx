import { useCallback, useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { SPEEDS, clearActiveAudio, fmt, pauseActiveAudio, setActiveAudio } from "@/lib/audioBus";

/**
 * Player de audio de faixa unica (sem seletor Resumo/Podcast), para os audios
 * que nao sao de capitulo: as boas-vindas da capa e o encerramento do
 * "Aprenda Mais".
 *
 * Mesma linguagem visual e os mesmos cuidados do player dos capitulos:
 * - um audio por vez (registro compartilhado em @/lib/audioBus);
 * - pausa sozinho ao desmontar (troca de pagina/capitulo);
 * - nunca dispara reproducao automatica;
 * - arquivo ausente ou com falha de carregamento: aviso discreto no lugar dos
 *   controles — a tela nao quebra.
 */

interface SimpleAudioPlayerProps {
  /** Caminho do arquivo (public/audios, via import.meta.env.BASE_URL). */
  src: string;
  /** Nome da faixa, exibido no cartao. */
  titulo: string;
  /** Linha de apoio abaixo do titulo. */
  legenda?: string;
  className?: string;
}

export function SimpleAudioPlayer({ src, titulo, legenda, className }: SimpleAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [failed, setFailed] = useState(false);

  // Pausa ao desmontar (troca de pagina / capitulo) e libera o registro.
  useEffect(() => {
    const el = audioRef.current;
    return () => {
      if (el) el.pause();
      clearActiveAudio(el);
    };
  }, []);

  const fail = useCallback(() => {
    const el = audioRef.current;
    if (el) el.pause();
    setPlaying(false);
    setFailed(true);
  }, []);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      pauseActiveAudio();
      setActiveAudio(el);
      el.play()
        .then(() => setPlaying(true))
        .catch(() => fail());
    } else {
      el.pause();
      setPlaying(false);
    }
  }, [fail]);

  const cycleSpeed = useCallback(() => {
    const el = audioRef.current;
    const next = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length];
    setSpeed(next);
    if (el) el.playbackRate = next;
  }, [speed]);

  const seek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = audioRef.current;
      if (!el || !duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      el.currentTime = pct * duration;
      setCurrent(el.currentTime);
    },
    [duration],
  );

  if (!src || failed) {
    return (
      <div className={cn("mt-6 flex items-center gap-2.5 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground", className)}>
        <Headphones className="h-4 w-4 shrink-0" />
        <span>Áudio em breve</span>
      </div>
    );
  }

  const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  return (
    <section className={cn("mt-6 rounded-lg border border-border bg-card/60 px-4 py-3", className)}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Headphones className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-tight">{titulo}</p>
          {legenda && <p className="text-[11px] leading-snug text-muted-foreground">{legenda}</p>}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pausar ${titulo}` : `Ouvir ${titulo}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
        </button>
        <div className="min-w-0 flex-1">
          <div
            role="presentation"
            onClick={seek}
            className="group h-1.5 w-full cursor-pointer rounded-full bg-accent"
            aria-label="Progresso do áudio"
          >
            <div className="relative h-full rounded-full bg-primary" style={{ width: `${pct}%` }}>
              <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] tabular-nums text-muted-foreground">
            <span>{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={cycleSpeed}
          className="inline-flex h-7 min-w-11 items-center justify-center rounded-md border border-border px-2 text-[11px] font-bold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          aria-label={`Velocidade de reprodução: ${speed}x. Clique para alternar`}
          title="Velocidade de reprodução"
        >
          {speed}x
        </button>
      </div>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onError={fail}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          setFailed(false);
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </section>
  );
}