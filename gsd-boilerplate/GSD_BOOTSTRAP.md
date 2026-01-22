# GSD Bootstrap Prompt (gsd-new-project)

Copy/paste this prompt verbatim when starting a new project.
The user should only replace:
- <PROJECT_FOLDER_NAME>

---

```text
We are creating a new project folder named "<PROJECT_FOLDER_NAME>".

You have permission to run shell commands and write files.

Use the GitLab boilerplate repository as the ONLY base:
- https://gitlab.com/JordanAbram1997/gsd-template/-/tree/main/gsd-boilerplate?ref_type=heads

Required actions (in order):
1) git clone the boilerplate into "./<PROJECT_FOLDER_NAME>"
2) Verify the clone succeeded by checking these exist in the new folder:
   - package.json
   - pnpm-lock.yaml
   - next.config.* (js/mjs/ts)
   - tailwind.config.* (js/ts)
   - app/
3) Run "pnpm install" inside the new folder
4) Stop and enter discussion mode (do not implement features yet)

Constraints:
- Do NOT ask which tech stack to use
- Do NOT suggest alternatives
- Do NOT add packages during initialization
- If you cannot clone or write files, say so explicitly and stop
