"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHOTOS = [
  { src: "/images/care/galeria-1-demo.png", alt: "Cachorro observando a janela em um momento tranquilo", offset: -1 },
  { src: "/images/care/galeria-2-demo.png", alt: "Gato descansando confortavelmente em casa", offset: 1 },
  { src: "/images/care/galeria-3-demo.png", alt: "Cachorro brincando ao ar livre", offset: -0.6 },
  { src: "/images/care/galeria-4-demo.png", alt: "Cachorro recebendo carinho durante uma visita", offset: 0.6 },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const media = gsap.matchMedia();

      media.add(
        { desktop: "(min-width: 640px)", motionOk: "(prefers-reduced-motion: no-preference)" },
        (context) => {
          if (!context.conditions?.desktop || !context.conditions?.motionOk) return;

          gsap.utils.toArray<HTMLElement>("[data-parallax-figure]", section).forEach((figure) => {
            const offset = Number(figure.dataset.offset ?? 0);
            gsap.to(figure, {
              yPercent: 14 * offset,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          });
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="galeria" className="overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[0.98] tracking-[-0.04em] text-balance text-foreground sm:text-5xl">
            Pequenos momentos. Muito amor envolvido.
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Uma prévia de dias leves, patas felizes e companhia boa.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-4">
          {PHOTOS.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 90}>
              <figure
                data-parallax-figure
                data-offset={photo.offset}
                className="group overflow-hidden rounded-2xl bg-muted shadow-[0_12px_28px_rgba(16,31,70,0.08)]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="eager"
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Imagens demonstrativas — em breve, registros dos atendimentos da Sylvia.</p>
      </div>
    </section>
  );
}
