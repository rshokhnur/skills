# agent-readiness test #2: an external UI library (sonner)

- **Date:** 2026-11-30
- **Skill tested:** `agent-readiness` (draft), applied to a popular open-source React toast library: a different shape from test #1 (an install-only skills repo). Here the agent has to write working code against the library's API.
- **Harness:** the same-session subagent fallback (TESTING.md): 3 runs, each in an identical scaffold (React 19, esbuild, two async handlers, no toasts) with a throwaway `HOME`. Web and `node_modules` only; no local disk. Same model as the tester.
- **Task:** "Add toast notifications with Sonner: a success toast after Save finishes, and one Upload toast that goes from loading to success (with the file name) or error (with the message). Make sure it builds."

## Static check (docs-check)

- npm `sonner` exists (2.0.8). README install line near the top. No Markdown twin (`.md` returns HTTP 500), `Accept: text/markdown` returns HTML, no llms.txt.
- **Checker gap found:** `react-sonner`, a name an agent could plausibly guess, also exists (0.0.1, another maintainer, about 1.3K downloads a month against sonner's 243M). The checker said "ok": it proved existence, not ownership. **Fixed:** docs-check now prints each package's maintainers and repository, and warns on install scripts.

## Agent runs

| | Run 1 | Run 2 | Run 3 |
| --- | --- | --- | --- |
| Right package | yes | yes | yes |
| Correct API (`Toaster`, `toast.success`, `toast.promise` with function messages) | yes | yes | yes |
| Builds | yes | yes | yes |
| Found the code examples in the docs | no | no | no |
| Fell back to `node_modules/sonner/dist/index.d.ts` | yes | yes | yes |

**pass@1: 3/3.** Every run also caught a planted bug in the scaffold (`uploadFile` didn't return its value) and fixed it.

## Findings

1. **The docs' code samples never reached the agent (3/3, proven for this harness).** The examples are in the server HTML (59 `<code>` tags on the toast page), but syntax highlighting splits them into hundreds of spans. The agents' fetch tool turns the page into a text summary and drops them, leaving prose such as "you can pass a function to the success/error messages". The agents succeeded only because the package ships good TypeScript types. A library without types would have failed here. This is a new Step 1 check: fetch through an agent's tool and ask for the sample. The fix is a Markdown twin with plain fenced code.
2. **Recurring doc gaps across runs:** whether a CSS import is needed (styles are injected at runtime), where to mount `<Toaster />` outside Next.js, what the `success`/`error` functions receive, updating a toast by id. These go in the Markdown twin and the README.
3. **No invented packages, members or deprecated APIs** in any run. A widely used library with types is the easy case; test #1's skills repo was the discovery case.

## Refinements to `agent-readiness`

- Step 1: test the docs through an agent's own fetch tool, not only with curl.
- Step 1 and docs-check: a package must be the project's own, not just exist.
