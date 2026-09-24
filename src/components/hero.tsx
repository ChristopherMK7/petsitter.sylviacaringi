import Link from "next/link";
import Image from "next/image";
import { CONTACT, instagramLink, waLink } from "@/lib/contact";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <div
        data-parallax-blob
        aria-hidden="true"
        className="absolute -top-6 -left-10 h-28 w-28 rounded-full bg-acid"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <Reveal className="max-w-xl text-left">
          <p className="text-sm font-bold text-primary">Cuidado com tempo, atenção e muito afeto.</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.04em] text-balance text-foreground sm:text-6xl lg:text-7xl">
            Pet Sitter de confiança no{" "}
            <span className="text-primary">conforto do seu lar</span>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cuidado humanizado, passeios revigorantes e atenção exclusiva
            para cães e gatos quando você precisar se ausentar. Cuidado que
            acolhe, amor que permanece.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
            <Link
              href={waLink(
                "Olá, Sylvia! Gostaria de agendar uma consulta gratuita para o meu pet.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-strong px-7 py-3.5 text-sm font-bold text-on-primary shadow-[0_10px_22px_rgba(66,108,255,0.28)] transition-[transform,filter] hover:-translate-y-0.5 hover:brightness-90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar Consulta Gratuita
            </Link>
            <Link
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <InstagramIcon className="h-4 w-4" />
              @{CONTACT.instagramHandle}
            </Link>
          </div>

          <p className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            Viaje com o coração tranquilo — seu pet em mãos carinhosas e
            responsáveis.
          </p>
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-xl">
          <HeroVisual className="relative">
            <div
              data-parallax-photo
              className="relative aspect-[3/4] overflow-hidden rounded-t-[11rem] rounded-b-2xl bg-muted shadow-[0_20px_38px_rgba(16,31,70,0.16)] sm:aspect-[4/5] sm:rounded-t-[14rem]"
            >
              <Image
                src="/images/care/sylvia-hero.png"
                alt="Sylvia cuidando de um cachorro e um gato no conforto de casa"
                fill
                preload
                sizes="(max-width: 1023px) 90vw, 46vw"
                className="object-cover object-[64%_center]"
              />
            </div>
            <div
              data-parallax-badge
              className="absolute right-2 bottom-5 flex h-32 w-32 -rotate-6 flex-col items-center justify-center rounded-full bg-acid p-4 text-center shadow-lg sm:right-[-0.4rem] sm:bottom-16"
            >
              <p className="font-display text-base leading-none tracking-[-0.04em] text-foreground">Rotina que acolhe</p>
              <p className="mt-2 text-[11px] leading-tight text-foreground">cada pet tem seu ritmo</p>
            </div>
          </HeroVisual>
        </Reveal>
      </div>
    </section>
  );
}
