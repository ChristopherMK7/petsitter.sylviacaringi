"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Reveal } from "./reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHOTOS = [
  { src: "/images/care/galeria-gato-manta.jpg", alt: "Gato escondido sob uma manta, tranquilo em casa", offset: -1 },
  { src: "/images/care/galeria-beagle.jpg", alt: "Beagle sorrindo durante o passeio", offset: 1 },
  { src: "/images/care/galeria-caes-correndo.jpg", alt: "Dois cães correndo juntos ao pôr do sol", offset: -0.6 },
  { src: "/images/care/galeria-border-collie.jpg", alt: "Border collie feliz na praia", offset: 0.6 },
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
          <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
            Pequenos momentos do dia a dia
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Uma prévia do que você vai ver nos registros das visitas.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-4">
          {PHOTOS.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 90}>
              <figure
                data-parallax-figure
                data-offset={photo.offset}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-[0_12px_28px_rgba(44,32,28,0.08)]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Imagens ilustrativas de banco gratuito (Unsplash). Em breve, registros reais dos atendimentos da Sylvia.</p>
      </div>
    </section>
  );
}
