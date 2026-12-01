"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";

const FAQS = [
  {
    question: "Com que antecedência devo reservar?",
    answer:
      "O ideal é falar comigo assim que souber as datas da viagem ou da ausência. Assim dá tempo de fazer a visita técnica de apresentação com calma antes de o atendimento começar.",
  },
  {
    question: "Quanto custa o atendimento?",
    answer:
      "Os valores são sob consulta, porque cada atendimento depende do serviço (visitas, passeios ou os dois), da frequência e das necessidades do seu pet. Na visita técnica, que é gratuita e sem compromisso, conheço sua rotina e envio um orçamento fechado pelo WhatsApp.",
  },
  {
    question: "Você cuida de pets idosos ou com necessidades especiais?",
    answer:
      "Sim. Na visita técnica conversamos sobre a rotina, a saúde e as limitações do seu pet, e eu adapto o cuidado, inclusive com medicamentos e alimentação especial.",
  },
  {
    question: "Como é feita a entrega e guarda das chaves com segurança?",
    answer:
      "Combinamos pessoalmente na visita técnica, e eu explico com clareza como e quando as chaves serão usadas durante o atendimento.",
  },
  {
    question: "O que acontece em caso de emergência veterinária?",
    answer:
      "Você é avisado na hora e, com sua autorização prévia, o pet vai ao veterinário de confiança da família ou ao mais próximo disponível.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 select-none whitespace-nowrap font-display text-[8rem] leading-none text-foreground/[0.03] sm:text-[11rem]"
      >
        Dúvidas · Confiança · Rotina · Cuidado · Dúvidas · Confiança · Rotina
      </div>
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl leading-[1.05] tracking-[-0.02em] text-balance text-foreground sm:text-5xl">
            Dúvidas frequentes
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-12 divide-y divide-border border-t border-b border-border">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-primary-strong transition-transform duration-200 group-hover:scale-110 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-10"
                >
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
