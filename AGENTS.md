# AGENTS.md

Guia para agentes de IA que trabalharem neste repositório.

## Visão geral

Este repositório contém o site pessoal de **Gabriel Henrique Hobold Cardoso** ([hoboldinho.com.br](https://hoboldinho.com.br)): uma única página, minimalista e em português, que conta quem ele é profissionalmente (resumo, experiência, projetos, stack, formação e contato). O conteúdo desta versão foi extraído do currículo do Gabriel.

## Stack e hospedagem

- **Node.js** (requer `>= 20.9`)
- **TypeScript** (strict)
- **Next.js** com App Router
- **React**
- **CSS puro** em `src/app/globals.css` (sem Tailwind ou bibliotecas de UI)
- **Vercel** como plataforma de hospedagem (deploy automático a partir da branch `main`)

## Comandos

```bash
npm install        # instalar dependências
npm run dev        # desenvolvimento em http://localhost:3000
npm run build      # build de produção
npm run start      # servir o build de produção
npm run lint       # ESLint
npm run typecheck  # verificação de tipos (tsc --noEmit)
```

Antes de concluir qualquer alteração, rode `npm run lint`, `npm run typecheck` e `npm run build`.

## Estrutura

- `src/app/layout.tsx` — layout raiz, metadados/SEO, `lang="pt-BR"` e viewport.
- `src/app/page.tsx` — única página do site; renderiza as seções a partir dos dados.
- `src/app/globals.css` — estilos globais, layout responsivo e tema claro/escuro via `prefers-color-scheme`.
- `src/components/hero-backdrop.tsx` — foto de fundo do topo (`src/app/eu.jpeg`) com vinheta inferior que avança conforme o scroll; respeita `prefers-reduced-motion`.
- `src/app/eu.jpeg` — foto pessoal usada como fundo do hero.
- `src/app/icon.svg` — favicon.
- `src/content/profile.ts` — fonte única de todo o conteúdo profissional (perfil, links, experiência, projetos, stack, formação e idiomas).
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` — configurações do projeto.

## Conteúdo e estilo

- O site tem **uma única página** e todo o texto é em **português do Brasil (pt-BR)**.
- Ao atualizar dados profissionais, edite `src/content/profile.ts`; evite duplicar conteúdo em `page.tsx`.
- Mantenha o tom sóbrio, direto e profissional, sem exageros de marketing. Não invente experiências, empresas, datas, projetos ou links que não estejam no currículo ou confirmados pelo usuário.
- Preserve o caráter minimalista: coluna única, tipografia como foco, bastante espaço em branco e seções bem definidas.
- Não adicione dependências, bibliotecas de UI ou serviços externos sem necessidade real.
- Preserve acessibilidade e semântica: landmarks (`header`, `main`, `footer`, `nav`), hierarquia de headings, `aria-label` em navegações, foco visível, link "pular para o conteúdo" e contraste adequado.
- O tema claro/escuro é automático pelo sistema operacional; não há toggle manual.
- O hero ocupa a viewport (`100svh`) com texto sempre em tons claros sobre a foto; use as variáveis `--hero-*` definidas em `globals.css`.
- A vinheta do hero é controlada pela variável CSS `--hero-progress` (0 a 1), atualizada via scroll em `HeroBackdrop`; não use bibliotecas de animação para isso.
- As seções são separadas apenas pelo título (`h2`), que tem uma linha à direita (`::after`); não adicione linhas no início ou no fim das seções. O footer tem `border-top`, e listas de linhas (como Stack) usam separadores apenas entre itens (`.row + .row`).

## Hospedagem (Vercel)

- Deploy padrão da Vercel para Next.js, sem `vercel.json`.
- Build command: `npm run build`. Branch de produção: `main`.
- O projeto é totalmente estático no build; não há variáveis de ambiente, banco de dados ou rotas de API.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
