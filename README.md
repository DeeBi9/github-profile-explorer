# GitHub Profile Explorer

A web application that allows users to search for GitHub profiles and explore their repositories. Built as a take-home assessment demonstrating full-stack development with React, Node.js, and the GitHub API.

## Features

- **User Search** — Search any GitHub username to view their public profile
- **Profile Display** — Avatar, name, bio, follower/following counts, and repository count
- **Repository List** — Paginated list of repositories with Load More support
- **Sorting** — Sort repositories by stars, name, or last updated (client-side)
- **Repository Expansion** — Click to expand details: default branch, open issues, watchers, forks, and language breakdown
- **Language Distribution** — Recharts pie chart aggregating languages from expanded repositories
- **Recently Searched** — localStorage-backed history with max 10 entries (clickable)
- **Loading Skeletons** — Shimmer-based skeleton placeholders during API requests
- **Error Handling** — Graceful handling of 404, rate limits, network errors, and unexpected failures

## Architecture

```
github-repo-explorer/
├── client/              # React + Vite frontend
│   ├── src/
│   │   ├── components/  # UI components (SearchBar, ProfileCard, RepoCard, etc.)
│   │   ├── hooks/       # useGithub, useRecentSearches
│   │   ├── services/    # Axios API layer
│   │   ├── App.jsx      # Root component
│   │   ├── main.jsx     # Entry point
│   │   └── index.css    # All styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/              # Node.js + Express backend
│   ├── src/
│   │   ├── routes/      # Express route handlers
│   │   ├── services/    # Octokit GitHub API + in-memory cache
│   │   ├── app.js       # Express configuration
│   │   └── index.js     # Server entry point
│   ├── .env.example
│   └── package.json
├── e2e/                 # Playwright end-to-end tests
│   ├── playwright.config.js
│   └── search.spec.js
├── .gitignore
├── package.json         # Root scripts (dev, build, test:e2e)
└── README.md
```

**Key decisions:**
- No shared types package (JavaScript eliminates the need)
- No Redux, Context, or state library — a single `useGithub` hook is sufficient for 5 components
- No database or authentication — GitHub API tokens provide read-only access
- Single-server deployment — Express serves both API and static files

## Tech Stack

| Layer    | Technology                 | Purpose                        |
|----------|----------------------------|--------------------------------|
| Frontend | React 18, Vite 5           | UI framework, build tool       |
| Frontend | Axios                      | HTTP client                    |
| Frontend | Recharts                   | Language distribution chart    |
| Backend  | Node.js, Express 4         | API server                     |
| Backend  | Octokit (@octokit/rest)    | GitHub API client              |
| Backend  | In-memory Map cache        | 60-second TTL response cache   |
| Testing  | Playwright                 | End-to-end browser tests       |

## API Endpoints

| Method | Endpoint                                  | Description              |
|--------|-------------------------------------------|--------------------------|
| GET    | `/api/health`                             | Health check             |
| GET    | `/api/github/:username`                   | User profile + repos     |
| GET    | `/api/github/:username/repos/:repoName`   | Repository details + languages |

### Response Shapes

**`GET /api/github/:username`**
```json
{
  "user": {
    "login": "facebook",
    "avatar_url": "https://...",
    "name": "Meta",
    "bio": "...",
    "public_repos": 284,
    "followers": 12800,
    "following": 0,
    "html_url": "https://github.com/facebook",
    "blog": "https://opensource.fb.com/",
    "location": "Menlo Park, California",
    "company": "Meta",
    "created_at": "2009-03-18T22:12:13Z"
  },
  "repos": [
    {
      "id": 2126244,
      "name": "react",
      "full_name": "facebook/react",
      "description": "...",
      "html_url": "https://github.com/facebook/react",
      "language": "JavaScript",
      "stargazers_count": 234000,
      "forks_count": 48000,
      "open_issues_count": 1200,
      "updated_at": "2026-06-09T08:00:00Z"
    }
  ]
}
```

**`GET /api/github/:username/repos/:repoName`**
```json
{
  "default_branch": "main",
  "open_issues_count": 20619,
  "watchers_count": 13836,
  "forks_count": 157469,
  "languages": { "HTML": 355, "CSS": 256 }
}
```

**Error responses:**
```json
{ "error": "User not found", "status": 404 }
{ "error": "Rate limit exceeded. Try again in ~32 minutes.", "status": 403, "retryAfterMinutes": 32 }
{ "error": "GitHub API is temporarily unavailable", "status": 502 }
```

## Environment Variables

### Server (`server/.env`)

| Variable        | Required | Default     | Description                          |
|-----------------|----------|-------------|--------------------------------------|
| `PORT`          | No       | 3001        | Server port                          |
| `GITHUB_TOKEN`  | Yes      | —           | GitHub PAT with `public_repos` scope |
| `CORS_ORIGIN`   | No       | `*`         | Allowed CORS origin                  |

### Client (`client/.env`)

| Variable       | Required | Default | Description                                |
|----------------|----------|---------|--------------------------------------------|
| `VITE_API_URL` | No       | `/api`  | Backend API URL (proxy in dev, full in prod)|

## Local Setup

### Prerequisites

- Node.js 20+
- A [GitHub Personal Access Token](https://github.com/settings/tokens) with `public_repos` read-only scope

### Installation

```bash
# Clone and install dependencies
git clone <repo-url>
cd github-profile-explorer

# Root dependencies (Playwright)
npm install

# Client dependencies
cd client && npm install && cd ..

# Server dependencies
cd server && npm install && cd ..
```

### Configuration

```bash
# Server
cp server/.env.example server/.env
# Edit server/.env and add your GITHUB_TOKEN
```

### Development

```bash
# Start both client and server
npm run dev

# Or start individually:
npm run dev:server   # Express on port 3001
npm run dev:client   # Vite on port 5173 (proxies /api to 3001)
```

Open http://localhost:5173 in your browser.

### Production Build

```bash
npm run build
npm start            # Serves API + client/dist on port 3001
```

Open http://localhost:3001 in your browser.

### Run E2E Tests

```bash
npm run test:e2e
```

## Deployment

### Single-Server Deployment (Recommended)

1. Build the client: `npm run build`
2. Deploy the entire repository to any Node.js host (Railway, Fly.io, Render, DigitalOcean)
3. Set `GITHUB_TOKEN` and optionally `CORS_ORIGIN` and `PORT` as environment variables
4. Start with: `npm start`

The server is pre-configured to:
- Serve the built client from `client/dist/` as static files
- Handle all API routes under `/api`
- Fall back to `index.html` for client-side routing

### Two-Server Deployment

1. Deploy `server/` to Railway/Fly.io (Node.js)
2. Deploy `client/` to Vercel/Netlify (static)
3. Set `VITE_API_URL` on the client to the server's URL
4. Set `CORS_ORIGIN` on the server to the client's URL

## Design Decisions

### Why No TypeScript?

For a 2-3 day take-home, JavaScript reduces setup time, eliminates build configuration for type checking, and keeps the codebase more accessible to reviewers who may not be familiar with the project's type conventions.

### Why One Custom Hook?

A single `useGithub` hook manages all API state (user, repos, loading, error, sort, expand, pagination). This avoids Redux/Context ceremony for a small component tree. Data flows unidirectionally: hook → App → child components via props.

### Why Client-Side Sorting?

The GitHub API returns up to 100 repos per page. Sorting 100 items client-side avoids extra API round trips and is instant. If the app scaled to thousands of repos, server-side sorting would be added.

### Why Lazy Language Fetching?

Fetching languages for every repo on initial load would require N additional API calls. Instead, languages are fetched on-demand when a repo is expanded. The language chart aggregates data from expanded repos reactively.

### Why No Database?

The application is read-only. Caching GitHub API responses in memory (60s TTL) is sufficient for a demonstration. A database would add operational complexity without user-facing value for this scope.

### Why Plain Map Cache?

No external cache library (Redis, node-cache) is needed. A 30-line Map wrapper with TTL-based expiry is adequate for a single-process application with <100 unique keys.

## Tradeoffs

| Decision | Tradeoff |
|----------|----------|
| In-memory cache | Lost on server restart. Acceptable — data is refetched from GitHub. |
| 100 repo limit | Users with >100 repos only see the first 100. GitHub's API limit; pagination could be added. |
| Lazy languages | Chart is incomplete until enough repos are expanded. Better UX than N API calls on load. |
| Single-server deploy | Couples frontend and backend scaling. Fine for a demo; split for production traffic. |
| Plain CSS | More verbose than Tailwind but zero build complexity and no framework lock-in. |

## Future Improvements

- **Server-side pagination** for users with >100 repositories
- **Search within repos** (filter by name)
- **Dark mode** via CSS custom properties
- **Accessibility** — keyboard navigation, ARIA labels, focus management
- **Responsive optimizations** — better mobile layout for the language chart
- **Performance** — code-split Recharts with dynamic import
- **Testing** — unit tests for `useGithub` hook, integration tests for API routes
