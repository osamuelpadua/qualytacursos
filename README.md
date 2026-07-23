# Qualytá Cursos — site estático

Versão estática (HTML + CSS, sem PHP, banco ou WordPress) do site
`qualytacursos.com.br`, reconstruída a partir do backup de arquivos + dump SQL.

## Origem

O domínio já estava **fora do ar** (DNS inexistente) quando esta conversão foi feita,
então o HTML renderizado não pôde ser coletado do site ao vivo. A reconstrução partiu de:

- `wp-content/uploads/elementor/css/` — os CSS que o Elementor havia gerado
  (`post-32.css`, `global.css`, `post-10.css`), preservados no backup
- `_elementor_data` da tabela `wpa2_postmeta` — a estrutura completa da página,
  renderizada para o markup equivalente ao do Elementor 3.6.5
- `wp-content/uploads/` — imagens originais, com todas as variantes de `srcset`

## Páginas

As três páginas do WordPress tinham **conteúdo idêntico** (110 widgets, zero divergência
de texto ou tipo — resultado do plugin `duplicate-post`). Todas são renderizadas com os
IDs de elemento da página 32, para que `post-32.css` se aplique integralmente.

| Arquivo | Origem | Slug original |
|---|---|---|
| `index.html` | página 32 (home, `page_on_front`) | `qualyta-cursos` |
| `wissen-cursos.html` | página 75 | `wissen-cursos` |
| `lp-qualyta.html` | página 29 | `lp-qualyta` |

## Estrutura

```
assets/css/      CSS do tema, do Elementor core, dos widgets usados e os gerados
assets/fonts/    Catamaran, Poiret One, Quicksand, Roboto, Roboto Slab (woff2)
assets/webfonts/ FontAwesome 5 (solid + brands)
assets/uploads/  imagens originais do WordPress
assets/js/       toggle.js (acordeão) e anim.js (animações de entrada)
```

## JavaScript

O jQuery e o frontend do Elementor (~400 KB) foram substituídos por dois arquivos
pequenos, sem dependências:

- **`toggle.js`** — os 13 acordeões do FAQ e do conteúdo programático
- **`anim.js`** — remove `.elementor-invisible` via `IntersectionObserver` quando o
  elemento entra na viewport. Sem isso os 65 elementos animados ficariam
  permanentemente invisíveis. Respeita `prefers-reduced-motion`.

## Carregamentos externos

O site é autocontido, com duas exceções deliberadas:

- **YouTube** — os 3 vídeos usam `<iframe>` do YouTube (escolha explícita do cliente).
  Isso traz requisições a `youtube.com`, `ytimg.com` e `doubleclick.net`, feitas pelo
  próprio player.
- **WhatsApp** — os 2 CTAs apontam para `api.whatsapp.com`; são destino de clique,
  não requisição.

O **Google Tag Manager / Analytics** do site original **não foi incluído**.

## Diferenças assumidas em relação ao original

- O `image_overlay` dos vídeos (um `placeholder.png` cinza genérico) foi removido.
  No WordPress o JS do Elementor o retirava ao clique; mantido estático, ele cobriria
  o iframe e impediria a reprodução.

## Desenvolvimento

Qualquer servidor estático serve. Com Content-Type correto:

```bash
npx serve .
```
