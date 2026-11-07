"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useQuiz } from "@/context/QuizContext";
import { EVENTO } from "../_lib/evento";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  { title: "Foco", text: "Revisão direcionada ao que mais cai no ENEM, sem perder tempo com o que não pesa na prova." },
  { title: "Estratégia", text: "Como organizar o tempo de prova, interpretar enunciados e fugir das pegadinhas." },
  { title: "Disciplina", text: "Rotina de estudo para chegar firme até o dia da prova." },
  { title: "Aprovação", text: "Orientação de quem acompanha estudantes aprovados em universidades há décadas." },
];

const INCLUSIONS = [
  "Revisão das quatro áreas do ENEM: Linguagens, Ciências Humanas, Ciências da Natureza e Matemática",
  "Orientação para a Redação",
  `${EVENTO.dataLonga} (${EVENTO.diaSemana}), a partir das ${EVENTO.horario}`,
  `Local: ${EVENTO.local}`,
  "Aberta a qualquer série do Ensino Médio, de qualquer escola",
  `Investimento: apenas ${EVENTO.valor}`,
  `Inscrição e dúvidas pelo WhatsApp: (86) 98879-6879`,
];

export function EventInfo() {
  const { openQuiz } = useQuiz();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".info-label", {
        opacity: 0, x: -30, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none reverse" },
      });
      gsap.from(".info-title-line", {
        y: "110%", duration: 1.0, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none reverse" },
      });
      gsap.from(".pillar", {
        opacity: 0, y: 50, duration: 0.8, stagger: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: ".pillars", start: "top 80%", toggleActions: "play none none reverse" },
      });
      gsap.from(".info-card", {
        opacity: 0, y: 80, scale: 0.95, duration: 1.0, ease: "expo.out",
        scrollTrigger: { trigger: ".info-card", start: "top 80%", toggleActions: "play none none reverse" },
      });
      gsap.from(".inclusion-item", {
        opacity: 0, x: -20, duration: 0.6, stagger: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: ".info-card", start: "top 70%", toggleActions: "play none none reverse" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="revisao" className="py-24 md:py-36 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <div className="info-label flex items-center justify-center gap-2 mb-6 text-accent-light text-sm tracking-widest uppercase font-sans">
          <span className="w-8 h-px bg-accent" />
          O evento
          <span className="w-8 h-px bg-accent" />
        </div>
        <div className="clip-reveal">
          <h2 className="info-title-line font-display text-[clamp(2rem,5vw,4rem)] font-extrabold text-text">
            Tudo o que você precisa para o ENEM
          </h2>
        </div>
      </div>

      <div className="pillars grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {PILLARS.map((p) => (
          <div key={p.title} className="pillar rounded-2xl border border-border bg-secondary p-6">
            <h3 className="font-display text-xl font-bold text-accent-light mb-2">{p.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{p.text}</p>
          </div>
        ))}
      </div>

      <div
        className="info-card relative rounded-3xl border border-accent/30 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0A1628, #0D2154)" }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />

        <div className="grid md:grid-cols-2">
          <div className="flex flex-col items-center justify-center p-12 text-center border-b md:border-b-0 md:border-r border-border">
            <p className="text-muted text-sm uppercase tracking-widest mb-4 font-sans">Apenas</p>
            <span className="font-display text-6xl md:text-7xl font-extrabold leading-none text-accent-light">
              {EVENTO.valor}
            </span>
            <p className="text-muted text-sm mt-3 max-w-[220px]">
              {EVENTO.dataLonga} · {EVENTO.local}
            </p>
            <button
              onClick={openQuiz}
              className="mt-10 w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-display font-semibold text-base rounded-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-light hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]"
            >
              Garantir minha vaga →
            </button>
          </div>

          <ul className="p-10 md:p-12 flex flex-col gap-4 justify-center">
            {INCLUSIONS.map((item) => (
              <li key={item} className="inclusion-item flex items-start gap-3 text-text/90 text-sm leading-relaxed">
                <svg className="shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="9" fill="#2563EB" fillOpacity="0.2" />
                  <path d="M5 9.5l2.5 2.5L13 6.5" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
