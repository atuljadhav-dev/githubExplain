<div align="center">
  <img src="public/logo.png" alt="GitHub Explain logo" width="88" />
  <h1>GitHub Explain</h1>
  <p><strong>Understand any public GitHub repository with AI-powered code exploration.</strong></p>
  <p>
    <a href="https://githubexplain.atuljadhav.dev">Live Website</a>
    ·
    <a href="https://github.com/atuljadhav-dev/githubExplain">Source Code</a>
    ·
    <a href="https://atuljadhav.dev">Developer Portfolio</a>
  </p>
</div>

![GitHub Explain banner](public/banner.png)

## Overview

GitHub Explain is a web application that helps developers explore and understand public GitHub repositories. Enter a repository URL to inspect its folder structure, open source files, read AI-generated repository context, and ask questions through an assistant that can inspect files in the selected codebase.

**Live:** [githubexplain.atuljadhav.dev](https://githubexplain.atuljadhav.dev)

## Features

- **Repository analysis:** Enter a public GitHub repository URL to load its folders and files.
- **Repository caching:** Store repository file-tree data in MongoDB and reuse it when the repository's last-modified value has not changed.
- **Interactive file explorer:** Expand folders, browse files, and keep multiple files open in tabs.
- **Code viewer:** View source files with syntax highlighting powered by Highlight.js.
- **Media preview:** Preview supported image, audio, and video files inside the repository explorer.
- **AI-generated repository context:** Use Gemini to summarize the repository's purpose, technologies, important files, and high-level execution flow.
- **Repository-aware AI assistant:** Ask questions about the selected codebase. The assistant can retrieve file content and request that a file be opened in the viewer.
- **SEO and social previews:** Configure page metadata, canonical URLs, Open Graph and Twitter cards, structured data, crawler rules, and a sitemap.
- **Generative Engine Optimization (GEO):** Expose an `/llms.txt` resource that describes the product, its capabilities, and important URLs for AI discovery systems.

## How it works

1. Paste a public GitHub repository URL on the homepage.
2. The application navigates to `/{owner}/{repo}`.
3. The backend checks the repository through the GitHub API and retrieves its file tree.
4. Repository metadata and the file tree are cached in MongoDB.
5. Gemini generates a repository summary and context that is stored with the repository record.
6. Browse the file tree, open source files, and ask the AI assistant questions about the repository.

## Tech stack

| Layer | Technology |
| --- | --- |
| Web framework | Next.js App Router |
| UI | React |
| Styling | Tailwind CSS |
| Database | MongoDB with Mongoose |
| GitHub integration | Octokit |
| Generative AI | Google Gen AI SDK, Gemini 2.5 Flash |
| HTTP requests | Axios |
| Code highlighting | Highlight.js |
| Chat rendering | Marked |
| Fonts | Geist and Geist Mono via `next/font` |

## Getting started

### Prerequisites

- Node.js and npm
- A MongoDB database
- A Google Gemini API key
- A GitHub personal access token (recommended to provide authenticated GitHub API access and higher rate limits)

### 1. Clone the repository

```bash
git clone https://github.com/atuljadhav-dev/githubExplain.git
cd githubExplain
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
GITHUB_TOKEN=your_github_personal_access_token
GEMINI_API_KEY=your_gemini_api_key
BASE_URL=http://localhost:3000
```

For production, set `BASE_URL` to the deployed application origin:

```env
BASE_URL=https://githubexplain.atuljadhav.dev
```

`BASE_URL` is used by server route handlers when they call other application API routes. Keep all API keys and database credentials in server-side environment variables. Do not commit `.env.local` or expose these values in client-side code.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Use the scripts defined in `package.json` for production builds and deployment. The source snapshot used to prepare this README did not include `package.json` or a lockfile, so exact dependency versions and available scripts are intentionally not listed here.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string used to store repository data and generated context. |
| `GITHUB_TOKEN` | Recommended | Token passed to Octokit for GitHub API requests. |
| `GEMINI_API_KEY` | Yes | API key used by the Google Gen AI SDK. |
| `BASE_URL` | Yes | Base origin used for internal API-to-API requests. Use the local origin in development and the deployed origin in production. |

## API routes

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/get-repo-files` | Checks a GitHub repository, retrieves its file tree, and caches the result in MongoDB. |
| `POST` | `/api/repo-summary` | Generates and stores repository context with Gemini. |
| `POST` | `/api/generate-repo-structure` | Builds a readable folder-tree representation from cached repository data. |
| `GET` | `/api/get-repo-file?owner={owner}&repo={repo}&path={path}` | Looks up a file in the cached repository tree. |
| `POST` | `/api/ai-response` | Processes the repository assistant conversation and its file-navigation tools. |
| `GET` | `/api/test` | Development/testing endpoint that returns repository records from MongoDB. Restrict or remove this endpoint before a public production deployment. |

## Project structure

```text
githubExplain/
├── public/
│   ├── banner.png             # Social preview / README banner
│   └── logo.png               # Site icon and brand logo
├── src/
│   ├── app/
│   │   ├── [owner]/
│   │   │   └── [repo]/
│   │   │       ├── layout.js  # Dynamic repository metadata
│   │   │       └── page.jsx   # Repository explorer and code viewer
│   │   ├── api/
│   │   │   ├── ai-response/
│   │   │   ├── generate-repo-structure/
│   │   │   ├── get-repo-file/
│   │   │   ├── get-repo-files/
│   │   │   ├── repo-summary/
│   │   │   └── test/
│   │   ├── llms.txt/
│   │   │   └── route.js       # GEO / AI discovery resource
│   │   ├── globals.css
│   │   ├── layout.js          # Global metadata and structured data
│   │   ├── page.jsx           # Homepage and repository URL form
│   │   ├── robots.js          # robots.txt metadata route
│   │   └── sitemap.js         # Dynamic sitemap
│   ├── components/
│   │   └── Bot.jsx            # Repository-aware AI assistant
│   ├── lib/
│   │   ├── dbConnet.js        # MongoDB connection
│   │   ├── geminiConfig.js    # Google Gen AI client
│   │   ├── githubConfig.js    # Octokit client
│   │   └── siteConfig.js      # Site URL and shared SEO settings
│   └── models/
│       └── Repo.js            # Repository data model
└── README.md
```

## SEO and GEO configuration

The site configuration is centralized in `src/lib/siteConfig.js`:

- **Canonical domain:** `https://githubexplain.atuljadhav.dev`
- **Social preview:** `https://githubexplain.atuljadhav.dev/banner.png`
- **Brand icon:** `https://githubexplain.atuljadhav.dev/logo.png`

Keep the corresponding image files in the root `public/` directory. Next.js serves them at `/banner.png` and `/logo.png`.

The SEO implementation includes:

- Global title, description, keywords, canonical URL, author, and crawler metadata.
- Open Graph and Twitter card metadata using `banner.png`.
- `WebSite`, `SoftwareApplication`, and `Person` JSON-LD structured data.
- Dynamic title, description, canonical URL, and social metadata for repository routes.
- `/robots.txt` with the sitemap location and API disallow rule.
- `/sitemap.xml` containing the homepage and repository URLs stored in MongoDB.

The GEO implementation provides:

- `/llms.txt` with a concise description of GitHub Explain.
- Product capabilities, main URLs, source repository, and developer information for AI discovery systems.

These configurations help crawlers and AI discovery tools interpret the site. They do not guarantee search ranking, indexing, or citations.

## Data model

The `Repo` Mongoose model stores:

| Field | Description |
| --- | --- |
| `owner` | GitHub repository owner. |
| `repo` | Repository name. |
| `lastModified` | Last-modified timestamp used when checking cached repository data. |
| `files` | Cached repository tree and file metadata. |
| `systemPrompt` | Generated repository context used by the AI assistant. |

Only public GitHub repositories are accepted by the repository-fetching route.

## Deployment checklist

- Configure `MONGODB_URI`, `GITHUB_TOKEN`, `GEMINI_API_KEY`, and the production `BASE_URL` in the hosting provider's environment settings.
- Add `githubexplain.atuljadhav.dev` to the hosting provider and configure its DNS records.
- Confirm that `public/banner.png` and `public/logo.png` are present in the deployed project.
- Confirm that the homepage, repository pages, `/robots.txt`, `/sitemap.xml`, and `/llms.txt` load on the production domain.
- Restrict or remove `/api/test` before production use.
- Test repository loading, file previews, and AI chat with a public GitHub repository.

## Author

**Atul Jadhav**

- Portfolio: [atuljadhav.dev](https://atuljadhav.dev)
- GitHub: [atuljadhav-dev](https://github.com/atuljadhav-dev)
- LinkedIn: [atuljadhav-dev](https://www.linkedin.com/in/atuljadhav-dev)

---

<p align="center">Built to make exploring unfamiliar codebases easier.</p>
