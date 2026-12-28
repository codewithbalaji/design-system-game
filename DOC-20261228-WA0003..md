# SPEC: Design System Game

A browser game that teaches design systems to complete beginners in 15 playable levels.

This file is the source of truth for the build. If the code and this file disagree, follow this file or update it in the same pull request.

**Contents**

1. Goal and audience
2. Rules for the agent
3. Story and game structure
4. The level loop
5. Scoring, hints and unlocking
6. Screens and navigation
7. Shared content: the fictional app
8. The 15 levels
9. Handbook
10. Visual design
11. Accessibility
12. Tech stack
13. Architecture
14. Data types and save format
15. Shared components
16. Testing
17. Performance, SEO, privacy, security
18. Repo, CI and deployment
19. Milestones and acceptance criteria
20. Definition of done
21. Out of scope for v1
22. Decisions already made, and open questions
- Appendix A: topic coverage checklist
- Appendix B: starter prompts

---

## 1. Goal and audience

**Goal:** a person with no design system knowledge plays for 45 to 60 minutes and can then explain what a design system is, why each part exists, and what goes wrong without it.

**Core idea:** the player *feels the problem first*, then gets the concept as a tool that fixes it. Never open a level with a definition.

| Audience | Needs |
|---|---|
| Complete beginner (primary) | Plain words, no coding, hints, no dead ends |
| Frontend developer | Optional "See the code" panel in every level |
| Designer or product manager | Clear reasons and consequences, no code required |

**Success criteria**

- A new player finishes levels 1 to 3 without outside help.
- Each level takes about 2 to 4 minutes.
- After a level, the player can answer its recall question.
- The whole game can be completed with a keyboard only, and on a 360px wide phone.

---

## 2. Rules for the agent

1. Work milestone by milestone (section 19). Stop after each milestone (or after the last one the prompt names), summarise what was built, and wait for review.
2. **Build levels 1 to 3 fully before starting level 4.** They prove the format.
3. Use the content in section 8 as written. Small wording fixes are fine. Do not change which answers are correct, the scoring numbers or a level's learning goal without asking.
4. All companies, people and data in the game are fictional. Do not use real company names, customer names or business data anywhere in the repo.
5. Do not add a dependency that is not in section 12 without explaining why.
6. No placeholder levels in a finished milestone: no "coming soon" text, dead buttons or TODO content in unlocked areas.
7. Before calling work done, run lint, type check, unit tests, end-to-end tests and the production build. Report real results, including failures.
8. Make small commits using Conventional Commits, for example `feat(level-03): add situation cards`.
9. If something here is unclear or contradictory, choose the simplest option that keeps the learning goal, and record it in `docs/decisions.md`. Ask first only if the choice is expensive to undo.

---

## 3. Story and game structure

**Working title:** Design System Game. Keep the title in one constant so it can be renamed.

**Premise:** the player is the first design system lead at a small fictional startup. Its product, **Plank**, is a project tracker that grew too fast. Every screen looks slightly different, users are confused and developers keep fixing the same things. Each level is a real problem landing on the player's desk.

**Characters** (text and simple initials avatars only):

| Name | Role | Voice |
|---|---|---|
| Mira | Product manager | Direct, brings the problems |
| Dev | Frontend developer | Practical, slightly tired |
| Isha | Designer | Precise, cares about details |
| Sam | User of Plank | Honest about what is confusing |

**Progression:** Plank visibly improves as levels are won. The home screen shows a live preview of Plank reflecting completed levels. By level 15 it looks consistent, readable and calm.

**Chapters**

| Chapter | Levels | Theme |
|---|---|---|
| 1. The mess | 1 to 3 | What a design system is and why it matters |
| 2. The parts | 4 to 6 | Building blocks, people, words |
| 3. The plan | 7 to 9 | Rollout, audit, design language |
| 4. The foundations | 10 to 12 | Color, layout, type and icons |
| 5. The product | 13 to 15 | Components, releases, running the system |

---

## 4. The level loop

Every level uses the same five phases, in this order. The shell handles the phases, so a level only supplies content and two interactive scenes.

| Phase | What happens | Limits |
|---|---|---|
| **1. Brief** | A character's message describes the problem. Button: "Take a look" | Max 40 words |
| **2. Struggle** | The player tries to fix it without the concept. It is slow, incomplete or backfires | 30 to 60 seconds, always completable or skippable |
| **3. Concept** | The concept is unlocked: name, plain explanation, one visual | Max 60 words |
| **4. Fix** | The player solves the real problem using the concept | 1 to 2 minutes, checks a clear win condition |
| **5. Result** | Before/after comparison, "without this" note, takeaway, one recall question, stars | Takeaway max 20 words |

**Rules**

- There is no game over. A wrong choice shows its **consequence in Plank** and explains why, then the player tries again.
- Feedback says what happened and why. Never show only "Wrong".
- Struggle must not feel like a trick. Its closing line makes clear the difficulty was the point, for example: "That was the slow way. Here is the tool you were missing."
- After the first completion, a level can be replayed from Brief or straight from Fix.
- "See the code" is available in Concept, Fix and Result. It is closed by default and never needed to win.
- The recall question gives feedback but does not affect stars.

---

## 5. Scoring, hints and unlocking

**Stars**

| Stars | Default rule |
|---|---|
| 1 | Completed the Fix phase |
| 2 | Completed with at most 2 mistakes |
| 3 | Completed with 0 mistakes and no hint used |

- A mistake is a submitted wrong answer in Fix. Struggle never counts.
- The best star result is kept. Replaying cannot lower it.
- Levels 14 and 15 define their own star rules in section 8.

**Hints:** each level has 2 hints. Hint 1 nudges and hint 2 nearly gives the answer. Using any hint caps that attempt at 2 stars. Say this before the first hint is opened.

**Unlocking:** level N+1 unlocks when level N has at least 1 star. Settings has "Unlock all levels" for people who only want to explore. It does not award stars.

**Plank health panel:** three meters from 0 to 100: Consistency, Accessibility and Speed of change. They start at 20 and reach 100 when all 15 levels are complete. Section 8 gives each level's points. Show `20 + 80 × (points earned ÷ total points for that meter)`, rounded. Calculate the totals from the content files, not by hand. Label the panel "Simulated scores" with a short tooltip or note, because they are not real measurements.

**Time:** never use a countdown that causes failure. Level 2 shows elapsed time counting up, and it can be hidden in Settings.

---

## 6. Screens and navigation

| Route | Screen | Contents |
|---|---|---|
| `/` | Home | Title, one-sentence pitch, Start or Continue button, live Plank preview |
| `/levels` | Level map | 5 chapters, 15 levels with status (locked, open, done) and stars |
| `/level/:id` | Level player | Phase progress, scene, hint, code panel, exit |
| `/handbook` | Handbook | Searchable terms and guides (section 9) |
| `/finish` | Finish | Plank before/after, stars, topics to replay, links to real systems |
| `/settings` | Settings | Theme, reduced motion, hide timer, unlock all, export/import/reset progress |
| `*` | Not found | Link back to Home |

**Behaviour**

- Opening a locked level URL shows which level to finish first, with a link to it.
- Refreshing during a level resumes at the start of the current phase.
- Leaving mid-level does not need confirmation, because the phase is saved.
- Resetting progress asks for confirmation in a modal.
- Level player at 900px and wider: Plank scene on the left, instructions and controls on the right. Below 900px: instructions first, then the scene, then controls, with the main action reachable without hunting.
- Page titles change per route. Move focus to the main heading on route change and phase change.

**First visit:** no long tutorial. Level 1 teaches the interface through use.

---

## 7. Shared content: the fictional app

Plank is rendered with real HTML and CSS, not screenshots, so players can see it change.

**Plank screens:** Projects list, Project detail, Create project form, Settings, Checkout (upgrade plan).

**Sample data:** projects "Website refresh", "Mobile app", "Hiring plan", "Office move". People: Asha, Leo, Tomas, Yuki. Mark sample data as fictional in the README.

**Two separate style worlds. This is essential:**

| World | Purpose | Token prefix | Scope |
|---|---|---|---|
| **Game shell** | Buttons, panels and navigation of the game itself | `--ds-*` | `:root` |
| **Plank simulation** | The app being fixed, sometimes deliberately broken | `--plank-*` | `.plank` container only |

- Broken Plank styles must never leak into the shell. Shell controls always stay accessible, even when the scene shows an accessibility failure.
- Hardcoded values are allowed only in files named `*.messy.module.css`. The lint rule against hex colors is disabled for those files and for token files only.
- `PlankPreview` takes `completedLevels` and derives its look from it. Do not store the look separately.
- Deliberately inaccessible demos are contained, explained and never needed to operate the game. See section 11.

---

## 8. The 15 levels

Each level lists: goal, brief, struggle, concept, fix (with correct answers), result, hints, recall question and meter gains (Consistency / Accessibility / Speed). In recall questions the **bold** option is correct. Shuffle options on screen.

### Level 1: What is a design system?

- **Goal:** a design system = tokens + components + guidelines + the process to maintain them.
- **Brief (Mira):** "Users say Plank feels like three different apps. Look at our Save buttons. Can you make them match?"
- **Struggle:** three Save buttons on three screens differ in blue (`#2563eb`, `#1d4ed8`, `#0000ff`), padding, corner radius and label ("Save", "Submit", "OK"). The player adjusts each one with separate controls. After two are matched, a fourth mismatched button appears from a "new feature".
- **Concept:** "A design system is a shared set of decisions, reusable parts and rules. Decide once, and everyone reuses it."
- **Fix:** three steps. (1) Set the token: choose one primary blue. (2) Build the component: choose padding and radius once. (3) Write the rule: choose the best label guideline.
  - Correct guideline: "Label buttons with the specific action, like Save changes."
  - Wrong: "Every button should say OK." / "Each team picks its own label."
  - Any offered blue and any offered padding or radius is accepted. The point is deciding once. All four buttons update live.
- **Result, without this:** every developer re-decides the same button.
- **Takeaway:** Tokens are values, components are parts, guidelines are rules.
- **Hints:** (1) "Matching each button by hand will never end. What could they all share?" (2) "Pick the label rule that tells users exactly what will happen."
- **Recall:** A team has shared buttons but disagrees on when to use the red one. What is missing? **Guidelines** / Tokens / More components
- **Meters:** +8 / +2 / +6
- **Code:** a `--color-primary` token and a `Button` component using it.

### Level 2: Why do you need one?

- **Goal:** feel the cost of repeated work, and learn that a full system is not always worth it.
- **Brief (Mira):** "New brand color! Please update all 12 screens."
- **Struggle:** a grid of 12 mini screens. The player clicks each to recolor it. Elapsed time counts up. When they say they are finished, reveal that 2 places were missed (a hover state and an email template). A "Skip the rest" button appears after 5 screens.
- **Concept:** "When a value lives in one place, one change updates everything. That saves time, and nothing gets forgotten."
- **Fix, part A:** change one token and watch all 12 screens and both missed places update. Show "12 edits, 2 missed" against "1 edit, 0 missed" using the player's actual count.
- **Fix, part B:** match each team to the right amount of system.

  | Situation | Correct choice | Why |
  |---|---|---|
  | One-page event site, live for two weeks | An existing library, or simple styles | Upkeep would cost more than it saves |
  | One person building a six-screen first version | A few tokens + an existing library | Consistent, but quick to launch |
  | Four teams, three products, long-lived | A full design system | Reuse pays for the upkeep |

- **Result, without this:** small changes get slow, and some places are always missed.
- **Takeaway:** Build a system when reuse saves more than upkeep costs.
- **Hints:** (1) "What do all 12 screens have in common?" (2) "The more teams and years, the more a full system pays off."
- **Recall:** Why did the manual rebrand go wrong? **The same value was stored in many places** / The color was wrong / There were too few screens
- **Meters:** +6 / +0 / +12

### Level 3: Design system vs component library

- **Goal:** having parts is not the same as knowing when to use them.
- **Brief (Dev):** "I installed a component library. We have toasts, banners and modals now. So we're done, right?"
- **Struggle:** three messages must be shown, with no guidance. Any choice works technically, and the next panel shows the user's reaction, for example a modal for "Link copied": "Why do I have to close this every time?"
- **Concept:** "A component library answers *what can I use?* A design system also answers *what should I use, when and why?*" Show the rules: toast = brief confirmation, banner = stays visible, modal = must decide first.
- **Fix:** choose for six situations.

  | Situation | Correct |
  |---|---|
  | "Link copied" | Toast |
  | "Your trial ends in 3 days" | Banner |
  | "Delete this project? This can't be undone." | Modal |
  | "Profile saved" | Toast |
  | "Payments are down. We're working on it." | Banner |
  | "Leave this page? Your unsaved changes will be lost." | Modal |

- **Wrong-choice consequences:** modal for a confirmation: interrupts the user. Toast for a warning that matters: disappears before it is read. Banner for a decision: the user can ignore it and continue.
- **Result, without this:** right parts, wrong use.
- **Takeaway:** You can install a library. You have to adopt a system.
- **Hints:** (1) "Does the user need to decide something?" (2) "Decide now: modal. Keep visible: banner. Just confirming: toast."
- **Recall:** What does a design system add to a component library? **Rules for what to use, when and why** / More colors / Faster code
- **Meters:** +6 / +4 / +4

### Level 4: Atomic Design

- **Goal:** build big UI from small parts, so one change travels upward.
- **Brief (Isha):** "We rebuilt the search box on five pages, and each one is different."
- **Struggle:** fix the same search button on five pages, one at a time. A "Skip the rest" button appears after 2.
- **Concept:** "Small parts build bigger parts: atoms, molecules, organisms, templates, pages." Show one example per level.
- **Fix, part A:** assemble by selecting pieces and placing them in slots.
  1. Label + Input + Button → **Molecule:** Search field
  2. Logo + Search field + User menu → **Organism:** Header
  3. Header + empty content area → **Template:** List layout
  4. List layout + real projects → **Page:** Projects
- **Fix, part B:** edit the Button atom once and see all five pages update.
- **Fix, part C:** sort four items: Avatar = Atom. Comment box (avatar, textarea, button) = Molecule. Comments section (comment box, list, sorting) = Organism. Login layout with placeholder text = Template.
  - If the player places Comment box under Organism, accept it with the note: "Fair choice. Teams disagree here. We call it a molecule because it does one job."
- **Result, without this:** the same fix repeated on every page.
- **Takeaway:** Compose big things from small ones. Don't argue about the names.
- **Hints:** (1) "Start with pieces that can't be split usefully." (2) "One job: molecule. A whole section: organism."
- **Recall:** You change the Button atom. What happens? **Everything built with it updates** / Only one page updates / Nothing changes
- **Meters:** +8 / +0 / +8
- **Credit:** the Handbook credits Atomic Design to Brad Frost.

### Level 5: Stakeholders

- **Goal:** each role catches problems that others miss.
- **Brief (Mira):** "We need a delete confirmation. Who should be involved?"
- **Struggle:** the player picks only 2 of 7 roles. The resulting modal shows the defects of every missing role.

  | Missing role | Visible defect |
  |---|---|
  | Designer | Uneven spacing, unclear button order |
  | Frontend developer | A picture of a modal that doesn't work |
  | Accessibility specialist | Keyboard focus stays behind the modal |
  | Content writer | "Are you sure?" with a vague "OK" |
  | Product manager | Nobody asked for it, and an urgent need is missed |
  | Brand | Off-brand color |
  | Leadership | No time set aside, so it is never finished |

- **Concept:** "You don't need seven people. You need every role's question answered."
- **Fix:** three people are available. Assign all seven roles to them, at most 3 roles per person. Any assignment that covers all seven wins. Then match four questions to roles:
  - "Can I use this with only a keyboard?" → Accessibility specialist
  - "Will people understand this text?" → Content writer
  - "Do teams need this now?" → Product manager
  - "Is there time and budget to maintain it?" → Leadership
- **Result, without this:** it works in the demo and fails for real people.
- **Takeaway:** One person can cover several roles, but no role can be skipped.
- **Hints:** (1) "People can cover more than one role." (2) "Look at each defect. Whose question would have caught it?"
- **Recall:** A developer team built 40 components alone and nobody uses them. What was the likely mistake? **They didn't involve the people who would use them** / They built too few / They used the wrong framework
- **Meters:** +4 / +8 / +2

### Level 6: Terminology

- **Goal:** learn the shared vocabulary and separate the confusing pairs.
- **Brief (Dev):** "Isha asked for a pattern, I built a component, and Mira expected a guideline. We all used different words."
- **Struggle:** a chat between Dev and Isha goes wrong because they use the same word differently. The player picks which word caused it. No scoring.
- **Concept:** short cards for ten terms: component, component library, design language, governance, guidelines, pattern, pilot, token, UI kit, and design system.
- **Fix, part A:** tag things in Plank:

  | Example | Correct term |
  |---|---|
  | `--space-4: 16px` | Token |
  | One reusable Button | Component |
  | Delete button → confirm modal → toast, used in every feature | Pattern |
  | "Use one primary button per section" | Guideline |
  | "New variants need approval from two maintainers" | Governance |
  | A design file with ready-made buttons for designers | UI kit |
  | Trying the system on only the settings page first | Pilot |
  | "Calm, minimal, friendly" | Design language |

- **Fix, part B:** three tricky pairs: component or pattern, guideline or governance, UI kit or component library. One question each, using **new** examples:
  - Empty list icon + message + "Create your first project", used on every list → Pattern
  - "The core team reviews change requests every Friday" → Governance
  - A coded package that developers install → Component library
- **Result, without this:** people agree in the meeting and build different things.
- **Takeaway:** Guidelines say how to use the system. Governance says how to change it.
- **Hints:** (1) "Is it a value, a part, a combination or a rule?" (2) "A rule about using: guideline. A rule about changing: governance."
- **Recall:** "Two maintainers approve each new component." This is: **Governance** / A guideline / A pattern
- **Meters:** +5 / +0 / +5

### Level 7: Making a design system

- **Goal:** choose a starting point and roll out safely.
- **Brief (Mira):** "Let's rebuild everything at once this weekend!"
- **Struggle:** the player presses "Rebuild everything". A simulated timeline shows features paused, three screens broken and users complaining. Explain that this is one possible outcome, not a certainty.
- **Concept:** "New product: decide the standards first. Existing product: discover what's there, then improve it gradually, starting with a small pilot."
- **Fix, part A:** order the steps for an **existing** product: Audit → Group duplicates → Choose a standard → Build tokens and components → Pilot on one screen → Migrate gradually.
- **Fix, part B:** pick the pilot. Correct: **Settings page** (real, but low risk). Wrong: Checkout (too risky), an unused old page (teaches nothing).
- **Fix, part C:** choose the rollout rule. Correct: "New screens use the system. Old screens move when we edit them." Wrong: "Everyone stops until all screens are migrated." / "Use it whenever you like."
- **Result, without this:** a big rewrite blocks work and breaks live screens.
- **Takeaway:** From scratch, decide. From existing, discover first.
- **Hints:** (1) "Learn what you have before building." (2) "A good pilot is real but not critical."
- **Recall:** The first step for an existing product is: **An audit** / A new Button / A rewrite
- **Meters:** +5 / +0 / +8

### Level 8: Visual audit

- **Goal:** find out whether each difference is deliberate or accidental.
- **Brief (Isha):** "I found 11 button styles in Plank. Can we just delete ten?"
- **Struggle:** the player taps "Merge all". The table button becomes too big, delete no longer looks dangerous, and a running experiment is ruined.
- **Concept:** "An audit lists what exists. For each difference ask: deliberate or accidental? Keep the deliberate ones, merge the accidental ones, and ask when you don't know."
- **Fix, part A:** sort 11 buttons. Each has an "Inspect" note showing where it is used.

  | Buttons | Correct action |
  |---|---|
  | 5 slightly different blue buttons | Merge into primary |
  | 3 grey or outlined buttons | Merge into secondary |
  | 1 red Delete button | Keep as danger |
  | 1 small button in table rows | Keep as a small size |
  | 1 green Checkout button | Ask first: it may be an experiment |

  Finish by showing the outcome: 3 variants and 1 extra size.
- **Fix, part B:** dates appear as `28/12/2026` and `12/28/2026`. Correct: "Check whether users are in different regions." Then show the solution: one shared date function that formats by region.
- **Fix, part C:** a German label is too long for a fixed-width button. Correct: let the button grow with its text.
- **Audit checklist shown at the end:** design process, colors, type, spacing, sizing, icons, components, experiments, regional needs, documentation.
- **Result, without this:** you delete something that was there for a reason.
- **Takeaway:** Ask why it's different before making it the same.
- **Hints:** (1) "Open Inspect to see where a button is used." (2) "Red and small have a reason. Green is unknown."
- **Recall:** You find two badge shapes. What first? **Find out if the difference has a meaning** / Keep the most common / Redesign both
- **Meters:** +10 / +2 / +6

### Level 9: Design language

- **Goal:** principles, brand and words give the product one personality.
- **Brief (Sam):** "It said *Error 5021*. Did I pay or not?"
- **Struggle:** the player reads three bad messages as Sam and picks what they mean. All options look plausible, because the messages are unclear.
- **Concept:** "A design language is how a product looks, sounds and behaves. A good error says what happened, what it means for me, and what to do next."
- **Fix, part A:** choose the best rewrite. Sam's mood changes with the choice.

  | Bad | Best |
  |---|---|
  | "Transaction failed. Error code 5021." (the system confirms no charge) | "Payment failed. You haven't been charged. Try again or use another card." |
  | "Invalid input" | "Enter a valid email, like name@example.com" |
  | "No data" | "No projects yet. Create your first one." |

  Follow-up: the system **cannot** confirm whether Sam was charged. Correct: "We couldn't confirm your payment. Check your bank before trying again." Never promise something the system doesn't know.
- **Fix, part B:** Remove, Delete and Trash all do the same thing. Pick one word and use it everywhere. Any one is accepted if used consistently.
- **Fix, part C:** which principle can settle an argument? Correct: "Clarity over decoration." Wrong: "Make it beautiful." / "Be the best."
- **Fix, part D:** pick the logo version. Tiny browser tab → simplified small version. One-color print → monochrome version. Website header → SVG full logo with clear space. Use an invented Plank logo.
- **Result, without this:** users don't know what happened or whom to trust.
- **Takeaway:** Say what happened, what it means, and what to do next.
- **Hints:** (1) "What is Sam most worried about?" (2) "Look for the option with a clear next step."
- **Recall:** Which principle helps a team decide? **Clarity over decoration** / Make it nice / Be modern
- **Meters:** +5 / +6 / +2

### Level 10: Color tokens and dark mode

- **Goal:** name colors by purpose, so themes work.
- **Brief (Sam):** "I turned on dark mode and the titles disappeared!"
- **Struggle:** the player fixes elements one by one with raw colors in dark mode. Switching back to light mode shows the new colors are now unreadable there.
- **Concept:** "Primitive tokens hold raw values, like `gray-900`. Semantic tokens describe a job, like `color-text`. Components use the job, and the theme changes the value."
- **Fix, part A:** reconnect five elements:

  | Element | Broken value | Correct token |
  |---|---|---|
  | Card title | `gray-900` | `color-text` |
  | Helper text | `gray-600` | `color-text-muted` |
  | Error message | `red-700` | `color-danger` |
  | Input border | `gray-700` | `color-border` |
  | Primary button | `blue-600` with white text | `color-primary` with `color-on-primary` |

  A light/dark switch stays available. Both modes must pass.
- **Fix, part B:** a red dot is the only sign of a failed task. Correct: add an icon and text. Explain that some people can't tell red from green.
- **Fix, part C:** choose the better name: `color-danger` over `color-red`.
- **Palette** (contrast ratios already calculated, rounded down where needed; re-check them in a unit test):

  | Semantic token | Light | Dark |
  |---|---|---|
  | `color-bg` | `#ffffff` | `#111827` |
  | `color-surface` | `#f3f4f6` | `#1f2937` |
  | `color-text` | `#111827` | `#f3f4f6` |
  | `color-text-muted` | `#4b5563` | `#9ca3af` |
  | `color-primary` | `#2563eb` | `#93c5fd` |
  | `color-on-primary` | `#ffffff` | `#111827` |
  | `color-danger` | `#b91c1c` | `#fca5a5` |
  | `color-border` (inputs) | `#6b7280` | `#9ca3af` |

  | Pair | Light | Dark |
  |---|---|---|
  | text on bg | 17.7:1 | 16.1:1 |
  | muted on surface | 6.8:1 | 5.7:1 |
  | on-primary on primary | 5.1:1 | 9.8:1 |
  | danger on surface | 5.8:1 | 7.7:1 |

  Primitives for the broken state: `gray-900 #111827`, `gray-700 #374151`, `gray-600 #4b5563`, `red-700 #b91c1c`, `blue-600 #2563eb`. On the dark surface `#1f2937`, the `gray-900` title is only 1.2:1, so it nearly disappears.
- **Contrast rule to teach (WCAG AA):** normal text 4.5:1, large text and important UI parts such as input borders 3:1.
- **Result, without this:** every theme needs every component fixed again.
- **Takeaway:** Name tokens by purpose, not appearance.
- **Hints:** (1) "Ask what the color is for, not what it looks like." (2) "Titles are text. Which token says text?"
- **Recall:** Best token for error text? **color-danger** / red-600 / color-red
- **Meters:** +7 / +14 / +8

### Level 11: Layout tokens

- **Goal:** a fixed spacing scale, a grid and breakpoints keep pages aligned.
- **Brief (Isha):** "Something looks off on this page, but nobody can say what."
- **Struggle:** align a form with free sliders that allow any pixel value. An overlay then shows seven different gaps.
- **Concept:** "Choose from a short scale: 4, 8, 16, 24, 32. Small gaps join things, large gaps separate them."
- **Fix, part A:** set four gaps using only the scale:

  | Gap | Correct |
  |---|---|
  | Label to its input | 4 or 8 |
  | Field to field | 16 or 24 |
  | Form section to section | 32 |
  | Card padding | 16 or 24 |

  Extra rule: label-to-input must be smaller than field-to-field, which must be smaller than section-to-section.
- **Fix, part B:** a design shows 15px. Correct: "Use 16 and tell the designer." Wrong: "Hardcode 15px." / "Add a 15px token."
- **Fix, part C:** resize Plank with a width slider. Choose the column count that works: phone 1, tablet 2, desktop 3. Show a real CSS grid reflowing.
- **Fix, part D:** a user increases their browser's default font size. Compare text set in `px` with text set in `rem`. Correct choice for type and spacing: `rem`.
- **Result, without this:** pages look "off" and every gap becomes a debate.
- **Takeaway:** Spacing sets rhythm, the grid aligns, breakpoints change the layout.
- **Hints:** (1) "Things that belong together sit closer together." (2) "Smallest gap for the label, biggest for the sections."
- **Recall:** The design says 22px and the scale has 16, 24 and 32. You: **Use 24 and tell the designer** / Hardcode 22 / Add 22 to the scale
- **Meters:** +10 / +3 / +5

### Level 12: Typography and iconography

- **Goal:** few text sizes, readable lines and icons with one clear meaning.
- **Brief (Sam):** "I can't read this page, and I clicked the star thinking it would save my work."
- **Struggle:** read a paragraph with very long lines and tight line height, then answer a question about it. Show the same text again with good settings.
- **Concept:** "Use a small set of text styles named by role. Give each icon one meaning, and a name for people who can't see it."
- **Fix, part A:** choose settings for body text. Correct: 16px or larger, line height about 1.5, line length about 45 to 75 characters. Headings use tighter line height, about 1.2.
- **Fix, part B:** nine text sizes appear in Plank. Map them to four roles: page title 30, card title 20, body 16, caption 14.

  | Found | Role |
  |---|---|
  | 31, 30, 28 | Page title |
  | 21, 20 | Card title |
  | 17, 16 | Body |
  | 14, 13 | Caption |

- **Fix, part C:** icons.
  - A star is used for "save" and "favorite". Correct: keep the star for favorite and use a labelled Save button.
  - A trash icon is used for "clear filter". Correct: trash is reserved for delete, so use a close icon or the text "Clear filter".
  - Three icon styles are mixed. Correct: choose one style and one set of sizes (16, 20, 24).
- **Fix, part D:** a simulated screen reader reads a row of icon buttons as "button, button, button". Give each a name: "Edit project", "Delete project", "Add to favorites". Then it reads the names.
- **Result, without this:** people guess, and some can't use it at all.
- **Takeaway:** Few sizes, one icon style, one meaning per icon.
- **Hints:** (1) "What would someone hear if they couldn't see the icon?" (2) "Name the action, not the picture: Delete project, not Trash."
- **Recall:** What does an icon-only button always need? **An accessible name** / A bigger icon / A red color
- **Meters:** +6 / +14 / +2

### Level 13: Core components

- **Goal:** a component is finished when its variants, states, accessibility and rules are done.
- **Brief (Sam):** "My mouse broke and I couldn't pay. Then I tried again and paid twice!"
- **Struggle:** try to complete Plank's checkout with keyboard or touch. The focus outline is missing and the simulated focus gets lost. Provide a visible "Give up" button that is always accessible and outside the simulation.
- **Concept:** "Looking right isn't finished. A component also needs states: hover, focus, active, disabled, loading and error."
- **Fix, part A:** switch on what the checkout button needs: **focus outline**, **loading state** and **disabled while loading**. Distractors: bouncing animation, gradient background. Then press Pay twice quickly: only one payment is made. Add the note: "The server must also block duplicates."
- **Fix, part B:** choose the right control:

  | Need | Correct |
  |---|---|
  | Pick one of 3 plans | Radio |
  | Pick a country from about 200 | Searchable select |
  | Pick any number of email topics, then Save | Checkbox |
  | Turn dark mode on instantly | Switch |
  | Write a long comment | Textarea |
  | Switch between Overview, Tasks and Files | Tabs |

- **Fix, part C:** order the modal's behaviour: focus moves in → focus stays inside → Esc closes it → focus returns to the button that opened it.
- **Fix, part D:** pick the better API: `variant="danger"` over `isPrimary isDanger`. Phrase it for non-coders: "one choice, or two switches that can conflict".
- **Result, without this:** it looks finished but blocks real users.
- **Takeaway:** A component is done when its states and rules are done.
- **Hints:** (1) "How can you tell where you are without a mouse?" (2) "What stops a second click while the first is working?"
- **Recall:** Users choose any number of topics, then press Save. Use: **Checkboxes** / Radio buttons / Switches
- **Meters:** +6 / +14 / +4

### Level 14: Tooling and releases

- **Goal:** catalog, tests and versioning let a team change things safely.
- **Brief (Dev):** "I changed one default in Button, and two other teams' screens broke."
- **Struggle:** the player publishes a change with no version information. Two fictional teams, Billing and Mobile, report surprises.
- **Concept:** "Version numbers are a promise. **Patch:** a fix. **Minor:** something new, nothing breaks. **Major:** something existing changes and may break." Briefly show catalog, tests and versioning as "see it, protect it, change it safely".
- **Fix, part A:** choose the release type:

  | Change | Correct |
  |---|---|
  | Fix a missing focus outline | Patch |
  | Add an optional `icon` prop | Minor |
  | Rename `variant` to `kind` | Major |
  | Change the default from primary to secondary | Major |
  | Add a new Tooltip component | Minor |
  | Remove the old Banner | Major |

  Wrong choice: show what happens to Billing and Mobile. For the changed default, explain that no error appears, but every button without a variant looks different.
- **Fix, part B:** match tool to job. Component catalog → browse every state. Unit test → check behaviour. Accessibility test → catch common access problems. Linter → stop hardcoded colors. Design file version history → see who changed a design.
- **Fix, part C:** build a pull request checklist from six options. Correct four: story added, tests added, keyboard checked, dark mode checked. Wrong: "Looks fine on my screen", "Skip review if it's small".
- **Fix, part D:** a breaking change is needed. Correct order: announce → support old and new together with a warning → publish a migration guide → remove the old one in a major release.
- **Stars:** 1 for completing. 2 for at least 5 of 6 correct on the first try in part A. 3 for 6 of 6 with no hint.
- **Result, without this:** updates scare people, so they stop updating.
- **Takeaway:** Breaking means changed behaviour or appearance, not only errors.
- **Hints:** (1) "Will someone's screen change even if they do nothing?" (2) "Fix: patch. Add: minor. Change or remove: major."
- **Recall:** You add an optional prop and nothing else changes. Release: **Minor** / Patch / Major
- **Meters:** +4 / +4 / +12

### Level 15: Running the system

- **Goal:** a design system is a product. Adoption depends on trust, support and listening.
- **Brief (Mira):** "The system is ready. Now get people to use it. You have six months."
- **Struggle:** a very short scene. The player presses "Announce it". One month later, adoption is 12%. Dev: "Nice, but it doesn't have what I need."
- **Concept:** "Measure what's used, ask why, and make it easy to get help. Plan openly, answer quickly and fix what blocks people."
- **Fix:** six monthly decisions. Start at **Adoption 10, Trust 40**. Apply effects in order and clamp each to 0 to 100 after every month. Show both meters and the reason after each choice. Shuffle the options.

  | Month | Situation | Option | Adoption | Trust |
  |---|---|---|---|---|
  | 1 | How do you launch? | Send one announcement email | +5 | 0 |
  | | | **Pilot with one real team first** | +10 | +10 |
  | | | Force every team to switch now | +5 | -20 |
  | 2 | A team needs a small button | Refuse, it isn't in the plan | 0 | -10 |
  | | | **Review the need and add a small size** | +10 | +10 |
  | | | Tell them to build their own | -5 | -5 |
  | 3 | The same question arrives five times | Answer each person privately | 0 | 0 |
  | | | **Add it to the docs and hold open hours** | +10 | +10 |
  | | | Ignore it | -5 | -15 |
  | 4 | The modal has a focus bug | Fix it in the next quarterly release | 0 | -10 |
  | | | **Release a patch now and tell people** | +5 | +15 |
  | | | Ask teams to work around it | -5 | -10 |
  | 5 | A default needs to change | Ship it quietly as a minor release | -10 | -20 |
  | | | **Major release with a migration guide** | +10 | +10 |
  | | | Never change it | 0 | -5 |
  | 6 | Only one team uses the date picker | Delete it | -5 | -10 |
  | | | **Ask why before deciding** | +5 | +5 |
  | | | Ignore it and build ten more components | 0 | -5 |

- **Win and stars** (these replace the default rules): 1 star: finish all six months. 2 stars: Adoption ≥ 45 and Trust ≥ 60. 3 stars: Adoption ≥ 55, Trust ≥ 80 and no hint used. The best path ends at Adoption 60, Trust 100.
- **After month 6:** show a simple chart of both values by month, plus a review of each decision. If the result is below 2 stars, suggest the most harmful decision to change. Label the numbers as simulated.
- **Also teach, as short cards:**
  - Roadmap, milestones and ticketing. A good request describes the problem, not just the solution.
  - Component analytics, tooling analytics, and service and health metrics.
  - Community meetings, a communication channel, open hours and FAQs.
- **Result, without this:** a good system that nobody uses.
- **Takeaway:** Success is adoption, not the number of components.
- **Hints:** (1) "Trust grows when you listen and respond quickly." (2) "Look for options that help teams instead of forcing them."
- **Recall:** Teams still build their own buttons. What first? **Ask them why** / Force them to switch / Build more components
- **Meters:** +10 / +4 / +10

---

## 9. Handbook

A reference that covers **every** topic, including those not played directly.

- Available from the start. Entries tied to a completed level are marked "Played".
- Each entry: plain definition (max 30 words), why it matters, one example, and a link to its level if there is one.
- Search by name and keyword, for example "delete" finds the trash icon entry. Show a useful empty result.
- Written in original words. Do not copy text from other sites.
- **Component guide:** one short entry with a live example, "use when" and "avoid when" for each: avatar, input text, banner, badge, button, card, carousel, dropdown, icon, checkbox, radio, switch, select, textarea, list, loading indicator, modal, tabs, toast, tooltip.
- **Real design systems to explore:** Material Design, Carbon, Polaris, Atlassian Design System. Check that every external link works before release.
- Appendix A lists every required entry.

---

## 10. Visual design

**Feeling:** a well-made puzzle game. Clear, warm and a bit playful, not childish and not a dashboard.

**Shell colors**

| Token | Light | Dark |
|---|---|---|
| `--ds-color-bg` | `#dff1f7` | `#06222e` |
| `--ds-color-text` | `#06222e` | `#dff1f7` |
| `--ds-color-accent` | `#ff2e7e` | `#ff2e7e` |
| `--ds-color-on-accent` | `#06222e` | `#06222e` |

- Text on accent must be `#06222e` (4.6:1). Do not put white text on the accent.
- Accent on the light background is about 3.0:1, so never use it there for normal text or as the only sign of state.
- Define further shell tokens (surface, border, success, warning) and test their contrast.

**Type:** Space Grotesk for headings and Inter for body, self-hosted as WOFF2, only the weights used, `font-display: swap`, system fallbacks. Check and include their licences.

**Layout:** 4px-based spacing scale, content max width 1200px, side gutter at least 16px, no sideways page scroll at 360px.

**Motion:** 150 to 300ms, only to explain change, for example a token spreading to screens. With reduced motion, show the end state directly.

**Icons:** one consistent open source set at 16, 20 and 24px. No emoji as icons.

**Sound:** none in v1.

**Avoid:** purple gradients, glass effects, confetti on every click, walls of text, copied logos or characters.

---

## 11. Accessibility

Target **WCAG 2.2 AA** for the shell and every solvable interaction.

- All actions work with keyboard, touch and mouse.
- **No drag-only interactions.** The standard is select, then place. Ordering uses "Move up" and "Move down" buttons. Drag can be added only as an extra.
- Visible focus on every control. Logical focus order. Focus moves to the new heading when a phase changes.
- Touch targets at least 44 by 44px in the shell.
- Announce feedback, meter changes and star results through a polite live region. Do not announce every timer tick.
- Correct and incorrect are shown with text and an icon, not color alone.
- Forms have visible labels. Icon-only buttons have accessible names.
- Support 200% zoom, 360px width, light and dark theme, and `prefers-reduced-motion`.
- No flashing content.
- **Demos of bad accessibility:** wrap them in a labelled region such as "Simulation: broken checkout". Simulate the fault visually or with a script. Never trap real focus, remove focus from shell controls or rely on the player having a particular disability. Provide a text description and a skip button.
- The simulated screen reader in level 12 is visible text. It must not use real speech or interfere with the player's own screen reader.

---

## 12. Tech stack

| Need | Choice |
|---|---|
| App | React + Vite + TypeScript (strict) |
| Routing | React Router |
| Styling | CSS Modules + CSS custom properties. No CSS framework, because the tokens are the lesson |
| Accessible primitives | Radix UI, for modal, tabs, tooltip, select, radio, switch and similar |
| State | React Context + `useReducer`. No state library unless a real need appears |
| Save validation | Zod |
| Icons | Lucide |
| Unit tests | Vitest + Testing Library |
| Accessibility tests | axe, in component and end-to-end tests |
| End-to-end tests | Playwright |
| Component catalog | Storybook |
| Code quality | ESLint, Prettier, Stylelint |
| Package manager | pnpm |

- Use current stable versions and commit the lockfile. Check the official docs for setup, because APIs change.
- Pin the Node version in `package.json` and `.nvmrc`, using an active LTS release.
- No backend, login, database or environment secrets.

---

## 13. Architecture

```
src/
  app/              routes, providers, error boundary
  design-system/    the game's own system
    tokens/         tokens.css, themes.css
    components/     Button, Modal, Toast... each with story + test
  game/
    engine/         phase reducer, scoring, unlocking (pure functions)
    storage/        load, save, migrate, export, import
    components/     LevelShell, PhaseProgress, HintPanel, CodePanel,
                    BeforeAfter, RecallQuestion, HealthPanel, StarResult
    interactions/   reusable: MatchPairs, SortIntoGroups, OrderSteps,
                    ChooseOne, PickMany, ScaleSlider
  levels/
    registry.ts     ordered list, lazy-loaded
    01-what-is-a-design-system/
      content.ts    all text and answers
      Struggle.tsx
      Fix.tsx
      logic.ts      pure win and check functions
      logic.test.ts
    02-...
  plank/            the simulated app: screens, *.messy.module.css
  handbook/         entries.ts, search
  pages/            Home, LevelMap, LevelPlayer, Handbook, Finish, Settings
docs/
  decisions.md
  playtest.md
e2e/
```

**Principles**

- **Content is data.** All player-facing text and answers live in `content.ts`, not in JSX. This makes review and later translation easy.
- **Logic is pure.** Checking answers, scoring, unlocking and level 15's simulation are plain functions with tests, separate from React.
- **Reuse interactions.** Most Fix scenes are match, sort, order or choose. Build the shared interaction once, accessible, then reuse it.
- **Levels are independent.** A level never imports from another level.
- **The game follows its own lessons.** The shell uses semantic tokens and shared components, with no hardcoded colors.
- Each level is wrapped in an error boundary, with options to restart the level or return to the map.

---

## 14. Data types and save format

```ts
type Phase = "brief" | "struggle" | "concept" | "fix" | "result";
type Stars = 0 | 1 | 2 | 3;

interface LevelContent {
  id: number;                 // 1 to 15
  slug: string;
  chapter: 1 | 2 | 3 | 4 | 5;
  title: string;
  minutes: number;
  brief: { from: "mira" | "dev" | "isha" | "sam"; text: string };
  struggleOutro: string;
  concept: { name: string; text: string };
  withoutThis: string;
  takeaway: string;
  hints: [string, string];
  recall: { question: string; correct: string; wrong: string[]; why: string };
  code: { label: string; language: "css" | "tsx"; source: string }[];
  meters: { consistency: number; accessibility: number; speed: number };
  handbook: string[];         // entry ids
}

interface SceneProps {
  onMistake: () => void;
  onComplete: (result?: { stars?: Stars }) => void;  // stars only for levels 14 and 15
}

interface SaveData {
  version: 1;
  levels: Record<number, { stars: Stars; completedAt: string }>;
  current: { levelId: number; phase: Phase; mistakes: number; hintUsed: boolean } | null;
  settings: {
    theme: "system" | "light" | "dark";
    reducedMotion: "system" | "on";
    hideTimer: boolean;
    unlockAll: boolean;
  };
}
```

**Save rules**

- Store in `localStorage` under one key, such as `design-system-game`.
- Wrap every read and write in try/catch. If storage is unavailable, the game still works and shows one small notice that progress won't be kept.
- Validate loaded data with Zod. If it is invalid, keep a backup copy under another key, start fresh and tell the player.
- Include a `migrate` function from the first version, with a test.
- Export downloads a JSON file. Import validates it and asks before replacing progress.
- Health meters and the Plank look are **derived** from completed levels, never stored.
- Refreshing in Fix restarts that phase but keeps the mistake count and hint flag, so refreshing can't be used to earn 3 stars. A deliberate replay resets both.

---

## 15. Shared components

Build these in the design system, each with a story, a test, and its variants and states:

- **Actions:** Button (primary, secondary, danger, ghost; sm, md; loading, disabled), IconButton (name required by type), Link
- **Inputs:** TextField, Textarea, Select, Checkbox, RadioGroup, Switch, Slider
- **Display:** Card, Badge, Avatar, Icon, Meter, Stars, Skeleton
- **Feedback:** Toast, Banner, Spinner, Tooltip
- **Overlay and navigation:** Modal, Tabs, Progress

Build a component when a milestone first needs it, not all in advance. Handbook examples for components the shell doesn't need, such as carousel, live in `handbook/`.

A component is done when it has: defined variants and states, keyboard support, light and dark themes, a story, a test and a short "when to use" note.

---

## 16. Testing

**Unit tests**

- Every level's `logic.ts`: each correct answer passes and at least one wrong answer fails.
- Scoring, unlocking, hint cap and best-star rules.
- Save, load, corrupt data, storage unavailable, migration, export and import.
- Level 15: the best path gives Adoption 60 and Trust 100. Also test clamping and each star threshold.
- Contrast: a test calculates every required text and UI pair, for the shell and for fixed Plank, in both themes.
- Content: exactly 15 levels, unique ids and slugs, text limits respected, every handbook id exists.

**Component tests:** behaviour, keyboard use and axe for shared components and interactions.

**End-to-end tests (Playwright)**

- Complete levels 1 to 3 from a fresh start. Later, complete all 15.
- Complete level 1 with keyboard only.
- Refresh mid-level and resume.
- Open a locked level by URL.
- Run key flows at 360px and 1280px, in light and dark themes.
- axe check on every route and every phase of every level. Exclude only the labelled broken simulations, with a comment explaining why.

**Manual checks:** one screen reader, 200% zoom, a real phone, and reduced motion.

**Playtest with a beginner** (`docs/playtest.md`): ask one person with no design system knowledge to play levels 1 to 3 while you stay silent. Note where they stop, what they misread, and whether they can explain tokens, components and guidelines afterwards. Fix the main problems before building level 4.

---

## 17. Performance, SEO, privacy, security

**Performance targets**

- Initial JavaScript under 200 KB gzipped. Levels are lazy-loaded.
- Lighthouse mobile on Home: Performance 90+, Accessibility 100, Best Practices 95+, SEO 95+.
- No layout shift when fonts or levels load. Preload the next level after a win.

**SEO and sharing:** title and description per route, Open Graph image made for this project, favicon, `robots.txt`, `sitemap.xml`. Because this is a client-rendered app, make sure `index.html` itself holds good default metadata.

**Privacy:** no cookies, analytics, trackers or third-party requests in v1. State this in the README.

**Security:** no `dangerouslySetInnerHTML`. Treat imported save files as untrusted. Set a Content Security Policy at the host. External links use `rel="noreferrer"`.

**Browsers:** the latest two versions of Chrome, Edge, Firefox and Safari, including mobile Safari and Chrome.

---

## 18. Repo, CI and deployment

**Repo files:** `README.md` (what it is, screenshot, how to run, structure, credits), `SPEC.md`, `CLAUDE.md` (commands, conventions, link to this spec), `CONTRIBUTING.md`, `LICENSE`, pull request template, `docs/decisions.md`, `docs/playtest.md`.

**Scripts:** `dev`, `build`, `preview`, `lint`, `typecheck`, `test`, `test:e2e`, `storybook`, `build-storybook`, and `check` (lint, typecheck, test and build).

**CI on every pull request (GitHub Actions):** install with the frozen lockfile, lint, type check, unit tests, build, end-to-end tests.

**Deployment:** a static site on Cloudflare. Client-side routes must fall back to `index.html`. The repo owner connects the account and domain. The agent prepares the configuration and instructions, and must not deploy or change account settings without approval.

**Credits:** the topic list follows the public Design System roadmap at roadmap.sh, and Atomic Design is by Brad Frost. Credit both in the README. Do not copy roadmap.sh text, layout or branding, and do not imply they endorse the game.

---

## 19. Milestones and acceptance criteria

| # | Build | Accept when |
|---|---|---|
| **M0** | Project setup, tooling, CI, tokens, themes, `CLAUDE.md` | `pnpm check` passes locally and in CI. Light and dark work |
| **M1** | Shell: routes, level engine, save system, first shared components, Plank base | A test level runs through all 5 phases, saves and resumes. Remove the test level afterwards |
| **M2** | **Levels 1 to 3**, level map, home | A beginner can finish all three. End-to-end, keyboard and axe tests pass |
| **Review** | Owner plays and runs the beginner playtest | Owner approves the format. Update this spec with what was learned |
| **M3** | Levels 4 to 6, Handbook with search | Levels meet section 8, and their terms are in the Handbook |
| **M4** | Levels 7 to 9 | As above |
| **M5** | Levels 10 to 12 | As above, and all contrast tests pass |
| **M6** | Levels 13 to 15, finish screen | The full game can be completed from start to finish |
| **M7** | Full Handbook, settings, export and import, performance, SEO, README, deployment setup | Every item in section 20 is true |

Levels 4 to 15 show as locked on the map until their milestone is built. In a public release before M6, show only the chapters that are finished.

---

## 20. Definition of done

- [ ] All 15 levels are playable start to finish, with all 5 phases
- [ ] Every item in Appendix A is covered by a level or a Handbook entry
- [ ] Every wrong answer shows a consequence and a reason
- [ ] Complete playthrough works by keyboard only and at 360px
- [ ] Light, dark and reduced motion all work
- [ ] No axe violations outside labelled simulations
- [ ] Progress survives refresh, and corrupt or blocked storage doesn't break the game
- [ ] Lint, type check, unit, end-to-end tests and build pass in CI
- [ ] Performance targets are met, or the gap is explained in `docs/decisions.md`
- [ ] No real company names, private data or copied content
- [ ] README lets a new developer run the project in under 5 minutes
- [ ] No TODOs, console errors or dead links

---

## 21. Out of scope for v1

Accounts, backend, leaderboards, multiplayer, certificates, payments, analytics, sound, translations, a level editor and AI features. Keep text in content files so translation can be added later.

---

## 22. Decisions already made, and open questions

**Made (change only with the owner's approval):** 15 levels in order, no game over, beginner-first, no coding needed to win, React + Vite, no backend, levels 1 to 3 reviewed before the rest.

**Defaults chosen in this spec that the owner may change:** TypeScript, CSS Modules, pnpm, the name Plank, the character names, and the shell colors and fonts.

**Open questions for the owner. Don't block on these:**

1. Final game name. Until decided, use "Design System Game".
2. Public or private repo. Until decided, keep it private.
3. Licence. Suggest MIT for code. Confirm before making the repo public.
4. Domain name. Until decided, use the host's default URL.

---

## Appendix A: topic coverage checklist

Every item must be covered. "HB" means a Handbook entry. All level topics also get a Handbook entry.

| Topic | Where |
|---|---|
| What is a design system | L1 |
| Need for a design system | L2 |
| Design system vs component library | L3 |
| Atomic Design | L4 |
| Stakeholders | L5 |
| Terms: component, component library, design language, governance, guidelines, pattern, pilot, token, UI kit | L6 |
| Design system examples | HB |
| From scratch, from existing design | L7 |
| Existing design process | L8 checklist, HB |
| Visual audit; design elements (icons, sizing, visual forms, color, spaces, typography) | L8, HB |
| Identify components (avatar, banners, badges, cards, buttons, dropdowns, forms) | L8, HB |
| A/B tests and experiments | L8 |
| Regional requirements | L8 |
| Documenting the audit | L8 checklist, HB |
| Vision, design principles | L9 |
| Tone of voice, terminology, writing guidelines, microcopy | L9, HB |
| Logo: monochrome, small use, placement, usage, file formats | L9, HB |
| Accessibility guidelines | L10, L12, L13, HB |
| User onboarding guidelines | HB |
| Color: accessibility, functional colors, dark mode, guidelines | L10 |
| Layout: units, grid, breakpoints, spacing | L11 |
| Typography: responsiveness, grid relation, readability, performance, guidelines | L12, HB |
| Iconography: accessibility, style, naming, grid relation, sizes, keywords, reserved icons, guidelines | L12, HB |
| Core components: all 20 listed in section 9 | L3, L13, HB |
| Design tooling: editor, plugins, version control, contribution guidelines | L14, HB |
| Component catalog, documentation, code style | L14, HB |
| Unit testing, accessibility testing | L14 |
| Semantic versioning, release strategy | L14 |
| Commit guidelines, PR templates, contribution guidelines | L14, HB |
| Task management, ticketing, milestones, roadmap | L15 |
| Component analytics, tooling analytics, service and health metrics, logging | L15, HB |
| Community meetings, communication channel, open hours, FAQs | L15 |

---

## Appendix B: starter prompts

**First session (M0 and M1)**

```
Read SPEC.md completely before writing any code. It is the source of truth.

Build milestones M0 and M1 only, following section 19.
First, reply with a short plan and anything in the spec that is unclear or
contradictory. If nothing blocks you, continue without waiting.

Work on a branch, use small Conventional Commits, and open a pull request.
Run every check in section 2, rule 7, and report the real results.
Stop after M1 and tell me how to run and review it.
```

**Second session (M2)**

```
Read SPEC.md and CLAUDE.md. M0 and M1 are done.

Build M2: levels 1 to 3, the level map and the home screen.
Use the exact content and answers in section 8. Each level needs all five
phases, a consequence for every wrong answer, tests, and full keyboard and
360px support.

Play all three levels yourself in a browser with Playwright and look at
screenshots at 360px and 1280px, in light and dark. Fix what looks wrong.
Open a pull request and stop. Do not start level 4.
```

**Each later milestone**

```
Read SPEC.md, CLAUDE.md and docs/decisions.md. Build milestone M[number] only.
Reuse the existing engine, interactions and components. Follow section 8
exactly, meet the acceptance criteria in section 19, run all checks, open a
pull request and stop.
```
