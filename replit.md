# Replit run guide

- Start the web preview with `bun run dev` on port 5000.
- The frontend is a Vite React SPA using React Router; page routes are listed in `src/App.tsx`.
- `server/index.ts` serves Vite in development and the built site in production. `POST /api/submissions` validates consented form submissions and appends them to the connected Google spreadsheet using `GOOGLE_SHEETS_SPREADSHEET_ID`.
- Beauty booking, self-makeup class, and contact forms save a row before opening a prefilled `mailto:` draft. Visitors still need to tap Send in their email app; a saved row does not confirm that email was sent.
- Do not add other backend services or data storage without the owner's request.
