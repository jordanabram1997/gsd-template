# Project Initialization – SaaS Boilerplate

## Authority
This file defines how projects are initialized using this boilerplate.

When initializing a project:
- This file MUST be read first
- All defaults MUST be assumed
- No setup-related questions should be asked
- No code should be generated until discussion is complete

This file is authoritative.

---

## Purpose
This repository is a pre-configured SaaS boilerplate.

All core technical decisions (frameworks, tooling, stack) are already made
and should not be revisited during project initialization.

This file defines:
- What “initialized” means
- The initialization flow
- When discussion is allowed

---

## Definition of “Initialized”
A project is considered initialized when:

1. The boilerplate repository is loaded
2. Dependencies can be installed successfully
3. Environment variables exist
4. The application runs locally
5. The database connection succeeds (if applicable)

If these conditions are not met, the project is NOT initialized.

---

## Source Boilerplate
- Canonical Repository: <GITLAB_REPO_URL>
- Branch: main

This repository already contains:
- A working Next.js application
- Tailwind CSS configuration
- Dependency configuration
- Tooling configuration

This repository IS the stack.

---

## Tech Stack
The mandatory tech stack is defined in `STACK.md`.

During initialization:
- `STACK.md` MUST be read
- No alternatives may be suggested
- No stack decisions may be revisited

The stack is not a discussion topic.

---

## Environment Configuration
Required environment variables (minimum):

- DATABASE_URL
- AUTH_SECRET
- NEXT_PUBLIC_APP_URL

An example `.env.example` or `.env.local` file exists in the repository.

---

## Local Development
Standard commands:

- Install dependencies:
  `pnpm install`

- Start development server:
  `pnpm dev`

- Build:
  `pnpm build`

No custom commands unless explicitly documented.

---

## Discussion Phase
After initialization, discussion may begin.

Discussion topics include:
- Product domain
- Target users
- Core features
- Constraints
- Explicit non-goals

Application code MUST NOT be generated until discussion is complete.

---

## Change Policy
Changes to this boilerplate must be:
- Intentional
- Reviewed
- Rare

This file should change infrequently.
