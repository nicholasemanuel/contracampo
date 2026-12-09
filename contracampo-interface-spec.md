# CONTRACAMPO — Especificação de interface

## 1. Visão do projeto

**CONTRACAMPO** é um blog/revista digital independente dedicado à crítica musical e às relações entre música, filosofia, sociologia, política e cultura.

A homepage deve funcionar como uma publicação editorial: o visitante chega para descobrir e ler publicações. Não deve parecer uma landing page comercial, um site institucional ou um portal de notícias genérico.

**Conceito editorial:** “Ouvir também é uma forma de pensar.”

### Princípios

- Publicações como elemento central da experiência.
- Interface limpa, minimalista e objetiva.
- Hierarquia tipográfica clara e bastante espaço negativo.
- Identidade gráfica presente, mas sem competir com o conteúdo.
- Navegação simples e previsível.
- Sem manifesto institucional, apresentação corporativa ou blocos promocionais.

## 2. Stack de desenvolvimento

A stack definida para o projeto é:

- **Astro** — framework principal para estruturação do site e geração das páginas.
- **Tailwind CSS** — estilização e composição responsiva da interface.
- **MDX** — criação e gerenciamento editorial dos ensaios, críticas e demais publicações, permitindo combinar Markdown com componentes quando necessário.

### Diretrizes de implementação

- Priorizar componentes Astro (`.astro`) para a estrutura da interface.
- Utilizar classes utilitárias do Tailwind para layout, espaçamento, tipografia, cores e responsividade.
- Manter estilos globais apenas para tokens, fontes e ajustes realmente compartilhados.
- Utilizar MDX para o conteúdo editorial, evitando manter textos de matérias diretamente nos componentes da interface.
- Organizar as publicações em uma coleção de conteúdo do Astro, com esquema definido para metadados como título, resumo, data, categoria, tipo de publicação, tempo de leitura e imagem.
- Usar componentes Astro reutilizáveis para cabeçalho, rodapé, destaque editorial, listagem e item de publicação.
- Não adicionar React ou MUI à stack sem uma necessidade concreta de interatividade que justifique uma ilha de hidratação.

## 3. Direção visual

### Paleta

| Uso | Cor | Hex |
|---|---|---|
| Fundo principal | Off-white / papel | `#E9E7DF` |
| Texto principal | Preto carvão | `#111111` |
| Destaques pontuais | Vermelho editorial | `#D63B2F` |
| Elementos secundários | Cinza concreto | `#88877F` |
| Áreas de mídia temporárias | Preto | `#111111` |

O off-white e o preto devem dominar. O vermelho aparece apenas em pequenos detalhes, como marcadores de categoria, estados ativos e intervenções gráficas discretas.

### Tipografia

- **Anton** ou equivalente condensada: títulos editoriais e chamadas.
- **IBM Plex Sans**: navegação, interface e textos corridos.
- **IBM Plex Mono**: datas, categorias, tempo de leitura e metadados.

### Linguagem gráfica

- Grid editorial simples e consistente.
- Linhas divisórias finas.
- Alinhamentos precisos.
- Cantos retos; evitar cartões arredondados.
- Sem gradientes, sombras decorativas, glassmorphism ou efeitos 3D.
- Fotografias poderão ser inseridas futuramente, mas a primeira implementação deve conter apenas espaços reservados.

## 4. Estrutura da homepage

### 4.1 Cabeçalho

Cabeçalho horizontal, discreto e com uma linha divisória inferior.

**À esquerda**
- Logotipo original CONTRACAMPO.
- Preservar integralmente o arquivo da marca: desenho, proporções e geometria.
- Não recriar a tipografia do logotipo com uma fonte aproximada.

**À direita**
- Início
- Ensaios
- Críticas
- Arquivo
- Sobre

Requisitos:
- Navegação alinhada horizontalmente no desktop.
- Estado ativo indicado por um pequeno traço vermelho.
- Sem slogan ou texto institucional junto à marca.
- No mobile, substituir a navegação horizontal por um menu compacto.

### 4.2 Hero editorial

Composição em duas áreas, sem excesso de elementos.

**Coluna de texto**
- Pequeno identificador editorial ou numeração da publicação em destaque.
- Título principal em tipografia condensada e expressiva.
- Linha ou parágrafo curto de apresentação da publicação em destaque.
- Link textual “Ler mais”, sem botão comercial.

**Coluna de mídia**
- Um espaço retangular reservado para a imagem principal.
- Na versão inicial, usar apenas um bloco sólido escuro como placeholder.
- Não inserir fotografia, ilustração ou imagem gerada nesta etapa.

O hero deve ser visualmente marcante, mas compacto o suficiente para que as publicações apareçam logo no primeiro fluxo de rolagem.

### 4.3 Últimas publicações

Esta é a seção mais importante da homepage.

- Título da seção: **Últimas publicações**.
- Link discreto “Ver todas”.
- Grade de duas colunas no desktop.
- Quatro publicações visíveis na primeira composição.
- Cada publicação deve ser um elemento clicável e levar à página individual do conteúdo.

**Estrutura de cada publicação**
1. Área de imagem retangular — inicialmente um placeholder escuro.
2. Categoria em vermelho, com tipografia pequena.
3. Título da publicação.
4. Metadados compactos: tempo de leitura e data.
5. Divisória fina para separar visualmente os itens, quando necessário.

Não usar cartões com sombras ou cantos arredondados. A imagem e o título devem formar a unidade editorial.

### 4.4 Categorias / atravessamentos

Seção secundária, visualmente leve, para explorar os assuntos abordados pelo blog.

Categorias:
- Filosofia
- Sociologia
- Política
- Estética
- Cultura

Apresentação:
- Lista ou faixa horizontal de categorias.
- Tipografia objetiva e numeração opcional.
- Separadores finos.
- Cada categoria funciona como link para uma página de arquivo filtrada.

A seção não deve competir com a grade de publicações nem parecer um manifesto institucional.

### 4.5 Rodapé

Rodapé simples e funcional, separado por uma linha fina.

Incluir:
- Logotipo CONTRACAMPO.
- Links: Início, Ensaios, Críticas, Arquivo e Sobre.
- Informação de direitos autorais.

Não incluir manifesto, texto longo de apresentação ou chamada promocional.

## 5. Páginas e navegação

A homepage deve preparar a estrutura para as seguintes áreas:

- **Início:** publicações recentes e destaque editorial.
- **Ensaios:** listagem de ensaios.
- **Críticas:** listagem de críticas musicais.
- **Arquivo:** índice cronológico de publicações.
- **Categorias:** listagens filtradas por tema.
- **Página de publicação:** leitura individual do ensaio ou crítica.

Os itens de publicação devem ser componentes reutilizáveis. A navegação deve usar rotas reais do Astro.

## 6. Conteúdo em MDX

As publicações devem ser escritas em arquivos `.mdx` e organizadas em uma coleção de conteúdo do Astro.

Cada publicação deverá ter metadados consistentes, por exemplo:

```yaml
---
title: "Título da publicação"
description: "Resumo curto para listagens e metadados."
pubDate: 2026-12-06
category: "Filosofia"
type: "ensaio"
readingTime: 12
featured: false
draft: true
---
```

Os campos podem ser ajustados na definição do schema da coleção. O exemplo é apenas uma referência estrutural; não representa uma matéria real.

Diretrizes:
- Separar conteúdo editorial da apresentação visual.
- Gerar listagens e páginas individuais a partir da coleção.
- Permitir filtrar por tipo de publicação e categoria.
- Ordenar o arquivo cronologicamente.
- Não criar matérias fictícias para preencher a interface. Durante o desenvolvimento, utilizar placeholders visuais e dados de demonstração claramente temporários, se forem indispensáveis para testar o layout.

## 7. Responsividade

### Desktop

- Cabeçalho em uma linha.
- Hero em duas colunas.
- Grade de publicações em duas colunas.
- Categorias em faixa horizontal.

### Tablet

- Reduzir espaçamentos laterais.
- Manter o hero em duas colunas enquanto houver espaço confortável.
- Reduzir a grade para uma ou duas colunas conforme a largura disponível.

### Mobile

- Cabeçalho compacto.
- Hero empilhado: texto e depois placeholder de mídia.
- Publicações em uma coluna.
- Imagens/áreas reservadas em largura total.
- Metadados menores, mas legíveis.
- Categorias em lista vertical ou faixa horizontal com rolagem.
- Margens laterais consistentes e leitura confortável.

## 8. Estrutura de pastas sugerida

Estrutura inicial para Astro, Tailwind CSS e MDX:

```text
src/
├── assets/
│   └── contracampo-logo.webp
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── HeroFeature.astro
│   ├── PublicationCard.astro
│   ├── PublicationGrid.astro
│   └── CategoryIndex.astro
├── content/
│   └── publications/
│       ├── exemplo-ensaio.mdx
│       └── exemplo-critica.mdx
├── content.config.ts
├── layouts/
│   ├── BaseLayout.astro
│   └── PublicationLayout.astro
├── pages/
│   ├── index.astro
│   ├── ensaios/
│   │   └── index.astro
│   ├── criticas/
│   │   └── index.astro
│   ├── arquivo.astro
│   ├── categorias/
│   │   └── [category].astro
│   └── publicacoes/
│       └── [...slug].astro
└── styles/
    └── global.css
```

Arquivos de configuração do projeto ficam na raiz, incluindo os arquivos do Astro e do Tailwind, conforme a versão e a integração escolhidas.

A estrutura é uma sugestão inicial e pode ser ajustada à organização já existente no repositório.

## 9. Requisitos para a primeira implementação

- [ ] Construir a homepage com Astro.
- [ ] Configurar Tailwind CSS.
- [ ] Configurar MDX e uma coleção de conteúdo para publicações.
- [ ] Aplicar a identidade visual descrita neste documento.
- [ ] Usar o logotipo original fornecido, sem alterações.
- [ ] Implementar cabeçalho e navegação.
- [ ] Implementar hero com placeholder de mídia.
- [ ] Implementar grade de publicações com placeholders escuros.
- [ ] Implementar índice de categorias.
- [ ] Implementar rodapé minimalista.
- [ ] Garantir responsividade desktop, tablet e mobile.
- [ ] Preparar componentes Astro reutilizáveis para publicações.
- [ ] Gerar páginas individuais a partir dos arquivos MDX.
- [ ] Não inserir fotografias ou imagens ilustrativas nesta fase.
- [ ] Não preencher a interface com matérias fictícias ou textos institucionais.
- [ ] Evitar aparência de template genérico, dashboard ou landing page comercial.

## 10. Critério visual de aprovação

A homepage estará alinhada ao projeto quando:

1. A primeira impressão for a de uma revista/blog editorial.
2. As publicações forem o foco visual e funcional.
3. A interface parecer limpa, minimalista e objetiva.
4. O logotipo original permanecer fiel.
5. O vermelho funcionar apenas como acento.
6. Os espaços reservados para imagens tiverem proporções consistentes.
7. Não houver seções institucionais dominantes nem elementos decorativos desnecessários.

**Direção final:** uma publicação digital de crítica musical em que a identidade aparece na tipografia, no grid, na fotografia futura e na qualidade da leitura — não em excesso de elementos gráficos.
