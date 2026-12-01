import {
  AttentionIcon,
  ComfortIcon,
  RoutineIcon,
  SecurityIcon,
} from "./icons";
import { Reveal } from "./reveal";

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

export function BenefitsSection() {
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
            Por que escolher o cuidado domiciliar?
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {BENEFITS.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 90} className="group relative flex gap-5 pt-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-primary/40" />
              <div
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
