# Design System Game

`SPEC.md` is the source of truth. Read it first, then `docs/decisions.md` for the choices made on top of it.
Work on one milestone at a time (section 19) and stop for review after it.

## Commands

| Command             | Does                                                           |
| ------------------- | -------------------------------------------------------------- |
| `pnpm dev`          | Game with the real levels                                      |
| `pnpm dev:fixtures` | Game with the test levels, for working on the shell and engine |
| `pnpm check`        | Lint, type check, unit tests, build                            |
| `pnpm test:e2e`     | Playwright. Builds the app first                               |
| `pnpm storybook`    | Component catalog                                              |
| `pnpm format`       | Prettier                                                       |

Node 26 (see `.nvmrc`) and pnpm.

## Conventions

- Import with `@/`, for example `@/game/types`.
- Shell styles use `--ds-*` tokens from `src/design-system/tokens`. Plank styles use `--plank-*` inside `.plank`. Never mix them.
- Hex colors are allowed only in token files and `*.messy.module.css`. Stylelint enforces this.
- Component: folder in `src/design-system/components/Name/` with `Name.tsx`, `Name.module.css`, `Name.stories.tsx`, `Name.test.tsx`, and a "when to use" note above the component.
- Game logic is pure functions with tests. React only renders it.
- Level text and answers live in `content.ts`. A level never imports another level.
- No drag-only interactions, no state shown by color alone, visible focus everywhere, 44px targets.
- No new dependency outside SPEC section 12 without a reason in `docs/decisions.md`.
- Conventional Commits, small.
