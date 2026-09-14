"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Depth for the hero: the blob drifts slowest on scroll, the photo at its own
 * rate, and the badge fastest, plus a subtle pointer tilt on desktop so the
 * whole stack reads as planes instead of one flat image.
 */
export function HeroVisual({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const photo = root.querySelector<HTMLElement>("[data-parallax-photo]");
      const badge = root.querySelector<HTMLElement>("[data-parallax-badge]");
      const blob = document.querySelector<HTMLElement>("[data-parallax-blob]");
      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 1024px)",
          motionOk: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (!context.conditions?.motionOk) return;

          if (photo) {
            gsap.to(photo, {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          }
          if (badge) {
            gsap.to(badge, {
              yPercent: -22,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          }
          if (blob) {
            gsap.to(blob, {
              yPercent: 34,
              xPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          }

          if (!context.conditions?.desktop) return;

          const rotateX = gsap.quickTo(photo, "rotateX", { duration: 0.6, ease: "power3.out" });
          const rotateY = gsap.quickTo(photo, "rotateY", { duration: 0.6, ease: "power3.out" });
          gsap.set(photo, { transformPerspective: 900, transformOrigin: "center" });

          const handleMove = (event: PointerEvent) => {
            const bounds = root.getBoundingClientRect();
            const relX = (event.clientX - bounds.left) / bounds.width - 0.5;
            const relY = (event.clientY - bounds.top) / bounds.height - 0.5;
            rotateY(relX * 8);
            rotateX(relY * -8);
          };
          const handleLeave = () => {
            rotateX(0);
            rotateY(0);
          };

          root.addEventListener("pointermove", handleMove);
          root.addEventListener("pointerleave", handleLeave);
          return () => {
            root.removeEventListener("pointermove", handleMove);
            root.removeEventListener("pointerleave", handleLeave);
          };
        },
      );

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={cn(className)}>
      {children}
    </div>
  );
}
