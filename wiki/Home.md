# reportmate-website

This repository is the source for [reportmate.app](https://reportmate.app), the
public marketing site for ReportMate. It is a static [Astro](https://astro.build)
site styled with Tailwind CSS, built to `dist/` and published by a GitHub
Actions workflow.

It contains no application code. Nothing here talks to a ReportMate API, reads
fleet data, or holds credentials. The one API-derived file is
`public/openapi.json`, which the interactive API reference renders and a daily
workflow regenerates from the reportmate-api source.

## What is in the repo

| Path | What it holds |
|---|---|
| `src/pages/` | One `.astro` file per route: `index`, `features`, `architecture`, `pricing`, `docs` |
| `src/layouts/Layout.astro` | The shared shell: `<head>` metadata, nav bar, footer, screenshot lightbox |
| `src/components/` | `FeatureBlock.astro`, `Mermaid.astro`, and three data-viz marks |
| `src/data/modules.js` | The ten data-module descriptions shared by the homepage and features page |
| `src/styles/global.css` | The Tailwind directives, imported by the layout |
| `public/` | Static assets: screenshots, icons, logo, `openapi.json` |
| `tailwind.config.mjs` | Brand, accent, and chart color scales |
| `postcss.config.mjs` | Runs Tailwind and Autoprefixer |
| `.github/workflows/deploy.yml` | Build and publish on push to `main` |
| `.github/workflows/openapi-sync.yml` | Daily regeneration of `public/openapi.json`, then a deploy when it changed |

## Pages in this wiki

| Page | What it covers |
|---|---|
| [[Getting-Started]] | Clone, install, run the dev server |
| [[Content-and-Pages]] | Where each page's copy lives and how to change it |
| [[Architecture]] | How the site is built, routing, components, shared data |
| [[Styling]] | Tailwind setup, the brand palette, layout conventions |
| [[Deployment]] | The actual build and publish path from the workflow file |
| [[Development]] | Day-to-day workflow, adding a page, adding an image |
| [[Troubleshooting]] | Failure modes visible in the code and their fixes |

## Other ReportMate repos

| Repo | Wiki | What it is |
|---|---|---|
| [reportmate-api](https://github.com/reportmate/reportmate-api) | [wiki](https://github.com/reportmate/reportmate-api/wiki) | FastAPI ingest and query backend; source of `public/openapi.json` |
| [reportmate-app-web](https://github.com/reportmate/reportmate-app-web) | [wiki](https://github.com/reportmate/reportmate-app-web/wiki) | Next.js dashboard |
| [reportmate-app-swift](https://github.com/reportmate/reportmate-app-swift) | [repo](https://github.com/reportmate/reportmate-app-swift) | ReportMate for Mac, the native macOS app |
| [reportmate-app-csharp](https://github.com/reportmate/reportmate-app-csharp) | [repo](https://github.com/reportmate/reportmate-app-csharp) | ReportMate for Windows, the native Windows app |
| [reportmate-cli](https://github.com/reportmate/reportmate-cli) | [wiki](https://github.com/reportmate/reportmate-cli/wiki) | `reportmateutil`, the admin command-line tool |
| [reportmate-mcp](https://github.com/reportmate/reportmate-mcp) | [wiki](https://github.com/reportmate/reportmate-mcp/wiki) | MCP server exposing the fleet to AI agents |
| [reportmate-client-mac](https://github.com/reportmate/reportmate-client-mac) | [wiki](https://github.com/reportmate/reportmate-client-mac/wiki) | macOS device agent |
| [reportmate-client-win](https://github.com/reportmate/reportmate-client-win) | [wiki](https://github.com/reportmate/reportmate-client-win/wiki) | Windows device agent |
| [terraform-azurerm-reportmate](https://github.com/reportmate/terraform-azurerm-reportmate) | [wiki](https://github.com/reportmate/terraform-azurerm-reportmate/wiki) | Azure deployment module |
| [terraform-aws-reportmate](https://github.com/reportmate/terraform-aws-reportmate) | [wiki](https://github.com/reportmate/terraform-aws-reportmate/wiki) | AWS deployment module |
| [selfhosted-docker-reportmate](https://github.com/reportmate/selfhosted-docker-reportmate) | [wiki](https://github.com/reportmate/selfhosted-docker-reportmate/wiki) | Docker Compose stack and Packer appliance |
