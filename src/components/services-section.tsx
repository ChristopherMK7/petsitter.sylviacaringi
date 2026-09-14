"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HouseVisitIcon,
  MedicineIcon,
  ReportIcon,
  WalkIcon,
} from "./icons";
import { Reveal } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SERVICES = [
  {
    icon: HouseVisitIcon,
    image: "/images/care/visitas.png",
    alt: "Sylvia fazendo uma visita personalizada e cuidando de pets em casa",
    title: "Visitas Personalizadas",
    description:
      "Alimentação, troca de água fresca, higienização de caixas de areia ou tapetes higiênicos e muita interação e brincadeiras.",
  },
  {
    icon: WalkIcon,
    image: "/images/care/passeios.png",
    alt: "Sylvia passeando com um cachorro em uma rua arborizada",
    title: "Passeios Revigorantes",
    description:
      "Exercício adaptado ao porte e energia do cão, garantindo gasto de energia saudável e segurança em cada passeio.",
  },
  {
    icon: ReportIcon,
    image: "/images/care/monitoramento.png",
    alt: "Sylvia registrando uma atualização enquanto cuida de cães e gatos",
    title: "Monitoramento & Relatórios",
    description:
      "Envio de fotos, vídeos diários e checklist de cada visita para que você acompanhe tudo de onde estiver.",
  },
  {
    icon: MedicineIcon,
    image: "/images/care/saude.png",
    alt: "Sylvia acompanhando a rotina de saúde de um cachorro",
    title: "Medicamentos & Rotina de Saúde",
    description:
      "Cumprimento rigoroso de horários de remédios, alimentação especial e cuidados veterinários prévios.",
  },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-service-card]",
        section,
      );
      const progressItems = gsap.utils.toArray<HTMLElement>(
        "[data-service-progress]",
        section,
      );
      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          if (!context.conditions?.desktop || context.conditions?.reduceMotion) {
            gsap.set(cards, { clearProps: "all" });
            gsap.set(progressItems, { clearProps: "all" });
            return;
          }

          gsap.set(cards, {
            autoAlpha: 0,
            y: 72,
            scale: 0.965,
            pointerEvents: "none",
          });
          gsap.set(cards[0], {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            pointerEvents: "auto",
          });
          gsap.set(progressItems, {
            autoAlpha: 0.34,
            scaleX: 0.62,
            transformOrigin: "left center",
          });
          gsap.set(progressItems[0], { autoAlpha: 1, scaleX: 1 });

          const timeline = gsap.timeline({
            defaults: { duration: 0.55, ease: "power3.out" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${Math.max(cards.length - 1, 1) * 100}%`,
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          cards.forEach((card, index) => {
            if (index === 0) return;
            const previousCard = cards[index - 1];
            const previousProgress = progressItems[index - 1];
            const currentProgress = progressItems[index];

            timeline
              .to(previousCard, {
                autoAlpha: 0,
                y: -46,
                scale: 0.985,
                pointerEvents: "none",
              })
              .to(previousProgress, { autoAlpha: 0.34, scaleX: 0.62 }, "<")
              .fromTo(
                card,
                { autoAlpha: 0, y: 72, scale: 0.965, pointerEvents: "none" },
                { autoAlpha: 1, y: 0, scale: 1, pointerEvents: "auto" },
                "<0.16",
              )
              .to(currentProgress, { autoAlpha: 1, scaleX: 1 }, "<");
          });

          return () => timeline.kill();
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="servicos"
      className="relative w-screen overflow-hidden bg-background py-24 sm:py-32 lg:h-svh lg:py-0"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col px-6 lg:min-h-svh lg:justify-center">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <Reveal className="max-w-xl">
            <p className="text-sm font-bold text-primary">
              Cuidado em camadas
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.04em] text-balance text-foreground sm:text-5xl lg:text-6xl">
              Nossos serviços
            </h2>
            <p className="mt-5 text-pretty text-muted-foreground sm:text-lg">
              Cuidado sob medida para cada pet, com atenção em cada detalhe da
              rotina.
            </p>
            <div
              className="mt-10 hidden max-w-xs flex-col gap-3 lg:flex"
              aria-hidden="true"
            >
              {SERVICES.map((service) => (
                <div
                  key={service.title}
                  data-service-progress
                  className="h-1.5 origin-left rounded-full bg-primary"
                />
              ))}
            </div>
          </Reveal>

          <div className="relative grid gap-6 sm:grid-cols-2 sm:gap-8 lg:block lg:h-[min(76svh,760px)]">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="h-full lg:absolute lg:inset-0"
              >
                <article
                  data-service-card
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card shadow-[0_18px_44px_rgba(16,31,70,0.11)] transition-shadow duration-300 hover:shadow-[0_24px_58px_rgba(16,31,70,0.15)] lg:grid lg:grid-rows-[1fr_auto]"
                >
                  <div className="flex min-h-64 items-center justify-center bg-muted p-4 sm:min-h-72 lg:min-h-0 lg:p-6">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      width={1122}
                      height={1403}
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 55vw"
                      className="block h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </div>
                  <div className="flex flex-1 p-7 sm:p-8 lg:p-9">
                    <div className="max-w-lg">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary/10 text-primary">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-2xl leading-[1.04] tracking-[-0.03em] text-card-foreground sm:text-3xl lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground lg:text-lg">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
