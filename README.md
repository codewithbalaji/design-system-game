# Design System Game

A browser game that teaches design systems to complete beginners, one broken screen at a time.

**Status:** the project setup and game shell are done (M0 and M1). The levels start in M2. See [SPEC.md](SPEC.md) section 19.

## Run it

You need Node 26 and pnpm.

```sh
pnpm install
pnpm dev            # the game
pnpm dev:fixtures   # the game shell with test levels
```

## Check it

```sh
pnpm check                                # lint, types, unit tests, build
pnpm exec playwright install chromium     # once
pnpm test:e2e
pnpm storybook
```

## Structure

| Folder              | Holds                                |
| ------------------- | ------------------------------------ |
| `src/app`           | Routes, providers, error boundary    |
| `src/design-system` | The game's own tokens and components |
| `src/game`          | Engine, save system, level shell     |
| `src/levels`        | Level list and content               |
| `src/plank`         | The simulated app that players fix   |
| `src/pages`         | Screens                              |
| `docs`              | Decisions and playtest notes         |

## Privacy

No cookies, analytics, trackers or third-party requests. Progress stays in your browser's local storage.

## Credits

- The topic list follows the public [Design System roadmap](https://roadmap.sh/design-system) at roadmap.sh. They do not endorse this game.
- Atomic Design is by Brad Frost.
- Fonts: Inter and Space Grotesk, SIL Open Font License 1.1. Licences are in `src/design-system/fonts`.
- Icons: Lucide, ISC License.

Plank, its people, projects and data are fictional.
