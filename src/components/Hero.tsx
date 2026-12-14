"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LeadForm } from "@/components/LeadForm";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
    const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);

  // Vídeo só em telas grandes e sem economia de dados — no celular fica o poster leve
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = videoRef.current;
    if (!video || !wide || reduced || nav.connection?.saveData) return;
    video.muted = true;
    video.src = video.canPlayType("video/webm") ? "/VTESA.webm" : "/VTESA.mp4";
    video.play().catch(() => {});
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Tag line
      tl.from(tagRef.current, { opacity: 0, y: 20, duration: 0.8 }, 0.2)
        // Headline lines (each wrapped in .clip-reveal)
        .from(".hero-line", { y: "110%", duration: 1.0, stagger: 0.15 }, 0.5)
        // Subtitle
        .from(subRef.current, { opacity: 0, y: 30, duration: 0.8 }, 1.0)
        // Scroll indicator
        .from(scrollIndicatorRef.current, { opacity: 0, duration: 0.8 }, 1.6);

      // Fade out scroll indicator on scroll
      gsap.to(scrollIndicatorRef.current, {
        opacity: 0,
        y: 20,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=200",
          scrub: true,
        },
      });

      // Parallax só no desktop
      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          gsap.to(headlineRef.current, {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden noise pt-20 pb-12 lg:py-24"
    >
      {/* Poster estático (sempre) + vídeo só no desktop */}
      <Image
        src="/hero-poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={60}
        className="object-cover object-center"
        aria-hidden
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark overlay para contraste de texto */}
      <div className="absolute inset-0 bg-primary/70" />

      {/* Gradient top/bottom para fundir com o resto da página */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #050B18 0%, transparent 20%, transparent 80%, #050B18 100%)",
        }}
      />

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#60A5FA 1px, transparent 1px), linear-gradient(90deg, #60A5FA 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Glow blob */}
      <div
        className="hidden md:block absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #2563EB, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-6 grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-12 items-center">
        <div className="text-center lg:text-left">
          {/* Tag */}
          <div
            ref={tagRef}
            className="inline-flex items-center gap-2 mb-5 md:mb-8 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-accent/30 bg-accent/10 text-accent-light text-[11px] md:text-sm tracking-widest uppercase font-sans"
          >
            <span className="w-2 h-2 rounded-full bg-accent-light animate-pulse" />
            Escola Santa Angélica · Desde 1984
          </div>

          {/* Headline */}
          <div ref={headlineRef} className="mb-4 md:mb-6">
            <div className="clip-reveal">
              <h1 className="hero-line font-display text-[clamp(2.75rem,12vw,6rem)] font-extrabold leading-none tracking-tight text-text">
                MATRÍCULAS
              </h1>
            </div>
            <div className="clip-reveal">
              <p className="hero-line font-display text-[clamp(2.75rem,12vw,6rem)] font-extrabold leading-none tracking-tight text-accent-light">
                ABERTAS
              </p>
            </div>
          </div>

          {/* Sub */}
          <div ref={subRef}>
            <p className="text-base md:text-lg text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Da Educação Infantil ao Ensino Médio, com a tradição de quem forma
              alunos em Teresina desde 1984.{" "}
              <span className="text-text/70">Av. União, Memorare · </span>
              <span className="text-accent-light font-semibold">Vagas limitadas</span>
            </p>
          </div>
        </div>

        {/* Formulário — visível já no primeiro paint, sem animação de entrada */}
        <div className="w-full max-w-md mx-auto lg:mr-0">
          <p className="font-display text-lg md:text-xl font-bold text-text mb-3 text-center lg:text-left">
            Fale com a secretaria
          </p>
          <LeadForm id="form-hero" origem="hero" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2"
      >
        <span className="text-xs text-muted tracking-widest uppercase">
          scroll
        </span>
        <div className="animate-bounce-slow">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 3v14M4 13l6 6 6-6"
              stroke="#94A3B8"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
