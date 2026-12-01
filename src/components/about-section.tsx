import Image from "next/image";
import { AVATAR_SRC, CONTACT } from "@/lib/contact";
import { PawGlyph } from "./icons";
import { Reveal } from "./reveal";
import { WipeReveal } from "./wipe-reveal";

export function AboutSection() {
  return (
    <section id="sobre" className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="mx-auto w-56 sm:w-64 lg:mx-0">
            <div className="relative aspect-square">
              <div className="absolute inset-0 rounded-full bg-primary/15" />
              {AVATAR_SRC ? (
                <Image
                  src={AVATAR_SRC}
                  alt={CONTACT.name}
                  fill
                  sizes="(max-width: 639px) 224px, 256px"
                  className="rounded-full object-cover object-[50%_28%] p-5"
                />
              ) : (
                <div className="absolute inset-6 flex items-center justify-center rounded-full bg-primary-strong">
                  <span className="font-display text-4xl text-on-primary">SC</span>
                </div>
              )}
              <PawGlyph className="absolute -bottom-1 -right-1 h-9 w-9 rounded-full bg-background p-1.5 text-primary-strong ring-2 ring-primary/40" />
            </div>
          </Reveal>

          <div>
            <WipeReveal>
              <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
                Sobre o cuidado
              </h2>
            </WipeReveal>
            <Reveal delay={120}>
            <p className="mt-6 max-w-prose text-pretty leading-relaxed text-muted-foreground">
              Sou <span className="font-semibold text-foreground">{CONTACT.name}</span>,
              apaixonada por animais. Meu trabalho vai além de alimentar e
              passear: mantenho a rotina do seu pet, respeito a personalidade
              dele e deixo você tranquilo enquanto estiver fora.
            </p>
            <p className="mt-4 max-w-prose text-pretty leading-relaxed text-muted-foreground">
              A cada visita você recebe fotos, vídeos e um checklist do que
              foi feito, e acompanha tudo de onde estiver.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-primary/20 pt-6">
              {[
                "Cuidado individualizado",
                "Relatórios em cada visita",
                "Atendimento em domicílio",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {item}
                </div>
              ))}
            </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
