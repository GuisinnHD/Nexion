# Nexion — Estúdio Digital

Landing page do **Nexion**, um estúdio digital fictício de criação de sites, landing pages e experiências digitais. O visual segue um tema roxo em "vidro" (glassmorphism), com elementos 3D, animações suaves e layout responsivo.

> **Ideia e conceito:** [Erick Willyam](https://github.com/ErickWillyam) <!-- ajuste o link se o GitHub dele for outro -->
> **Desenvolvimento:** [GuisinnHD](https://github.com/GuisinnHD)

---

## Seções

- **Início:** apresentação da marca, N 3D em cristal e faixa de marcas.
- **Sobre:** texto institucional e os três diferenciais do estúdio.
- **Serviços:** Criação de Sites, Landing Pages e Experiências Digitais.
- **Portfólio:** mockups de projetos de exemplo.

> As seções **Processo** e **Contato** aparecem no menu, mas ainda não foram criadas.

## Tecnologias

- HTML5
- CSS3 (variáveis, grid, flexbox, `clamp()`, animações e transformações 3D)
- JavaScript puro, sem dependências
- Fonte [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Google Fonts)

## Recursos

- Animações de entrada no topo da página e ao rolar (`IntersectionObserver`)
- Parallax do N 3D com o mouse e inclinação 3D nos cards de serviços
- Cabeçalho fixo que ganha efeito de vidro ao rolar e destaca a seção atual
- Menu hambúrguer no mobile, faixa de marcas em carrossel e portfólio com rolagem lateral
- Respeita a preferência do sistema por **movimento reduzido** (`prefers-reduced-motion`)

## Estrutura

```
nexion/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── logo.png, header.png, david.png   # logo, N 3D e busto
    ├── tab.png, seta.png, cubos.png      # ícones 3D dos serviços
    ├── icons/                            # ícones SVG (bolt, code, chart)
    └── brands/                           # logos da faixa de marcas (SVG)
```

## Como rodar

Não precisa instalar nada. Baixe o projeto e abra o `index.html` no navegador.

Se preferir um servidor local:

```bash
# Python
python -m http.server 8000

# ou Node
npx serve
```

Depois acesse `http://localhost:8000`.

## Personalização

- **Cores:** variáveis no topo do `style.css` (`--v`, `--v2`, `--ink`).
- **Textos:** direto no `index.html`.
- **Imagens:** troque os arquivos em `assets/` mantendo os mesmos nomes.
- **Portfólio:** os mockups são feitos em CSS; para usar prints reais, troque os blocos `.mk` por `<img>`.

## Aviso sobre marcas

Google, Apple, Meta, YouTube e Notion são marcas registradas de seus respectivos donos. As logos na faixa "Confiado por grandes marcas" estão aqui apenas como **exemplo visual**. Substitua por logos de clientes reais antes de publicar.

## Créditos

- Conceito e design: **Erick Willyam**
- Desenvolvimento: **GuisinnHD**
