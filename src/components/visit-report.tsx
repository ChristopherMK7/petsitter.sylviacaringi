import { cn } from "@/lib/utils";
import { PawGlyph } from "./icons";

const ITEMS = ["Comida e água fresca", "Passeio de 30 minutos", "Remédio das 15h dado"];

/** Illustrative sample of the report a tutor receives after each visit (not real data). */
export function VisitReport({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-[0_16px_36px_rgba(44,32,28,0.16)]",
        className,
      )}
    >
      <figcaption className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <PawGlyph className="h-3.5 w-3.5 text-primary-strong" />
          Relatório da visita
        </span>
        <span>14h32</span>
      </figcaption>
      <p className="mt-3 font-display text-lg leading-tight">A Mel está ótima.</p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {ITEMS.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4 shrink-0 rounded-full bg-primary/10 p-0.5 text-primary-strong"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m3.5 8.5 3 3 6-7" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-border pt-2 text-[11px] text-muted-foreground">
        Exemplo ilustrativo do que você recebe
      </p>
    </figure>
  );
}
