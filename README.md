# Nandha Kumar V — Portfolio

A responsive portfolio for **Nandha Kumar V**, a Chennai-based full-stack developer open to freelance projects and full-time roles. Built with Angular and designed to present selected work, technical skills, experience, and contact options in one place.

## Highlights

- Responsive layout with light and dark themes
- Smooth in-page navigation, animated section reveals, and count-up statistics
- Skills ticker with illustrated skill categories
- Filterable project gallery with detailed case-study dialogs
- Contact form validation with prefilled WhatsApp and email drafts
- Search and social-sharing metadata, plus a custom SVG favicon

> The contact form prepares a message for WhatsApp or an email app. Visitors review and send it there; the site does not submit messages to a backend.

## Built with

| Technology | Use |
| --- | --- |
| Angular 22 | Application framework |
| TypeScript | Application logic |
| CSS | Responsive layout, themes, and animations |
| Lenis | Smooth scrolling |
| Inter | Interface typography |

## Run locally

### Requirements

- Node.js 22 or later
- npm

Clone your GitHub repository, then install dependencies and start the development server:

```bash
git clone <your-repository-url>
cd <repository-folder>
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200). The development server reloads the page when source files change.

On Windows PowerShell, if the `npm` command is blocked by script execution policy, use `npm.cmd` instead (for example, `npm.cmd ci` and `npm.cmd start`).

## Build

Create an optimized production build:

```bash
npm run build
```

The deployable site is generated in:

```text
dist/nandha-portfolio/browser
```

Other available scripts:

| Command | Description |
| --- | --- |
| `npm start` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run watch` | Rebuild in development mode when files change |

## Deploy to Vercel

1. Push the project to GitHub.
2. In Vercel, select **Add New → Project** and import the repository.
3. Use the following project settings:
   - **Framework Preset:** Angular
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/nandha-portfolio/browser`
   - **Install Command:** `npm install` (or leave Vercel's detected npm default)
4. Select **Deploy**.

After connecting the repository, pushes to the configured production branch trigger new deployments automatically.

## Update portfolio content

- **Name, contact details, statistics, projects, case studies, and skills:** `src/app/data.ts`
- **Section copy and markup:** the relevant files in `src/app/sections/`
- **Project illustrations:** the matching `@case` in `src/app/sections/projects.html`
- **Global styling and responsive behavior:** `src/styles.css`
- **Page title, SEO/social metadata, and font:** `src/index.html`
- **Favicon:** `public/favicon.svg`

When adding a project, add an entry to `PROJECTS` and a matching entry to `CASES` in `src/app/data.ts` using the same project ID. Add a matching project illustration case in `src/app/sections/projects.html`.

## Repository layout

```text
public/                 Static assets and favicon
src/
  app/
    core/                Scroll service
    sections/            Portfolio sections and UI
    shared/              Reusable directives
    data.ts              Portfolio content
  index.html             Document metadata and app entry point
  styles.css             Global styles
```
