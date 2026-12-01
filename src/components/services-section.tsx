import Image from "next/image";
import Link from "next/link";
import { waLink } from "@/lib/contact";
import {
  HouseVisitIcon,
  MedicineIcon,
  ReportIcon,
  WalkIcon,
  WhatsAppIcon,
} from "./icons";
import { Reveal } from "./reveal";
import { VisitReport } from "./visit-report";

const MAIN = [
  {
    icon: HouseVisitIcon,
    image: "/images/care/visitas.png",
    alt: "Sylvia servindo água para um cachorro enquanto faz carinho em um gato, na sala de casa",
    label: "Pet sitting",
    title: "Visitas em casa",
    description:
      "Eu vou até o seu pet no horário combinado, para que ele siga na própria casa, com a própria rotina.",
    points: [
      "Alimentação e água fresca",
      "Limpeza da caixa de areia ou do tapete higiênico",
      "Brincadeira e companhia",
    ],
  },
  {
    icon: WalkIcon,
    image: "/images/care/passeios.png",
    alt: "Sylvia passeando com um golden retriever em uma rua arborizada",
    label: "Dog walking",
    title: "Passeios",
    description:
      "Exercício no ritmo de cada cão, para gastar energia com segurança.",
    points: [
      "Adaptado ao porte e à energia do cão",
      "Contrate junto com as visitas ou separado",
    ],
  },
];

const EXTRAS = [
  {
    icon: ReportIcon,
    image: "/images/care/monitoramento.png",
    alt: "Sylvia tirando uma foto de um cachorro e um gato no sofá",
    title: "Fotos e relatório de cada visita",
    description:
      "Fotos, vídeos e um checklist depois de cada visita, para você acompanhar de onde estiver.",
    report: true,
  },
  {
    icon: MedicineIcon,
    image: "/images/care/saude.png",
    alt: "Sylvia acompanhando a rotina de saúde de um cachorro",
    title: "Remédios e rotina de saúde",
    description:
      "Horários de remédio seguidos à risca, alimentação especial e os cuidados veterinários que o pet já tem.",
    report: false,
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-bold text-primary-strong">O que eu faço</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl lg:text-6xl">
            Cuidado que segue a rotina do seu pet
          </h2>
          <p className="mt-5 text-pretty text-muted-foreground sm:text-lg">
            Visitas e passeios, juntos ou separados. O atendimento se adapta ao
            seu pet, e não o contrário.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
          {MAIN.map((service, index) => (
            <Reveal
              key={service.title}
              className={`flex flex-col gap-8 lg:items-center lg:gap-16 ${
                index % 2 ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[1.75rem] bg-muted shadow-[0_18px_44px_rgba(44,32,28,0.11)] lg:w-[42%] lg:max-w-none">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 1023px) 90vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="max-w-lg lg:flex-1">
                <p className="flex items-center gap-2 text-sm font-bold text-primary-strong">
                  <service.icon className="h-5 w-5" />
                  {service.label}
                </p>
                <h3 className="mt-3 font-display text-3xl leading-[1.05] tracking-[-0.02em] text-foreground sm:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground lg:text-lg">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2.5 text-foreground">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-5 shrink-0 bg-primary"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-6 sm:mt-28 md:grid-cols-2">
          {EXTRAS.map((extra, index) => (
            <Reveal key={extra.title} delay={index * 90} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card shadow-[0_18px_44px_rgba(44,32,28,0.11)] sm:flex-row">
                <div className="relative aspect-[4/5] w-full shrink-0 sm:aspect-auto sm:w-[38%]">
                  <Image
                    src={extra.image}
                    alt={extra.alt}
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 35vw, 20vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <extra.icon className="h-6 w-6 text-primary-strong" />
                  <h3 className="mt-4 font-display text-2xl leading-[1.1] tracking-[-0.02em] text-card-foreground">
                    {extra.title}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    {extra.description}
                  </p>
                  {extra.report && <VisitReport className="mt-5 shadow-none" />}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href={waLink("Olá, Sylvia! Quero conversar sobre os cuidados para o meu pet.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-strong px-7 py-3.5 text-sm font-bold text-on-primary shadow-[0_10px_22px_rgba(192,92,61,0.28)] transition-[transform,filter] hover:-translate-y-0.5 hover:brightness-90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Conversar sobre o meu pet
          </Link>
        </div>
      </div>
    </section>
  );
}
