import type { Metadata } from "next";
import { Approved } from "@/components/Approved";
import { InstagramCTA } from "@/components/InstagramCTA";
import { Footer } from "@/components/Footer";
import { QuizProvider } from "@/context/QuizContext";
import { Hero } from "./_components/Hero";
import { EventInfo } from "./_components/EventInfo";
import { CTASection } from "./_components/CTASection";
import { RevisaoQuiz } from "./_components/RevisaoQuiz";
import { EVENTO } from "./_lib/evento";

export const metadata: Metadata = {
  title: "Mega Revisão ESA — Foco no ENEM",
  description: `${EVENTO.nome}: ${EVENTO.dataLonga} (${EVENTO.diaSemana}), a partir das ${EVENTO.horario}, no ${EVENTO.local}. Aberta a qualquer série do Ensino Médio, de qualquer escola. Apenas ${EVENTO.valor}.`,
  keywords: [
    "Mega Revisão ESA", "revisão ENEM", "ENEM", "Escola Santa Angélica",
    "ESA", "Uninassau", "Teresina", "Ensino Médio",
  ],
};

export default function MegaRevisaoPage() {
  return (
    <QuizProvider>
      <main>
        <Hero />
        <EventInfo />
        <Approved />
        <CTASection />
        <InstagramCTA />
        <Footer />
      </main>
      <RevisaoQuiz />
    </QuizProvider>
  );
}
