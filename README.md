# Design System Game

A browser game that teaches design systems to complete beginners, one broken screen at a time.

![Level 1. Four Save buttons look different on four screens, and the player picks the one blue they should share.](docs/screenshot.png)

You are the first design system lead at a small startup. Its app, Plank, looks like several apps at once. Over 15 short levels you feel each problem first, get the concept that solves it, and use it to fix Plank. No coding or design experience needed.

- 15 levels of about 2 to 4 minutes, in 5 chapters
- A searchable Handbook with every term and component
- Works with a keyboard, on a phone, in light and dark, and with reduced motion

**Status:** all 15 levels are in the game. It has not been published yet, and the [beginner playtest](docs/playtest.md) has not been held yet. [SPEC.md](SPEC.md) is the source of truth, and [docs/decisions.md](docs/decisions.md) lists the choices made on top of it.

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
pnpm storybook                            # component catalog
```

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
