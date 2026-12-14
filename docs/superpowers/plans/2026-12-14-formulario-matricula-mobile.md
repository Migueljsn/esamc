# Formulário de matrícula inline + mobile — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Trocar o quiz em modal da página principal por um formulário inline de 3 campos e deixar a página leve no celular.

**Architecture:** Componente `LeadForm` (client) reutilizado no Hero e no CTASection; lógica pura de máscara/validação/payload em `src/lib/lead.ts`. `QuizContext` da raiz é substituído por um helper `scrollToForm()`. Lenis passa a rodar só com ponteiro fino.

**Tech Stack:** Next 16, React 19, Tailwind v4, GSAP, Lenis.

**Spec:** `docs/superpowers/specs/2026-12-14-formulario-matricula-mobile-design.md`

## Global Constraints
- Animações: ≥0.6s, eases `power3.out|power3.inOut|expo.out|expo.inOut`, stagger 0.2s.
- Paleta do CLAUDE.md. Payload para `/api/lead` mantém todas as colunas atuais (`email`, `bairro`, `nome_aluno`, `quando_matricular` = "").
- Páginas `/masterclass`, `/mega-revisao`, `/teste-bolsa` intocadas.

## Review Focus
- iOS Safari bloqueia `window.open` após `await` → navegar com `location.href` no celular.
- Teclado virtual cobrindo input/botão → inputs com `autoComplete`, `enterKeyHint`, scroll nativo.
- Duplo toque no enviar → botão desabilitado durante envio.
- Telefone colado com +55 → máscara pega os últimos 11 dígitos.
- Barra fixa mobile cobrindo o formulário → esconde quando um formulário está visível.

---

### Task 1: Lógica de lead (`src/lib/lead.ts`)
- Produces: `maskPhone(v: string): string`, `validateLead(d: LeadData): Partial<Record<keyof LeadData,string>>`, `sendLead(d: LeadData): Promise<void>`, `buildWhatsAppUrl(d: LeadData): string`, `SERIES: string[]`, `type LeadData = { nome; whatsapp; serie }`.
- [ ] Implementar; verificar com `npx tsc --noEmit`.

### Task 2: `LeadForm` (`src/components/LeadForm.tsx`)
- Props: `{ id: string; variant?: "hero" | "section" }`.
- [ ] Campos nome/WhatsApp, chips de série, erros inline, botão "Quero falar com a escola", envio → sendLead + trackLead + WhatsApp.

### Task 3: Integração na página
- [ ] Hero: formulário no lugar dos botões; vídeo só ≥768px com `poster`; CTASection: formulário; Pricing: botão rola até `#form-final`; `MobileCTA` fixo; remover `QuizProvider`/`LeadQuiz`/`QuizContext` da raiz.

### Task 4: Performance mobile
- [ ] Lenis só em `(pointer: fine)`; poster WebP do vídeo; logo/fotos comprimidas; `preload="none"` no vídeo.
- [ ] `npm run build` e `npm run lint` passam; checar no navegador em 390px.
