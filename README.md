# Design System Game

A browser game that teaches design systems to complete beginners, one broken screen at a time.

**[Play it now](https://design-system-game.bkads.in/)**. It is free, runs in your browser and needs no account.

![Level 1. Four Save buttons look different on four screens, and the player picks the one blue they should share.](docs/screenshot.png)

You are the first design system lead at a small startup. Its app, Plank, looks like several apps at once. Over 15 short levels you feel each problem first, get the concept that solves it, and use it to fix Plank. No coding or design experience needed.

- 15 levels of about 2 to 4 minutes, in 5 chapters
- A searchable Handbook with every term and component
- Works with a keyboard, on a phone, in light and dark, and with reduced motion

**Status:** the game is complete and online. It has been tested in Chromium only so far. Reports from Firefox, Safari, phones and screen readers are very welcome: [open an issue](https://github.com/codewithbalaji/design-system-game/issues).

## How to play

1. Press "Start level 1" on the home page.
2. Each level has five steps: read the **brief**, **try** to fix the problem, learn the **concept**, use it to **fix** Plank, and see the **result**.
3. Finish a level to open the next one. No mistakes and no hints usually earn 3 stars. Levels 14 and 15 have their own star rules.

There is no game over. A wrong answer shows what it would do to Plank and why, and you try again. To look around freely, turn on "Unlock all levels" in Settings.

## The levels

| Level | Chapter            | Title                              | What you take away                                                      |
| ----- | ------------------ | ---------------------------------- | ----------------------------------------------------------------------- |
| 1     | 1. The mess        | What is a design system?           | Tokens are values, components are parts, guidelines are rules.          |
| 2     | 1. The mess        | Why do you need one?               | Build a system when reuse saves more than upkeep costs.                 |
| 3     | 1. The mess        | Design system vs component library | You can install a library. You have to adopt a system.                  |
| 4     | 2. The parts       | Atomic Design                      | Compose big things from small ones. Don't argue about the names.        |
| 5     | 2. The parts       | Stakeholders                       | One person can cover several roles, but no role can be skipped.         |
| 6     | 2. The parts       | Terminology                        | Guidelines say how to use the system. Governance says how to change it. |
| 7     | 3. The plan        | Making a design system             | From scratch, decide. From existing, discover first.                    |
| 8     | 3. The plan        | Visual audit                       | Ask why it's different before making it the same.                       |
| 9     | 3. The plan        | Design language                    | Say what happened, what it means, and what to do next.                  |
| 10    | 4. The foundations | Color tokens and dark mode         | Name tokens by purpose, not appearance.                                 |
| 11    | 4. The foundations | Layout tokens                      | Spacing sets rhythm, the grid aligns, breakpoints change the layout.    |
| 12    | 4. The foundations | Typography and iconography         | Few sizes, one icon style, one meaning per icon.                        |
| 13    | 5. The product     | Core components                    | A component is done when its states and rules are done.                 |
| 14    | 5. The product     | Tooling and releases               | Breaking means changed behavior or appearance, not only errors.         |
| 15    | 5. The product     | Running the system                 | Success is adoption, not the number of components.                      |

## Run it

You need Node 26 and pnpm.

```sh
git clone https://github.com/codewithbalaji/design-system-game.git
cd design-system-game
pnpm install
pnpm dev            # the game, on http://localhost:5173
pnpm dev:fixtures   # the game shell with test levels
```

## Check it

```sh
pnpm check                                # lint, types, unit tests, build
pnpm exec playwright install chromium     # once
pnpm test:e2e
pnpm storybook                            # component catalog
```

## Built with

React, TypeScript, Vite, React Router, CSS Modules with custom properties, Radix UI, Zod and Lucide. Tested with Vitest, Testing Library, Playwright and axe. There is no backend.

## Structure

| Folder              | Holds                                |
| ------------------- | ------------------------------------ |
| `src/app`           | Routes, page frame, titles and links |
| `src/design-system` | The game's own tokens and components |
| `src/game`          | Engine, save system, level shell     |
| `src/levels`        | One folder per level: text and logic |
| `src/plank`         | The simulated app that players fix   |
| `src/handbook`      | Handbook entries and search          |
| `src/pages`         | Screens                              |
| `e2e`               | Playwright tests                     |
| `docs`              | Decisions, playtest and deployment   |

To add a level, start from an existing folder in `src/levels`. The game finds it by itself. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Documents

- [SPEC.md](SPEC.md): what the game must do. It is the source of truth
- [docs/decisions.md](docs/decisions.md): choices made on top of the spec
- [docs/deployment.md](docs/deployment.md): how to publish it
- [docs/playtest.md](docs/playtest.md): how to test it with a beginner
- [CONTRIBUTING.md](CONTRIBUTING.md): how to change it

## Publish it

The build is a folder of static files, with settings for Cloudflare included. See [docs/deployment.md](docs/deployment.md).

## Privacy

No cookies, analytics, trackers or third-party requests. Progress stays in your browser's local storage. In Settings you can export it to a file, import it or erase it.

## Credits

- The topic list follows the public [Design System roadmap](https://roadmap.sh/design-system) at roadmap.sh. They do not endorse this game.
- [Atomic Design](https://atomicdesign.bradfrost.com/) is by Brad Frost.
- Fonts: Inter and Space Grotesk, SIL Open Font License 1.1. Licences are in `src/design-system/fonts`.
- Icons: Lucide, ISC License.

## Fictional data

Plank, its people, projects, prices and scores are made up. Any likeness to real companies or people is a coincidence. The only real products named are the public design systems linked at the end of the game and in the Handbook.

## Contributing

Ideas, bug reports and pull requests are welcome. If something in a level confused you, that is worth an issue too. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE). You can use, change and share the code, also commercially, if you keep the licence notice. The fonts and icons keep their own licences, listed under Credits.
