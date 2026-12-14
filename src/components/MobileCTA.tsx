"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { scrollToForm } from "@/lib/lead";

const FORM_IDS = ["form-hero", "form-final"];

/** Barra fixa no rodapé (só celular). Some enquanto algum formulário está na tela. */
export function MobileCTA() {
  const barRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Normaliza o transform inline (SSR) para o GSAP controlar só via yPercent
    if (barRef.current) gsap.set(barRef.current, { y: 0, yPercent: 120 });
    const onScreen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target.id) : onScreen.delete(e.target.id)));
        setVisible(onScreen.size === 0);
      },
      { threshold: 0.15 },
    );
    FORM_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!barRef.current) return;
    gsap.to(barRef.current, {
      yPercent: visible ? 0 : 120,
      duration: 0.6,
      ease: visible ? "power3.out" : "power3.inOut",
    });
  }, [visible]);

  return (
    <div
      ref={barRef}
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-primary/95 px-4 pt-3 backdrop-blur-md"
      style={{ transform: "translateY(120%)", paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
    >
      <button
        type="button"
        tabIndex={visible ? 0 : -1}
        onClick={() => scrollToForm("form-final")}
        className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-accent font-display text-base font-semibold text-white"
      >
        Quero matricular <span aria-hidden>→</span>
      </button>
    </div>
  );
}
