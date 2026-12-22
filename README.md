# Nutricionista Luisa Vogt — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Luisa Vogt**, nutricionista (CRN-RS 20387) em Porto Alegre/RS, com consultas presenciais no Centro Histórico e online por Google Meet. Tem dados estruturados (Schema.org) e botões de agendamento que levam à agenda online dela.

Base: template Astro do Studio Tchê (o mesmo dos sites da Francine Flores, Mariana Praetzel e outros).

## Identidade visual

Tirada do logo e dos posts do Instagram dela:

| Uso | Token | Cor |
| --- | --- | --- |
| Sálvia e creme da marca (ilustrações, logo) | — | `#9BAC99` · `#EFE6DB` |
| Fundos claros (parede da foto do hero e uma versão mais clara) | `--cream` · `--paper` | `#F2E8E0` · `#FAF5F0` |
| Botões e destaques dos títulos | `--btn-rose` · `--sage` | `#4F6853` |
| Blocos com texto claro (diferenciais, Sobre, contato, rodapé) | `--block` | `#48634F` |
| Etiquetas das seções (marrom dos posts) | `--pink` | `#7A4F3A` |
| Texto | `--ink` | `#2A332C` |

A sálvia clara da marca não tem contraste para texto branco (2,4:1), por isso botões e blocos usam tons mais profundos da mesma cor. Os textos passam no contraste AA.

## Conteúdo

Tudo está em `src/data/site.ts`. Fontes:

- Perfil no Google: endereço, telefone, horários, formas de pagamento, nota 5,0 (2 avaliações), depoimentos e logo.
- Instagram [@vogt_luisa](https://www.instagram.com/vogt_luisa/): CRN-RS 20387, nutrição genética, pós-graduação em Nutrigenômica e Modulação da Microbiota Intestinal, e a frase "o feito é melhor do que o perfeito".
- [Agenda online (Dietitian)](https://agendamento.app.dietitian.com.br/luisavogt): apresentação, modalidades e o que o acompanhamento inclui. É o destino dos botões "Agendar" (`bookingUrl`).
- Canva "CUPONS" (https://canva.link/cuponsdedescontodanutrilu, na bio do Instagram): e-mail, cupons, logos e links das lojas (`coupons`; com a lista vazia, a seção e os links do menu somem). Os links entraram sem os parâmetros de anúncio que vinham no Canva. Logos em `public/assets/images/marcas` (360×144, WebP); Pinc, Jui, Housewhey, Profile Health, Naked, Bready e Caffeine Army vieram do site oficial da marca.
- Loja digital do Grupo Boticário: link no rodapé (`store`; some se ficar vazio).

## Imagens

Em `public/assets/images/`:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Hero (desktop e celular) | `hero-luisa-vogt.webp` · `hero-mobile-luisa-vogt.webp` | 1920×1000 · 860×905 (recorte centrado nela, na resolução original) | Foto dela com o monograma LV, enviada pelo estúdio |
| Sobre | `sobre-luisa-vogt.webp` | 920×1200 | Foto dela no banco, enviada pelo estúdio |
| Galeria acima do mapa | `luisa-vogt-balanco.webp` · `luisa-vogt-retrato.webp` | 1160×760 | Enviadas pelo estúdio; no retrato, a parede lisa foi continuada dos lados para o rosto caber inteiro |
| Prévia de link | `og-luisa-vogt.webp` | 1200×630 | Foto do hero + logo |
| Logo | `logo-nutricionista-luisa-vogt.svg` · `-branco.svg` | vetor | Redesenhado sobre o logo do Google |
| Favicon | `favicon-luisa-vogt.webp` | 256×256 | Monograma LV |

A galeria acima do mapa só aparece quando `assets.consultorio` e `assets.atendimento` estiverem preenchidos (1160×760, com os textos em `alts`).

## Pendências

- **Arquivo original do logo** (SVG ou PDF).
- **Cupons:** Nutflav (NUTRILUVOGT) está fora porque o site da marca estava em manutenção em 22/12/2026. VOGT_LUISA está fora porque a imagem da marca está quebrada no Canva. Conferir se todos os códigos seguem válidos.
- **Código de ética (CFN):** confirmar com o CRN se a divulgação de marcas de alimentos e suplementos é permitida no site.
- **Textos das áreas de atuação:** redigidos a partir da bio dela; conferir com a profissional.

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main` (em Settings → Pages, a fonte precisa estar em "GitHub Actions").
