# ALX Rick and Morty App

A Next.js application that lists Rick and Morty episodes using the public GraphQL API. It includes Apollo Client for data fetching, a React Error Boundary for graceful error handling, and Sentry integration for error monitoring.

## Features
- Rick and Morty episodes list via GraphQL
- Apollo Client state management
- Error boundary to catch render errors
- Sentry error monitoring (client and server)
- Tailwind-like utility classes for styling

## Tech Stack
- Next.js
- React
- Apollo Client (GraphQL)
- TypeScript
- Sentry (@sentry/react, @sentry/nextjs)

## Getting Started

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)

### Install
```bash
npm install
```

### Development
```bash
npm run dev
```
Then open `http://localhost:3000` in your browser.

### Production Build
```bash
npm run build
npm start
```

## Sentry Setup (Error Monitoring)
This project is pre-wired for Sentry.

1. Create a project on Sentry and obtain your DSN.
2. Update the DSN placeholder in the following files:
   - `sentry.client.config.js`
   - `sentry.server.config.js`

Replace:
```js
dsn: "YOUR_SENTRY_DSN_HERE"
```
with your actual DSN value.

3. Optionally, configure your organization and project in `next.config.js` for Sentry’s Webpack plugin:
```js
org: "your-org-name",
project: "your-project-name",
```

4. The error boundary already reports exceptions to Sentry:
- `components/ErrorBoundary.tsx` calls `Sentry.captureException` inside `componentDidCatch`.

### Test Sentry
An `ErrorProneComponent` is included to intentionally throw an error:
- `components/ErrorProneComponent.tsx` throws on render
- Used inside `pages/index.tsx` wrapped by `ErrorBoundary`

Open the home page; the error boundary UI should appear and the error should be reported to Sentry.

## Project Structure
```
alx-rick-and-morty-app/
  components/
    common/
      EpisodeCard.tsx
    ErrorBoundary.tsx
    ErrorProneComponent.tsx
  graphql/
    apolloClient.ts
    queries.ts
  interfaces/
    index.ts
  pages/
    _app.tsx
    index.tsx
  styles/
    globals.css
  next.config.js
  sentry.client.config.js
  sentry.server.config.js
  README.md
  .gitignore
```

## Notes
- This app uses the public Rick and Morty GraphQL API.
- If you introduce your own environment variables, add them to `.env.local` and ensure they are ignored by Git.

## License
This project is for educational purposes (ALX) and does not include a specific license. Add one if needed.
