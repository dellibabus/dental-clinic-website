# PureSmile Dental

Static dental clinic frontend using the Next.js App Router, React, strict TypeScript and Tailwind CSS.

## Local development

Use Node.js 22 or newer with npm. Run `npm ci` and `npm run dev`, then visit http://localhost:3000.
The initial route displays the responsive header. Section links show a preview notice until their targets exist. No environment variables or backend are required.

## Checks

- `npm run lint` runs ESLint with zero warnings allowed.
- `npm run typecheck` generates route types and runs TypeScript.
- `npm run build` creates the production build. Use `npm start` to serve it.

## Project conventions

- Keep route files and theme utilities in `src/app`. The local Geist font uses the pinned Next.js distribution. Verify its path when upgrading Next.js.
- Use `@/` for imports from `src`. Keep branding in `src/config/site.ts` and images under `public/images`.
- Prefer server components. Import named icons from `lucide-react`.
- Shared Motion settings live in `src/lib/animations.ts`. The offline setup lacks the runtime. Install it with `npm install motion@12` before importing `motion/react`.
