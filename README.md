# Adelmo — Portfólio & Currículo Interativo

Site de portfólio pessoal construído com **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide React** e **Framer Motion**. Pronto para deploy na **Vercel**.

## Estrutura Principal

- `src/data/profile.ts` — dados pessoais, bio, skills, métricas e links de contato.
- `src/data/projects.ts` — catálogo centralizado dos projetos exibidos na Home, em `/projetos` e em `/projetos/[slug]`.
- `src/components/` — componentes modulares (`Navbar`, `Footer`, `ThemeToggle`, `ProjectCard`, `ProjectLogo`, `ScreenshotGallery`, etc.).
- `src/app/` — rotas App Router (`/`, `/projetos`, `/projetos/[slug]`).
- `public/images/projects/` — pastas reservadas para as logos e screenshots reais (veja `public/images/projects/README.md`).

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build de produção

```bash
npm run typecheck
npm run build
npm start
```

## Personalização rápida

1. Atualize seu e-mail, LinkedIn, GitHub e bio em `src/data/profile.ts`.
2. Adicione ou edite projetos em `src/data/projects.ts` (incluindo links de repositório e demo).
3. Envie `logo.png` e `print-1.png` / `print-2.png` / `print-3.png` para:
   - `public/images/projects/minha-gestao/`
   - `public/images/projects/lucro-na-rua/`
4. (Opcional) Envie seu PDF de currículo para `public/cv-adelmo.pdf`.
