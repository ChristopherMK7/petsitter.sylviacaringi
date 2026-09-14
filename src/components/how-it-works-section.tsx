"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STEPS = [
  {
    number: "1",
    title: "Contato Inicial",
    description:
      "Você nos conta sobre as necessidades do seu pet e as datas desejadas.",
  },
  {
    number: "2",
    title: "Visita Técnica de Apresentação",
    description:
      "Encontro presencial sem custo ou obrigação para nos conhecermos e alinharmos os detalhes da rotina.",
  },
  {
    number: "3",
    title: "Período de Atendimento",
    description:
      "Visitas pontuais com registro completo em fotos e vídeos, do início ao fim.",
  },
  {
    number: "4",
    title: "Retorno Tranquilo",
    description:
      "Seu pet feliz, calmo e esperando por você no conforto do lar.",
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const line = section.querySelector<HTMLElement>("[data-timeline-line]");
      const nodes = gsap.utils.toArray<HTMLElement>("[data-timeline-node]", section);
      const media = gsap.matchMedia();

      media.add(
        { all: "all", desktop: "(min-width: 1024px)", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) return;
          const triggerOptions = () => ({
            trigger: section,
            start: "top 68%",
            once: true,
          });

          if (context.conditions?.desktop && line) {
            gsap.fromTo(
              line,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 1.05, ease: "power2.inOut", scrollTrigger: triggerOptions() },
            );
          }

          gsap.from(nodes, {
            autoAlpha: 0,
            y: 22,
            scale: 0.65,
            duration: 0.65,
            ease: "back.out(1.8)",
            stagger: 0.16,
            clearProps: "transform,visibility",
            scrollTrigger: triggerOptions(),
          });
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="como-funciona" className="overflow-hidden bg-foreground py-24 text-on-primary sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[0.98] tracking-[-0.04em] text-balance sm:text-5xl">
            Como funciona?
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div data-timeline-line aria-hidden="true" className="absolute top-7 right-8 left-8 hidden h-px bg-[#8398ee] lg:block" />
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 100} className="relative">
              <article className="relative h-full pt-1 lg:pt-0">
                <div data-timeline-node className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-acid font-display text-xl font-normal text-foreground ring-8 ring-foreground">
                  {step.number}
                </div>
                <h3 className="mt-7 font-display text-xl leading-[1.05] tracking-[-0.03em] text-on-primary">
                  {step.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-[#d6dfff]">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
