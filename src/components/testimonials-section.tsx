import Link from "next/link";
import { waLink } from "@/lib/contact";
import { ReportIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

/**
 * NOT rendered in page.tsx on purpose: an empty testimonials block hurts trust.
 * Add <TestimonialsSection /> back after #galeria once real depoimentos exist.
 * No real pet-sitting testimonials exist yet (see PRODUCT.md "Evidence on
 * Hand") — this ships as an honest placeholder, not fabricated quotes.
 * Replace with real depoimentos (name, quote, source) as soon as Sylvia has
 * them. The panel below explains what will fill this space instead of
 * showing a bare "coming soon" grid, and offers a next step so the
 * trust gap doesn't stall the visitor right before the FAQ/CTA.
 */
export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
            O que dizem os tutores
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Em breve, relatos reais de tutores e fotos dos pets atendidos.
          </p>
        </Reveal>

        <Reveal
          delay={90}
          className="mt-14 flex flex-col items-center gap-5 rounded-2xl border border-dashed border-primary/40 bg-card px-8 py-14 text-center shadow-[0_14px_34px_rgba(44,32,28,0.07)]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary-strong">
            <ReportIcon className="h-6 w-6" />
          </span>
          <div className="max-w-md">
            <p className="font-display text-lg leading-none tracking-[-0.02em] text-foreground">
              Os primeiros depoimentos estão a caminho
            </p>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              Cada visita gera um relatório com fotos e checklist para o
              tutor. Enquanto os depoimentos não chegam, chame a Sylvia no
              WhatsApp e conheça o processo antes de decidir.
            </p>
          </div>
          <Link
            href={waLink(
              "Olá, Sylvia! Ainda não vi depoimentos no site. Pode me contar como funciona o acompanhamento das visitas?",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Perguntar como funciona
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
