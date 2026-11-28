# Repository Guidelines

## Project Structure

- `app/` contains Next.js App Router pages, layouts, global styles, and API routes. The chat endpoint lives at `app/api/chat/route.ts`, with its tools in `app/tools/`.
- `actions/` contains server actions for YouTube analysis and content generation. `convex/` holds the database schema and backend functions. Treat `convex/_generated/` as generated code.
- `components/` contains shared React components, with UI primitives in `components/ui/`. Put shared utilities in `lib/`, type definitions in `types/`, feature flags in `features/`, and static assets in `public/`.

## Local Development and Build

Copy `.env.example` to `.env.local` and populate the credentials needed for the features you’re working on. Keep local credentials out of Git.

- `npm ci` installs dependencies from the committed lockfile.
- `npm run dev` starts the Turbopack development server at `http://localhost:3000`.
- `npm run build` creates a production build. `npm start` serves that build locally.
- `npx tsc --noEmit` runs the strict TypeScript check. The `npm run lint` script invokes `next lint` and requires ESLint setup in this checkout.

## Coding Style

Use two-space indentation and match the surrounding TypeScript style. Use PascalCase for feature components such as `ThumbnailGeneration.tsx`, lowercase filenames for UI primitives such as `button.tsx`, and camelCase for actions such as `getVideoDetails.ts`. Follow Next.js conventions for `page.tsx`, `layout.tsx`, and `route.ts`. Use the `@/` alias for imports across top-level directories and reuse existing Tailwind styles and UI primitives.

## Testing

The repository has no configured automated test runner or coverage threshold. Run the TypeScript check and production build, then exercise the affected flow locally. For changes to generation or analysis, check both a successful request and a relevant failure, such as an invalid video URL.

## Commits and Pull Requests

Recent commits use short, plain-language summaries, such as “Updated the README file.” Write a subject that names the change. In the pull request, describe the user-facing impact, record the checks you ran, link any related issue, and include screenshots for visible UI changes.
