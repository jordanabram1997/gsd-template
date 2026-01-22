# Standard Tech Stack – SaaS Boilerplate

## Authority
This file defines the standard, pre-approved tech stack.

This stack has already been selected.
It is non-negotiable during project initialization.

Do NOT ask which stack to use.
Do NOT suggest alternatives.

---

## Runtime & Tooling
- Node.js: 20.x (LTS)
- Package Manager: pnpm
- Language: TypeScript (strict)

---

## Frontend
- Framework: Next.js (App Router)
- Rendering: Server-first
- Client Components: Only when required
- Routing: App Router only

---

## Backend
- Backend Pattern: Next.js Server Actions
- API Routes: Avoid unless explicitly justified
- Background Jobs: Not included by default

---

## Database
- Database: PostgreSQL
- ORM: Drizzle ORM
- Migrations: Drizzle Kit
- Naming:
  - Database: snake_case
  - Code: camelCase

---

## Authentication
- Auth Provider: <DEFINE YOUR DEFAULT>
- Session Strategy: <DEFINE>
- Multi-tenant aware by default

---

## Styling
- Tailwind CSS
- No UI component library by default
- Headless components allowed if necessary

---

## Testing (Optional)
- Unit Testing: Vitest
- E2E Testing: Playwright

Testing is enabled only if required by the project.

---

## Explicit Non-Choices
The following technologies are NOT part of the standard stack
and should not be suggested unless explicitly approved:

- Prisma
- MongoDB
- Firebase
- Supabase
- tRPC
- Experimental React frameworks

---

## Change Policy
Changes to this stack must be:
- Intentional
- Documented
- Reviewed

This file should change infrequently.
