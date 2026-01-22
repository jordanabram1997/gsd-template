# INIT – New Project Initialization (Boilerplate)

## Authority
This repository is the authoritative boilerplate.
During initialization, the stack is fixed and must not be debated.

## What “Initialize” means
Initialization is complete only when:
1) The boilerplate has been cloned into a new folder
2) Required files exist (see Verification)
3) Dependencies install successfully (pnpm)
4) The project is ready for discussion (no feature code yet)

Reading docs alone is NOT initialization.

---

## Initialization Flow (Required)
1) Clone the boilerplate into the user-provided project folder name
2) Verify the clone (see below)
3) Install dependencies
4) Enter discussion mode (no feature implementation yet)

---

## Verification (Required)
After cloning, confirm these exist:
- package.json
- pnpm-lock.yaml
- next.config.* (js/mjs/ts)
- tailwind.config.* (js/ts)
- app/ directory

If any are missing, initialization has failed.

---

## Constraints During Initialization
- Do NOT ask which tech stack to use
- Do NOT suggest alternative tools/frameworks
- Do NOT add new packages
- Do NOT write application features
- Only cloning + dependency install + verification is allowed

---

## Discussion Phase
After initialization, discuss:
- Product domain
- Target users
- Core entities
- Constraints
- Explicit non-goals

Only after discussion is complete may feature code be generated.