"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Reusable scroll entrance that remains visible in server-rendered HTML. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const media = gsap.matchMedia();

      media.add({ all: "all", reduceMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
        if (context.conditions?.reduceMotion) return;
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 42, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            delay: delay / 1000,
            duration: 0.9,
            ease: "power4.out",
            clearProps: "transform,visibility",
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              toggleActions: "play none none none",
              once: true,
              // Lenis-driven anchor jumps and fast scroll can cross the
              // start/end range within a single tick; without this, the
              // element never fires "enter" and stays hidden forever.
              fastScrollEnd: true,
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: ref },
  );

  return <div ref={ref} className={cn("will-change-transform", className)}>{children}</div>;
}
