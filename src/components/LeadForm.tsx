"use client";

import { useState, type FormEvent } from "react";
import { trackLead } from "@/components/FacebookPixel";
import {
  SERIES, maskPhone, validateLead, sendLead, buildWhatsAppUrl,
  type LeadData, type LeadErrors,
} from "@/lib/lead";

interface LeadFormProps {
  id: string;
  /** Identifica de onde veio o lead (ex.: "hero", "final") */
  origem: string;
  submitLabel?: string;
}

const INITIAL: LeadData = { nome: "", whatsapp: "", serie: "" };

export function LeadForm({ id, origem, submitLabel = "Quero falar com a escola" }: LeadFormProps) {
  const [data, setData] = useState<LeadData>(INITIAL);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = <K extends keyof LeadData>(key: K, value: LeadData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const found = validateLead(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = (["nome", "whatsapp", "serie"] as const).find((k) => found[k]);
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    setSubmitting(true);
    sendLead(data, origem);
    trackLead({ serie: data.serie, produto: "matricula" });
    setSent(true);

    const url = buildWhatsAppUrl(data);
    // No celular, navegar direto evita bloqueio de pop-up (iOS Safari)
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) window.location.href = url;
    else window.open(url, "_blank", "noopener");
    setSubmitting(false);
  };

  return <div id={id}>{sent ? renderSent() : renderForm()}</div>;

  function renderSent() {
    return (
      <div className="w-full rounded-2xl border border-green-500/30 bg-secondary/90 p-6 text-center" role="status">
        <p className="font-display text-xl font-bold text-text mb-2">
          Obrigado, {data.nome.trim().split(/\s+/)[0]}! 🎉
        </p>
        <p className="text-muted text-sm mb-5">Nossa equipe vai te atender pelo WhatsApp.</p>
        <a
          href={buildWhatsAppUrl(data)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-display font-semibold text-[#050B18]"
        >
          Abrir WhatsApp →
        </a>
      </div>
    );
  }

  function renderForm() {
    return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="w-full rounded-2xl border border-border bg-secondary/90 p-5 sm:p-6 text-left backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
    >
      <div className="flex flex-col gap-4">
        <Field id={`${id}-nome`} label="Seu nome" error={errors.nome}>
          <input
            id={`${id}-nome`}
            type="text"
            name="name"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="next"
            placeholder="Nome e sobrenome"
            value={data.nome}
            onChange={(e) => update("nome", e.target.value)}
            aria-invalid={!!errors.nome}
            className={INPUT}
          />
        </Field>

        <Field id={`${id}-whatsapp`} label="WhatsApp" error={errors.whatsapp}>
          <input
            id={`${id}-whatsapp`}
            type="tel"
            name="tel"
            inputMode="tel"
            autoComplete="tel-national"
            enterKeyHint="next"
            placeholder="(86) 99999-9999"
            value={data.whatsapp}
            onChange={(e) => update("whatsapp", maskPhone(e.target.value))}
            aria-invalid={!!errors.whatsapp}
            className={INPUT}
          />
        </Field>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-text/90">Segmento de interesse</legend>
          <div className="grid grid-cols-2 gap-2" role="radiogroup">
            {SERIES.map((s, i) => {
              const active = data.serie === s.value;
              return (
                <button
                  key={s.value}
                  id={i === 0 ? `${id}-serie` : undefined}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => update("serie", s.value)}
                  className={`min-h-[52px] rounded-xl border px-2 py-2 text-sm font-medium transition-colors duration-300 ${
                    active
                      ? "border-accent bg-accent/15 text-accent-light"
                      : "border-border bg-primary text-text/80 hover:border-accent/50"
                  }`}
                >
                  <span className="block leading-tight">{s.short}</span>
                  <span className={`block text-[11px] leading-tight mt-0.5 ${active ? "text-accent-light/80" : "text-muted"}`}>{s.sub}</span>
                </button>
              );
            })}
          </div>
          {errors.serie && <p className={ERROR}>{errors.serie}</p>}
        </fieldset>

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 font-display text-lg font-semibold text-white transition-colors duration-700 hover:bg-accent-light disabled:opacity-60"
        >
          {submitting ? "Enviando..." : submitLabel} <span aria-hidden>→</span>
        </button>
        <p className="text-center text-xs text-muted">
          Resposta rápida pelo WhatsApp · Sem compromisso
        </p>
      </div>
    </form>
    );
  }
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-text/90">{label}</label>
      {children}
      {error && <p className={ERROR}>{error}</p>}
    </div>
  );
}

// text-base (16px) evita o zoom automático do iOS ao focar
const INPUT =
  "w-full rounded-xl border border-border bg-primary px-4 py-3.5 text-base text-text placeholder:text-muted/50 transition-colors duration-300 focus:border-accent focus:outline-none aria-[invalid=true]:border-red-400/70";

const ERROR = "mt-1.5 text-sm text-red-400";
