# hoboldinho.com.br

Site pessoal de **Gabriel Hobold** — desenvolvedor Full Stack e especialista em integrações.

O projeto é uma única página, minimalista e em português, que apresenta quem ele é profissionalmente: resumo, experiência, projetos em destaque, stack, formação e contato. Todo o conteúdo foi baseado no currículo do Gabriel.

## Stack

- [Node.js](https://nodejs.org/) (requer `>= 20.9`)
- [TypeScript](https://www.typescriptlang.org/)
- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- CSS puro (sem frameworks de UI)
- Hospedagem na [Vercel](https://vercel.com/)

## Como rodar localmente

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento em http://localhost:3000
npm run dev

# build de produção
npm run build

# servir o build de produção
npm run start
```

### Scripts

| Script              | Descrição                                 |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Inicia o servidor de desenvolvimento       |
| `npm run build`     | Gera o build de produção                   |
| `npm run start`     | Serve o build de produção                  |
| `npm run lint`      | Executa o ESLint                           |
| `npm run typecheck` | Verifica os tipos com o TypeScript         |

## Estrutura

```text
src/
├── app/
│   ├── eu.jpeg       # foto de fundo do topo da página
│   ├── globals.css   # estilos globais, tema claro/escuro e layout
│   ├── icon.svg      # favicon
│   ├── layout.tsx    # layout raiz, metadados e idioma (pt-BR)
│   └── page.tsx      # única página do site
├── components/
│   └── hero-backdrop.tsx  # foto do topo com vinheta animada pelo scroll
└── content/
    └── profile.ts    # todo o conteúdo textual (experiência, projetos, stack...)
```

Para atualizar informações profissionais, edite apenas `src/content/profile.ts`.

## Deploy

O deploy é feito na **Vercel** com integração ao repositório Git. A Vercel detecta o Next.js automaticamente e usa:

- **Build command:** `npm run build`
- **Framework preset:** Next.js
- **Branch de produção:** `main`

Não é necessária nenhuma configuração adicional (`vercel.json`).
