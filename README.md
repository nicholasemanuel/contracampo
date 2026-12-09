# CONTRACAMPO

Publicação digital independente dedicada à crítica de música e games, explorando suas conexões com filosofia, sociologia, política, estética, psicologia e cultura.

## Stack

- **Astro 5** — geração estática e rotas de conteúdo
- **Tailwind CSS v4** — sistema visual editorial e responsividade
- **MDX** — ensaios e críticas gerenciados via Astro Content Collections
- **Motion & GSAP** — abertura tipográfica e navegação em tela cheia
- **Fontsource** — `Anton`, `IBM Plex Sans` e `IBM Plex Mono` embarcadas localmente

## Desenvolvimento local

```bash
npm install
npm run dev
```

Outros comandos:

- `npm run check` — verificação de tipos e templates Astro
- `npm run build` — geração do build estático em `dist/`
- `npm run preview` — preview local do build gerado

## Deploy na Vercel

O projeto é 100% estático e já inclui `vercel.json` configurado (`framework: "astro"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`). Basta importar este repositório no painel da Vercel e publicar.
