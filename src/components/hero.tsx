import Link from "next/link";
import Image from "next/image";
import { CONTACT, instagramLink, waLink } from "@/lib/contact";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { VisitReport } from "./visit-report";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <Reveal className="max-w-xl text-left">
          <p className="text-sm font-bold text-primary-strong">
            Pet sitter e dog walker · {CONTACT.region}
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-6xl lg:text-7xl">
            Seu pet fica em casa.{" "}
            <span className="text-primary-strong">Eu cuido dele por você.</span>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Visitas e passeios para cães e gatos, sempre com a mesma pessoa.
            Depois de cada visita você recebe fotos e um relatório. Cuidado que
            acolhe, amor que permanece.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
            <Link
              href={waLink(
                "Olá, Sylvia! Gostaria de agendar uma consulta gratuita para o meu pet.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-strong px-7 py-3.5 text-sm font-bold text-on-primary shadow-[0_10px_22px_rgba(192,92,61,0.28)] transition-[transform,filter] hover:-translate-y-0.5 hover:brightness-90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar visita de apresentação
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
            A primeira visita é gratuita e sem compromisso.
          </p>
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-xl">
          <div className="relative pb-8">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[11rem] rounded-b-2xl bg-muted shadow-[0_20px_38px_rgba(44,32,28,0.16)] sm:rounded-t-[14rem]">
              <Image
                src="/images/care/sylvia-hero.png"
                alt="Sylvia sentada no chão da sala, fazendo carinho em um golden retriever, com um gato ao lado"
                fill
                preload
                sizes="(max-width: 1023px) 90vw, 46vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
            <VisitReport className="absolute bottom-0 left-3 w-60 sm:-left-8 sm:w-64" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
