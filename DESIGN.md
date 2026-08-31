---
name: Nathy Bressan
description: Nail Designer em Tubarão — beleza em cada detalhe.
colors:
  offwhite: "#F8F4EF"
  white: "#FFFFFF"
  ink: "#3A2214"
  ink-deep: "#24150E"
  muted: "#6B5348"
  gold: "#C5A15B"
  gold-deep: "#A78347"
  gold-light: "#EADBBA"
  terra: "#B18372"
  terra-deep: "#AB6A4D"
  whatsapp: "#25D366"
typography:
  brand:
    fontFamily: "Great Vibes, cursive"
    fontSize: "1.7rem"
    fontWeight: 400
    letterSpacing: "normal"
  handwriting:
    fontFamily: "Caveat, cursive"
    fontSize: "1.35rem"
    fontWeight: 400
    letterSpacing: "normal"
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.35rem, 6vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "normal"
  heading:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "normal"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
rounded:
  sm: "8px"
  md: "14px"
  lg: "22px"
  xl: "32px"
  full: "9999px"
spacing:
  sm: "12px"
  md: "24px"
  lg: "48px"
  section: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "0.85rem 1.85rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0.85rem 1.85rem"
    height: "48px"
---

# Nathy Bressan

## Overview

One-page da nail designer Nathy Bressan em Tubarão. Superfície Persuade: o ofício em filme no primeiro viewport, a pessoa no sobre, agendamento no WhatsApp.

O **sistema de UI/UX** é o de `sites/sonhos-no-postit`: header de vidro, hero em filme full-bleed com véu de papel à esquerda, quatro pilares com ícone em anel, polaroid no sobre, vitrine com abas e modal, carrossel, acordeão, rodapé com filete dourado, WhatsApp/Instagram flutuantes. A **identidade de cor** é Nathy: off-white quente, café, dourado como anel. A **tipografia** é a do template. Sem emoji, sem post-it.

## Colors

Off-white `#F8F4EF` é o papel. Branco é cartão. Café escuro `#3A2214` para texto e CTAs principais; espresso `#24150E` no CTA final e no rodapé. Muted `#6B5348` para apoio. Dourado `#C5A15B` como assinatura: filetes, estrela, anéis de ícone. A marca no header é o monograma oficial NB em ouro sobre preto. Terracota entra raro. WhatsApp verde só no botão flutuante.

## Typography

Marca e acentos de título: Great Vibes. Títulos: Playfair Display, peso 700. Legendas e notas: Caveat. UI e corpo: Plus Jakarta Sans. Sem kicker/eyebrow acima de heading.

## Layout

Container 1200px, padding 1.25rem. Ritmo de seção ~5rem, como o template.

Ordem: Hero → vitrine de serviços + filtros + modal → sobre polaroid → 4 pilares → espaço → avaliações → mapa → galeria → FAQ → CTA escuro → rodapé.

Hero: filme do estúdio em full-bleed; copy à esquerda sobre um véu de papel. Retrato circular saiu do primeiro viewport (permanece no Sobre). Header fixo com vidro fosco: só o monograma NB dourado, sem texto.

## Elevation & Depth

O círculo do hero saiu; a profundidade do primeiro viewport vem do filme e do véu. Cartões brancos, raio 22px, hover com lift de 6–8px. Filete dourado de 4px no topo do rodapé.

## Shapes

Pills nos botões e nas abas de filtro. Círculo nos ícones dos pilares. Polaroid levemente rotacionada. Galeria com raio 14px. Cartão de depoimento com raio 32px.

## Motion

O filme do hero faz loop, mudo; pausa fora da viewport e em `prefers-reduced-motion` (fica o poster). WhatsApp flutuante pulsa. Reveal ao scroll.

## Components

- Botão primário: café, pill, 48px, WhatsApp.
- Botão secundário: branco com contorno, vira café no hover.
- Vitrine: cartão branco com foto real do serviço, categoria, nome, preço do catálogo, Ver detalhes.
- Modal: foto do serviço + texto + preço + WhatsApp.
- FAQ: acordeão com `grid-template-rows`.
- Float: Instagram café + WhatsApp verde.

## Do's and Don'ts

Do: usar o retrato e as fotos do catálogo; manter o Instagram como acervo vivo; mensagens de WhatsApp contextuais; prova só do que está publicado; herdar o comportamento do template.

Don't: rosa, emoji, dourado em massa, kickers, depoimentos inventados, stock de unhas, IA fingindo resultado, botão verde como CTA principal da página.
