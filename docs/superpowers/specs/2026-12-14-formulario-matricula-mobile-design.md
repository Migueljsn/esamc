# Formulário de matrícula inline + otimização mobile (página principal)

## Intenção
Aumentar a conversão de leads de matrícula na página principal (`/`), principalmente no celular.
O quiz em modal (8 telas) gera atrito e só registra o lead no final.

## Objetivos
- Formulário único, visível na página (sem modal), com 3 campos: nome do responsável, WhatsApp, série.
- Envio → planilha (`/api/lead`, mesmas colunas; campos removidos vão vazios) + Pixel `Lead` + abre WhatsApp imediatamente.
- Formulário no Hero e na seção final (CTASection). Botões "Quero matricular"/"Consultar condições" rolam até o formulário.
- Barra CTA fixa no rodapé só no celular.
- Performance mobile: sem vídeo no celular (poster estático), logo e fotos comprimidas, Lenis só no desktop (scroll nativo no toque).

## Não-objetivos
- `/masterclass`, `/mega-revisao`, `/teste-bolsa` e seus quizzes ficam como estão.
- Sem mudanças no Apps Script.

## Anti-objetivos
- Perder leads: o envio nunca bloqueia o fluxo do usuário.
- Animações que atrasem o formulário aparecer (o formulário fica visível já no primeiro paint).

## Abordagens consideradas
- **A) Formulário inline (escolhida)** — zero cliques para começar; melhor no celular.
- B) Modal de uma tela — menos mudança de layout, mas mantém o clique extra.

## Decisões do builder
- Campos removidos: e-mail, bairro, nome do aluno, quando matricular (coletados no WhatsApp).
- Validação: nome com sobrenome, telefone com DDD (≥10 dígitos), série obrigatória; erros inline.
- WhatsApp aberto via `window.location.href` no celular (evita bloqueio de pop-up) e `window.open` no desktop.
- Poster do vídeo gerado a partir de um frame do `VTESA.mp4`, em WebP.
