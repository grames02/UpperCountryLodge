# Upper Country Lodge

The website for **Upper Country Lodge**, my family's mountain lodge in Altamont, Utah, near the Uinta Mountains. It will replace the current WordPress site at [uppercountrylodge.com](https://uppercountrylodge.com).

I'm building it as a real site for my family and as a portfolio project. The commit history and pull requests show the process from design mockups to a working site.

## Tech stack

| Area      | Choice                                                       |
| --------- | ------------------------------------------------------------ |
| Front end | React 19, TypeScript, Vite                                   |
| Routing   | React Router                                                 |
| Styling   | Tailwind CSS v4 (custom theme and "liquid glass" utilities)  |
| Backend   | Supabase (Postgres, auth, Row Level Security, Edge Function) |
| Testing   | Vitest + React Testing Library                               |
| Quality   | oxlint, Prettier, GitHub Actions CI on every push and PR     |

## Design

The site started as mockups I made in Canva ([`docs/design/`](docs/design)):

| Home                                             | Lodge Packages                                                   |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| ![Home page mockup](docs/design/Home%20Page.png) | ![Packages page mockup](docs/design/Lodge%20Packages%20Page.png) |

The palette (cream, sage, bark brown, pine green) comes from the mockups. The header and the text cards placed over photos use a frosted "liquid glass" style. It falls back to solid colors for users who have turned on reduced transparency in their OS settings.

## Roadmap

- [x] Project setup, theme, layout, and page routing
- [x] Real photography (optimized WebP, HEIC support)
- [ ] Our Story, FAQ, and Contact content (placeholder text in place)
- [x] "Notify me when we open" sign-up form (Supabase)
- [x] Admin area: team login, sign-up list with CSV export, and admin-only user management ([setup guide](docs/supabase-setup.md))
- [ ] Booking calendar with availability rules for overlapping packages (after construction is finished)
- [ ] Deploy and move uppercountrylodge.com off WordPress

## Running locally

Requires Node.js 24+.

```bash
npm install
cp .env.example .env.local   # fill in Supabase keys when the backend is added
npm run dev                  # http://localhost:5173
```

| Script           | What it does                                                 |
| ---------------- | ------------------------------------------------------------ |
| `npm run dev`    | Start the dev server                                         |
| `npm run test`   | Run the unit and component tests                             |
| `npm run check`  | Lint, format check, type check, test, and build (same as CI) |
| `npm run format` | Format everything with Prettier                              |

## Project structure

```
src/
  components/   shared UI (layout: header, footer)
  config/       site name, navigation links
  data/         typed content (lodge packages)
  hooks/        reusable React hooks
  pages/        one component per route
docs/design/    original Canva mockups
```
