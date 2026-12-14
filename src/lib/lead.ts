import { getLenis } from "@/components/LenisProvider";

export interface LeadData {
  nome: string;
  whatsapp: string;
  serie: string;
}

export type LeadErrors = Partial<Record<keyof LeadData, string>>;

export const SERIES = [
  { value: "Educação Infantil", short: "Infantil", sub: "Educação Infantil" },
  { value: "Fundamental I (1º ao 5º ano)", short: "Fundamental I", sub: "1º ao 5º ano" },
  { value: "Fundamental II (6º ao 9º ano)", short: "Fundamental II", sub: "6º ao 9º ano" },
  { value: "Ensino Médio", short: "Ensino Médio", sub: "1ª à 3ª série" },
] as const;

const WHATSAPP_PHONE = "5586988796879";

/** Formata para (86) 99999-9999. Se colarem +55, usa os últimos 11 dígitos. */
export function maskPhone(v: string): string {
  let n = v.replace(/\D/g, "");
  if (n.length > 11 && n.startsWith("55")) n = n.slice(2);
  n = n.slice(0, 11);
  if (n.length === 0) return "";
  if (n.length <= 2) return `(${n}`;
  if (n.length <= 6) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
  if (n.length <= 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
}

export function validateLead(d: LeadData): LeadErrors {
  const errors: LeadErrors = {};
  const partes = d.nome.trim().split(/\s+/);
  if (partes.length < 2 || partes[1].length < 2) errors.nome = "Informe nome e sobrenome.";
  if (d.whatsapp.replace(/\D/g, "").length < 10) errors.whatsapp = "Informe um WhatsApp válido com DDD.";
  if (!d.serie) errors.serie = "Escolha o segmento.";
  return errors;
}

function buildPayload(d: LeadData, origem: string) {
  const params = new URLSearchParams(window.location.search);
  const nav = navigator as Navigator & { connection?: { effectiveType?: string } };
  return {
    nome: d.nome.trim(),
    whatsapp: d.whatsapp,
    serie: d.serie,
    // Colunas mantidas na planilha — agora coletadas pela equipe no WhatsApp
    email: "",
    bairro: "",
    nome_aluno: "",
    quando_matricular: "",
    produto: "matricula",
    origem_formulario: origem,
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    utm_term: params.get("utm_term") ?? "",
    utm_content: params.get("utm_content") ?? "",
    utm_id: params.get("utm_id") ?? "",
    page_url: window.location.href,
    referrer: document.referrer || "direct",
    screen_resolution: `${screen.width}x${screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    platform: navigator.platform,
    connection_type: nav.connection?.effectiveType ?? "",
    timestamp: new Date().toISOString(),
    user_agent: navigator.userAgent,
  };
}

/** Envia o lead sem nunca bloquear o usuário. `keepalive` garante a entrega mesmo saindo da página. */
export function sendLead(d: LeadData, origem: string): void {
  try {
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPayload(d, origem)),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* silencioso */
  }
}

export function buildWhatsAppUrl(d: LeadData): string {
  const primeiroNome = d.nome.trim().split(/\s+/)[0];
  const msg = `Olá! Me chamo ${primeiroNome} 👋\n\nVim pelo site da Escola Santa Angélica e quero informações sobre matrícula.\n\n🎓 Segmento: ${d.serie}`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
}

export function scrollToForm(id = "form-final") {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: -window.innerHeight / 2 + el.offsetHeight / 2, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => el.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true }), 1300);
}
