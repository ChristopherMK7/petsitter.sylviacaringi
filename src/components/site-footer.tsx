import Link from "next/link";
import { CONTACT, instagramLink, waLink } from "@/lib/contact";
import { InstagramIcon, PawGlyph, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      <Reveal className="mx-auto mb-16 max-w-6xl rounded-2xl bg-primary-strong px-6 py-20 text-center sm:mb-24 sm:py-28">
        <PawGlyph className="mx-auto h-8 w-8 text-acid" />
        <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-on-primary sm:text-5xl">
          Seu pet merece o melhor cuidado enquanto você viaja ou trabalha.
        </h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={waLink("Olá, Sylvia! Gostaria de saber mais sobre o cuidado domiciliar para o meu pet.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-acid px-7 py-3.5 text-sm font-bold text-foreground shadow-md transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp
          </Link>
          <Link
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-on-primary/50 px-7 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:border-on-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
          >
            <InstagramIcon className="h-4 w-4" />
            Seguir no Instagram
          </Link>
        </div>
      </Reveal>

      <div className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>
            © {year} {CONTACT.name}. Todos os direitos reservados.
          </span>
          <span>Atendimento em {CONTACT.region}.</span>
        </div>
      </div>
    </footer>
  );
}
