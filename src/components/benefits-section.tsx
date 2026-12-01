"use client";

import { useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AttentionIcon,
  ComfortIcon,
  RoutineIcon,
  SecurityIcon,
} from "./icons";
import { Reveal } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BENEFITS = [
  {
    icon: ComfortIcon,
    title: "Conforto de casa",
    description:
      "O pet não sai do ambiente dele, então fica longe do estresse de hotéis e creches.",
  },
  {
    icon: AttentionIcon,
    title: "Atenção individualizada",
    description:
      "Minha atenção fica toda com o seu animal, respeitando a personalidade e os limites dele.",
  },
  {
    icon: RoutineIcon,
    title: "Saúde e rotina mantidas",
    description:
      "Dieta, horários de sono e medicações continuam como sempre, sem mudanças bruscas.",
  },
  {
    icon: SecurityIcon,
    title: "Casa acompanhada",
    description:
      "Passo periodicamente pela residência, o que também deixa você mais tranquilo.",
  },
];

function handleIconMove(event: PointerEvent<HTMLDivElement>) {
  if (!window.matchMedia("(min-width: 1024px)").matches) return;
  const icon = event.currentTarget;
  const bounds = icon.getBoundingClientRect();
  const relX = event.clientX - (bounds.left + bounds.width / 2);
  const relY = event.clientY - (bounds.top + bounds.height / 2);
  gsap.to(icon, { x: relX * 0.35, y: relY * 0.35, duration: 0.4, ease: "power3.out" });
}

function handleIconLeave(event: PointerEvent<HTMLDivElement>) {
  gsap.to(event.currentTarget, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
}

export function BenefitsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const media = gsap.matchMedia();

      media.add({ all: "all", reduceMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
        if (context.conditions?.reduceMotion) return;

        gsap.utils.toArray<HTMLElement>("[data-benefit-line]", section).forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              duration: 0.9,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: line,
                start: "top 88%",
                toggleActions: "play none none none",
                once: true,
              },
            },
          );
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
            Por que escolher o cuidado domiciliar?
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {BENEFITS.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 90} className="group relative flex gap-5 pt-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-primary/20" />
              <span
                data-benefit-line
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-primary"
              />
              <div
                onPointerMove={handleIconMove}
                onPointerLeave={handleIconLeave}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-acid"
              >
                <benefit.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg leading-none tracking-[-0.02em] text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
