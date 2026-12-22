# Bhupendra Kanyal Portfolio

Personal portfolio for Bhupendra Kanyal, Senior Full Stack Developer (Node.js, TypeScript, React, Microsoft Azure, Docker, AI OCR, and MCP).

Built with Next.js 15, React 19, Tailwind CSS v4, TypeScript, and Motion using a 60-30-10 daylight color system (alabaster `#F3F5F8`, Prussian navy `#0A192F`, and cobalt `#1D5BFF`).

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Visit `http://localhost:3000/resume` for the printable resume view.

## Scripts

- `npm run dev`: Starts the Next.js development server with an in-memory webpack cache on Windows.
- `npm test`: Runs unit tests in `tests/` using Node's native test runner.
- `npm run typecheck`: Runs strict TypeScript checks (`tsc --noEmit`).
- `npm run build`: Creates the production build.
- `npm run start`: Serves the production build locally.

## Updating live project links or static PDF resume

All profile details, project URLs, work history, skills, and education live in `src/data/portfolio.ts`:

- To turn a project's live status badge into an external button, set `liveUrl` on `DocuVibes`, `ClearPort`, or `Fluentia` to its production URL.
- To serve a static resume PDF instead of the built-in `/resume` print page, place the PDF inside `public/resume/` and set `profile.resumePdfHref` to its public path (for example `"/resume/Bhupendra_Kanyal_Resume.pdf"`).
