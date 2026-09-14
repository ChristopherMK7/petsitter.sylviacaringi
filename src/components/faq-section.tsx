"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./reveal";

const FAQS = [
  {
    question: "Com que antecedência devo reservar?",
    answer:
      "O ideal é entrar em contato assim que souber suas datas de viagem ou ausência, para garantirmos a visita técnica de apresentação com calma antes do início do atendimento.",
  },
  {
    question: "Quanto custa o atendimento?",
    answer:
      "Os valores são sob consulta, porque cada atendimento é personalizado conforme o serviço (visitas, passeios ou os dois), a frequência e as necessidades do seu pet. Na visita técnica — gratuita e sem compromisso — entendemos sua rotina e te passamos um orçamento fechado pelo WhatsApp.",
  },
  {
    question: "Vocês cuidam de pets idosos ou com necessidades especiais?",
    answer:
      "Sim. Conversamos sobre a rotina, saúde e limitações do seu pet na visita técnica para adaptar o cuidado — incluindo administração de medicamentos e alimentação especial.",
  },
  {
    question: "Como é feita a entrega e guarda das chaves com segurança?",
    answer:
      "A combinação é feita pessoalmente na visita técnica, com total transparência sobre como e quando as chaves são usadas durante o período de atendimento.",
  },
  {
    question: "O que acontece em caso de emergência veterinária?",
    answer:
      "Você é contatado imediatamente e, com sua autorização prévia, o pet é levado ao veterinário de confiança da família ou ao mais próximo disponível.",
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
          <h2 className="font-display text-4xl leading-[0.98] tracking-[-0.04em] text-balance text-foreground sm:text-5xl">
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
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:scale-110 ${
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
