"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useQuiz } from "@/context/QuizContext";
import { EVENTO } from "../_lib/evento";

gsap.registerPlugin(ScrollTrigger);

const DETAILS = [
  { label: "Data", value: `${EVENTO.dataCurta} · ${EVENTO.diaSemana}` },
  { label: "Horário", value: `a partir das ${EVENTO.horario}` },
  { label: "Local", value: EVENTO.local },
];

export function Hero() {
  const { openQuiz } = useQuiz();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-banner", { opacity: 0, y: 40, duration: 1.0 }, 0.1)
        .from(".hero-sub", { opacity: 0, y: 30, duration: 0.8 }, 0.8)
        .from(".hero-detail", { opacity: 0, y: 30, duration: 0.8, stagger: 0.2 }, 1.0)
        .from(".hero-cta", { opacity: 0, y: 30, duration: 0.8 }, 1.6);

      gsap.to(".hero-glow", {
        y: 80,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex flex-col items-center overflow-hidden noise pt-10 md:pt-16 pb-24 md:pb-32 px-6"
      style={{
        background: "linear-gradient(180deg, #050B18 0%, #0A1628 60%, #050B18 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#60A5FA 1px, transparent 1px), linear-gradient(90deg, #60A5FA 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div
        className="hero-glow absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #2563EB, transparent 70%)" }}
      />

      <div className="hero-banner relative z-10 w-full max-w-6xl mx-auto mb-12 md:mb-16">
        <div className="relative w-full overflow-hidden rounded-2xl md:rounded-3xl border border-accent/30 shadow-[0_0_60px_rgba(37,99,235,0.25)]">
          <Image
            src="/banner-mega-revisao.jpg"
            alt={`${EVENTO.nome} — ${EVENTO.dataCurta} (${EVENTO.diaSemana}), a partir das ${EVENTO.horario}, ${EVENTO.local}. Foco no ENEM, no futuro!`}
            width={1672}
            height={941}
            priority
            className="w-full h-auto"
          />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto w-full">
        <h1 className="sr-only">{EVENTO.nome} — Foco no ENEM</h1>

        <p className="hero-sub text-[clamp(1rem,2vw,1.25rem)] text-muted max-w-xl mx-auto leading-relaxed mb-10">
          Foco, estratégia e disciplina para a sua aprovação. Aberta a qualquer
          série do Ensino Médio, de qualquer escola.
        </p>

        <div className="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-10">
          {DETAILS.map((d) => (
            <div
              key={d.label}
              className="hero-detail rounded-2xl border border-accent/25 bg-secondary/70 px-5 py-4 text-left"
            >
              <p className="text-muted text-xs uppercase tracking-widest font-sans mb-1">
                {d.label}
              </p>
              <p className="font-display text-text font-bold text-lg leading-snug">
                {d.value}
              </p>
            </div>
          ))}
        </div>

        <div className="hero-cta flex flex-col items-center gap-4">
          <button
            onClick={openQuiz}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-white font-display font-semibold text-lg rounded-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent-light hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]"
          >
            Garantir minha vaga · apenas {EVENTO.valor}
            <span className="transition-transform duration-700 group-hover:translate-x-1">→</span>
          </button>
          <a
            href="#revisao"
            className="text-muted hover:text-text text-sm font-sans transition-colors duration-700"
          >
            Ver o que vai ter ↓
          </a>
        </div>
      </div>
    </section>
  );
}
