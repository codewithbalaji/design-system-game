import { REAL_SYSTEMS } from "@/app/config";
import type { TOPIC_IDS } from "./ids";
import type { EntryText } from "./types";

type TopicId = (typeof TOPIC_IDS)[number];

export const topics: Record<TopicId, EntryText> = {
  // The basics
  "design-system": {
    term: "Design system",
    definition:
      "A shared set of values, reusable parts and rules for building a product, plus the people and process that keep them up to date.",
    why: "Teams decide something once and reuse it, so the product feels like one product.",
    example:
      "Plank picks one blue, builds one Button with it and writes down how to label buttons. Every screen reuses all three.",
    keywords: ["basics", "definition", "ds", "system", "consistency"],
    levels: [1],
    related: ["token", "component", "guidelines", "governance"],
  },
  "why-design-systems": {
    term: "Why you need one",
    definition:
      "A design system pays off when reusing decisions saves more time than looking after the system costs.",
    why: "Without it, small changes take long and some places are always missed. For a tiny, short-lived site it can be too much.",
    example:
      "A rebrand takes 12 edits when each screen stores its own blue. It takes 1 edit when all screens share a token.",
    keywords: ["need", "benefits", "cost", "value", "roi", "rebrand", "upkeep"],
    levels: [2],
    related: ["design-system", "token", "component-library"],
  },
  "component-library": {
    term: "Component library",
    definition:
      "A coded package of ready-made interface parts that developers install and use in their product.",
    why: "It saves developers from building the same button, form and modal again.",
    example:
      "A developer installs the package, imports Modal and gets working keyboard support for free.",
    keywords: ["package", "npm", "install", "code", "parts"],
    levels: [3, 6],
    related: ["design-system-vs-component-library", "ui-kit", "component"],
  },
  "design-system-vs-component-library": {
    term: "Design system vs component library",
    definition:
      "A component library answers what you can use. A design system also answers what you should use, when and why.",
    why: "With parts but no rules, two teams use the same part for opposite things.",
    example:
      "A library gives you Toast and Modal. The system says: “Link copied” is a toast, “Delete this project?” is a modal.",
    keywords: ["difference", "compare", "versus", "rules", "adopt"],
    levels: [3],
    related: ["component-library", "guidelines", "toast", "modal"],
  },
  "atomic-design": {
    term: "Atomic Design",
    definition:
      "A way to think about interfaces as small parts that build bigger ones: atoms, molecules, organisms, templates and pages.",
    why: "When big parts are made of small ones, one fix to a small part reaches everything built with it.",
    example:
      "Label, input and button are atoms. Together they make a search field, a molecule. The header around it is an organism.",
    points: [
      "Atomic Design was created by Brad Frost.",
      "Teams disagree about the names. Building from small parts matters more than the label.",
    ],
    keywords: [
      "atom",
      "molecule",
      "organism",
      "template",
      "page",
      "brad frost",
      "compose",
    ],
    levels: [4],
    related: ["component", "pattern", "identify-components"],
    links: [
      {
        label: "Atomic Design by Brad Frost",
        url: "https://atomicdesign.bradfrost.com/",
      },
    ],
  },
  stakeholders: {
    term: "Stakeholders",
    definition:
      "The people who build, use, pay for or are affected by the design system, such as designers, developers, writers and leadership.",
    why: "Each role catches problems the others miss. Skipped roles show up later as defects.",
    example:
      "The accessibility specialist asks if the delete dialog works with only a keyboard. Nobody else thought of it.",
    points: [
      "One person can cover several roles, but every role's question needs an answer.",
    ],
    keywords: [
      "roles",
      "people",
      "team",
      "designer",
      "developer",
      "leadership",
      "product manager",
      "brand",
    ],
    levels: [5],
    related: ["governance", "community-meetings", "contribution-guidelines"],
  },

  // Shared words
  component: {
    term: "Component",
    definition:
      "One reusable part of an interface, with its own look, behavior, options and states.",
    why: "Fix it once and it is fixed everywhere it is used.",
    example:
      "Plank's Button has two sizes and a danger look. Every screen uses the same Button instead of drawing its own.",
    keywords: ["part", "element", "reuse", "widget", "block"],
    levels: [1, 4, 6],
    related: ["pattern", "component-states", "component-library"],
  },
  "design-language": {
    term: "Design language",
    definition:
      "How a product looks, sounds and behaves, so people recognize it as one product.",
    why: "It gives teams a shared direction when no exact rule exists yet.",
    example:
      "“Calm, minimal, friendly” tells a designer to choose one quiet message over three flashing ones.",
    keywords: ["personality", "brand", "style", "look and feel", "identity"],
    levels: [6, 9],
    related: ["design-principles", "tone-of-voice", "vision"],
  },
  governance: {
    term: "Governance",
    definition:
      "The agreed way to change the design system: who decides, who reviews and how requests are handled.",
    why: "Without it, anyone can change shared parts, or nobody dares to.",
    example:
      "New variants need approval from two maintainers, who review requests every Friday.",
    keywords: [
      "approval",
      "maintainers",
      "review",
      "process",
      "decide",
      "owner",
    ],
    levels: [6],
    related: ["guidelines", "contribution-guidelines", "stakeholders"],
  },
  guidelines: {
    term: "Guidelines",
    definition:
      "Written rules and advice on how to use the design system well.",
    why: "Parts alone don't say when to use them. Guidelines stop the same debate from returning.",
    example: "“Use one primary button per section.”",
    points: [
      "Guidelines say how to use the system. Governance says how to change it.",
    ],
    keywords: ["rules", "advice", "do and don't", "usage", "best practice"],
    levels: [1, 6],
    related: ["governance", "documentation", "writing-guidelines"],
  },
  pattern: {
    term: "Pattern",
    definition:
      "A repeatable combination of components that solves one common user problem in the same way each time.",
    why: "People learn a flow once and recognize it in every part of the product.",
    example:
      "Deleting always works like this: Delete button, a dialog to confirm, then a toast that says it is done.",
    keywords: ["flow", "combination", "recipe", "solution", "empty state"],
    levels: [6],
    related: ["component", "modal", "toast"],
  },
  pilot: {
    term: "Pilot",
    definition:
      "A small, real trial of the system on one screen or with one team, before everyone uses it.",
    why: "You find problems while they are still cheap to fix.",
    example:
      "Plank tries the system on the Settings page first. It is a real page, but a mistake there stops nobody from paying.",
    keywords: ["trial", "test run", "start small", "rollout"],
    levels: [6, 7, 15],
    related: ["from-existing-design", "release-strategy"],
  },
  token: {
    term: "Design token",
    definition:
      "A named value for a design decision, such as a color or a space, that design tools and code can share.",
    why: "Change the value in one place and everything that uses the name follows.",
    example: "--space-4: 16px. Cards use the name, never the number.",
    points: [
      "Primitive tokens hold raw values, such as gray-900.",
      "Semantic tokens describe a job, such as color-text.",
    ],
    keywords: [
      "variable",
      "value",
      "primitive",
      "semantic",
      "css",
      "custom property",
    ],
    levels: [1, 2, 6, 10],
    related: ["functional-colors", "spacing", "dark-mode"],
  },
  "ui-kit": {
    term: "UI kit",
    definition:
      "A design file with ready-made parts that designers use to draw screens.",
    why: "Designs then use the same parts as the code, so fewer surprises appear when a screen is built.",
    example:
      "Isha drags a ready-made button from the kit into her sketch instead of drawing one.",
    keywords: ["design file", "designer", "mockup", "symbols", "template"],
    levels: [6],
    related: ["component-library", "design-editor"],
  },

  // Getting started and auditing
  "design-system-examples": {
    term: "Design system examples",
    definition:
      "Large companies publish their design systems, so anyone can read their rules and try their components.",
    why: "You see how others solved problems you have now. Learn from their reasons, and don't copy their brand.",
    example:
      "Look up “button” in two of these systems and compare what each says about when to use it.",
    keywords: [
      "real",
      "explore",
      "inspiration",
      "material",
      "carbon",
      "polaris",
      "atlassian",
      "google",
      "ibm",
      "shopify",
    ],
    levels: [],
    related: ["design-system", "documentation"],
    links: REAL_SYSTEMS.map(({ name, url }) => ({ label: name, url })),
  },
  "from-scratch": {
    term: "Starting from scratch",
    definition:
      "Building a design system together with a new product: decide the basic standards first, then build parts as you need them.",
    why: "There is nothing to clean up, so early choices are cheap. Building too much too soon is the risk.",
    example:
      "A new team picks colors, type and spacing, then builds only Button and TextField for its first screen.",
    keywords: ["new product", "greenfield", "start", "begin", "create"],
    levels: [7],
    related: ["from-existing-design", "vision", "token"],
  },
  "from-existing-design": {
    term: "Starting from an existing product",
    definition:
      "Building a design system for a product people already use: find what is there, then improve it step by step.",
    why: "A big rewrite blocks other work and can break screens people rely on.",
    example:
      "Audit, group duplicates, choose a standard, build tokens and components, pilot one screen, then migrate gradually.",
    keywords: ["migrate", "legacy", "rewrite", "gradual", "old", "steps"],
    levels: [7],
    related: ["visual-audit", "pilot", "existing-design-process"],
  },
  "existing-design-process": {
    term: "Existing design process",
    definition:
      "How your team already moves from an idea to a finished screen: who draws, who builds, who checks and which tools they use.",
    why: "A system that ignores how people work gets ignored by them.",
    example:
      "The audit shows that designs reach developers as screenshots. A shared design file is a useful first fix.",
    points: [
      "Ask where work gets stuck or is done twice.",
      "Ask who approves a design, and when.",
    ],
    keywords: ["workflow", "handoff", "way of working", "audit", "process"],
    levels: [8],
    related: ["visual-audit", "stakeholders", "design-editor"],
  },
  "visual-audit": {
    term: "Visual audit",
    definition:
      "A list of every style and part a product uses today, with a note on whether each difference is deliberate or accidental.",
    why: "You can only choose what to keep when you know what exists and why.",
    example:
      "Plank has 11 button styles. Five blues are accidents and merge. The red Delete button is deliberate and stays.",
    keywords: ["inventory", "inspect", "duplicates", "merge", "review"],
    levels: [7, 8],
    related: [
      "design-elements",
      "identify-components",
      "documenting-the-audit",
      "experiments",
    ],
  },
  "design-elements": {
    term: "Design elements",
    definition:
      "The visual basics you collect in an audit: color, typography, spaces, sizing, icons and visual forms such as corners, borders and shadows.",
    why: "These basics later become tokens, so counting them shows how much can be merged.",
    example:
      "Plank's audit finds nine text sizes and four corner shapes. Four sizes and one corner shape are enough.",
    points: [
      "Icons: which style, which sizes, which meanings?",
      "Sizing: how tall are buttons and inputs?",
      "Visual forms: which corners, borders and shadows?",
      "Color, spaces and typography: how many different values?",
    ],
    keywords: [
      "foundations",
      "shape",
      "shadow",
      "border",
      "radius",
      "size",
      "forms",
    ],
    levels: [8],
    related: ["visual-audit", "color", "spacing", "typography", "iconography"],
  },
  "identify-components": {
    term: "Identify components",
    definition:
      "Finding parts that repeat across screens, such as avatars, banners, badges, cards, buttons, dropdowns and forms.",
    why: "Parts that repeat the most are the best ones to build first.",
    example:
      "Buttons appear on all 12 Plank screens and a carousel on none. Start with Button.",
    keywords: ["repeat", "inventory", "find", "forms", "priority"],
    levels: [8],
    related: ["visual-audit", "component", "atomic-design"],
  },
  experiments: {
    term: "Experiments and A/B tests",
    definition:
      "Showing two versions to different groups of users at the same time, to see which one works better.",
    why: "A style that looks like a mistake may be a running test. Removing it ruins the result.",
    example:
      "One green Checkout button turns out to be a test. Ask its owner before you merge it.",
    keywords: [
      "a/b",
      "ab test",
      "variant",
      "split test",
      "trial",
      "green button",
    ],
    levels: [8],
    related: ["visual-audit", "component-analytics"],
  },
  "regional-requirements": {
    term: "Regional requirements",
    definition:
      "Differences a product needs for other languages and places, such as date order, currency, text length and reading direction.",
    why: "Some differences help people. Removing them makes the product wrong for a whole region.",
    example:
      "28/12/2026 and 12/28/2026 are the same day. One shared date function shows each region its own order.",
    points: [
      "Let buttons grow with their text. German labels are often longer than English ones.",
    ],
    keywords: [
      "language",
      "translation",
      "localization",
      "date",
      "currency",
      "international",
      "rtl",
    ],
    levels: [8],
    related: ["visual-audit", "writing-guidelines"],
  },
  "documenting-the-audit": {
    term: "Documenting the audit",
    definition:
      "Writing down what you found, where it is used, whether it is deliberate and what you decided to do with it.",
    why: "Later, people ask why something was removed. The notes answer without a new debate.",
    example:
      "A table row says: “Small button. Used in table rows. Deliberate. Keep as size small.”",
    points: [
      "Cover process, colors, type, spacing, sizing, icons, components, experiments and regional needs.",
      "Add a screenshot and a location for each item.",
    ],
    keywords: ["checklist", "spreadsheet", "record", "notes", "screenshots"],
    levels: [8],
    related: ["visual-audit", "documentation"],
  },

  // Design language and words
  vision: {
    term: "Vision",
    definition:
      "One or two sentences about what the system should make possible.",
    why: "It helps the team say no to work that doesn't fit.",
    example: "“Any Plank team can build a clear, accessible screen in a day.”",
    keywords: ["goal", "purpose", "mission", "direction", "why"],
    levels: [9],
    related: ["design-principles", "roadmap"],
  },
  "design-principles": {
    term: "Design principles",
    definition:
      "Short statements that help a team choose between two good options.",
    why: "A useful principle settles an argument. A vague one, like “make it beautiful”, settles nothing.",
    example:
      "“Clarity over decoration” decides that the plain table wins over the animated one.",
    keywords: ["values", "decide", "argument", "clarity", "trade-off"],
    levels: [9],
    related: ["vision", "design-language"],
  },
  "tone-of-voice": {
    term: "Tone of voice",
    definition:
      "How the product sounds in words, and how that changes with the situation.",
    why: "A joke is fine on a welcome screen and hurts when a payment has just failed.",
    example:
      "Welcome: “Good to see you.” Failed payment: “Payment failed. You haven't been charged.”",
    keywords: ["voice", "words", "friendly", "writing", "copy"],
    levels: [9],
    related: ["microcopy", "writing-guidelines", "terminology"],
  },
  terminology: {
    term: "Terminology",
    definition:
      "The agreed list of words a product uses, with one word for each thing or action.",
    why: "When Remove, Delete and Trash do the same thing, people wonder what the difference is.",
    example:
      "Plank picks “Delete” and uses it on every screen and in the help pages.",
    keywords: ["glossary", "words", "vocabulary", "naming", "consistent"],
    levels: [6, 9],
    related: ["writing-guidelines", "microcopy"],
  },
  "writing-guidelines": {
    term: "Writing guidelines",
    definition:
      "Rules for the text in a product, such as capital letters, dates, numbers and how to address people.",
    why: "Many people write interface text. Shared rules make it read like one person wrote it.",
    example:
      "“Use sentence case. Start button labels with a verb. Write dates like 28 Dec 2026.”",
    keywords: [
      "grammar",
      "sentence case",
      "content style guide",
      "text",
      "copy",
    ],
    levels: [9],
    related: ["tone-of-voice", "terminology", "microcopy"],
  },
  microcopy: {
    term: "Microcopy",
    definition:
      "The small pieces of text that help people use a screen: labels, hints, errors and empty states.",
    why: "People read these words at the moment they are stuck.",
    example:
      "“Invalid input” becomes “Enter a valid email, like name@example.com”.",
    points: [
      "A good error says what happened, what it means for me and what to do next.",
      "Never promise something the system doesn't know.",
    ],
    keywords: [
      "error message",
      "label",
      "empty state",
      "hint",
      "ux writing",
      "help text",
    ],
    levels: [9],
    related: ["tone-of-voice", "writing-guidelines", "input-text"],
  },
  logo: {
    term: "Logo",
    definition:
      "The mark that identifies a brand, with rules for its versions, size, placement and the space around it.",
    why: "A stretched, tiny or crowded logo is hard to recognize.",
    example:
      "Plank shows the full logo in the website header and only the simplified mark in a browser tab.",
    points: [
      "Monochrome: a one-color version for print and dark photos.",
      "Small use: a simplified mark for tabs and app icons.",
      "Placement: one usual spot, with clear space on every side.",
      "Usage: don't stretch, recolor or add effects.",
      "File formats: SVG for screens, because it stays sharp at any size. PNG where SVG isn't accepted.",
    ],
    keywords: [
      "brand",
      "monochrome",
      "favicon",
      "svg",
      "png",
      "clear space",
      "mark",
    ],
    levels: [9],
    related: ["design-language", "color"],
  },

  // Accessibility and color
  "accessibility-guidelines": {
    term: "Accessibility guidelines",
    definition:
      "Rules that make sure disabled people can use the product, often based on the international WCAG standard.",
    why: "Built into shared components, one fix helps every screen. Added at the end, it is slow and often skipped.",
    example:
      "Everything works with a keyboard, focus is visible, text has enough contrast and every icon button has a name.",
    keywords: [
      "a11y",
      "wcag",
      "keyboard",
      "screen reader",
      "disability",
      "focus",
      "inclusive",
    ],
    levels: [10, 12, 13],
    related: ["contrast", "accessibility-testing", "component-states"],
  },
  "onboarding-guidelines": {
    term: "User onboarding guidelines",
    definition:
      "Rules for helping new users reach their first useful result, such as when to show tips and what an empty screen says.",
    why: "New users leave when the first screen is blank or when a long tour blocks them.",
    example:
      "A new Plank account shows “No projects yet. Create your first one.” with one button, not a ten-step tour.",
    points: [
      "Teach one thing at the moment it is needed.",
      "Let people skip tips and find them again later.",
      "Don't ask for information you don't need yet.",
    ],
    keywords: [
      "welcome",
      "first use",
      "tour",
      "tutorial",
      "new user",
      "empty state",
    ],
    levels: [],
    related: ["microcopy", "tooltip", "pattern"],
  },
  color: {
    term: "Color guidelines",
    definition:
      "Rules for which colors exist, what each one is for and which ones may be combined.",
    why: "Colors used by taste soon mean nothing. Colors used by purpose help people understand a screen.",
    example:
      "Plank's red is only for errors and deleting, so red always means “careful”.",
    points: [
      "Never use color as the only sign. Add an icon or text.",
      "Check the contrast of every text and background pair, in every theme.",
      "Keep the main color for the main action.",
    ],
    keywords: [
      "colour",
      "palette",
      "color blind",
      "red",
      "green",
      "accessibility",
    ],
    levels: [10],
    related: ["functional-colors", "contrast", "dark-mode"],
  },
  "functional-colors": {
    term: "Functional colors",
    definition:
      "Colors named after their job, such as text, border, danger or success, instead of their look.",
    why: "The job stays the same when the color changes, so themes and rebrands don't break names.",
    example:
      "color-danger still makes sense when the red becomes pink in dark mode. color-red doesn't.",
    keywords: [
      "semantic",
      "danger",
      "success",
      "warning",
      "naming",
      "purpose",
      "colour",
    ],
    levels: [10],
    related: ["color", "token", "dark-mode"],
  },
  "dark-mode": {
    term: "Dark mode",
    definition:
      "A second theme with light text on dark surfaces, made by giving the same color tokens other values.",
    why: "Components that use token names work in both themes. Components with fixed colors break in one of them.",
    example:
      "Plank's titles used fixed dark gray and vanished on dark cards. With color-text they turn light.",
    keywords: ["theme", "night", "light mode", "invert"],
    levels: [10],
    related: ["functional-colors", "contrast", "token"],
  },
  contrast: {
    term: "Color contrast",
    definition:
      "How much text or an icon stands out from its background, written as a ratio such as 4.5:1.",
    why: "Low contrast is hard to read for many people, and for everyone in bright sunlight.",
    example:
      "Dark gray #111827 on white is 17.7:1. On a dark card it is only 1.2:1.",
    points: [
      "WCAG AA: normal text needs at least 4.5:1.",
      "Large text and important parts such as input borders need at least 3:1.",
    ],
    keywords: ["ratio", "wcag", "readable", "low vision", "legibility"],
    levels: [10],
    related: ["color", "accessibility-guidelines", "dark-mode"],
  },

  // Layout
  "layout-units": {
    term: "Layout units",
    definition:
      "Ways to measure size on a screen. A px is a fixed step. A rem follows the text size the reader chose in the browser.",
    why: "People who enlarge their text need the spaces and type to grow with it.",
    example:
      "1rem is normally 16px. If someone sets their default text to 20px, 1rem becomes 20px too.",
    keywords: ["rem", "px", "pixel", "em", "percent", "zoom", "font size"],
    levels: [11],
    related: ["spacing", "responsive-type", "breakpoints"],
  },
  grid: {
    term: "Grid",
    definition:
      "A set of columns with equal gaps between them that content lines up with.",
    why: "Things that share an edge look calm and are faster to scan.",
    example:
      "Plank shows projects in 1 column on a phone, 2 on a tablet and 3 on a desktop.",
    keywords: ["columns", "gutter", "align", "layout", "rows"],
    levels: [11],
    related: ["breakpoints", "spacing", "typography"],
  },
  breakpoints: {
    term: "Breakpoints",
    definition: "The widths at which a layout changes to fit the space.",
    why: "A layout made for one screen size gets cramped or empty on another.",
    example: "Below 900px, Plank's side panel moves under the main content.",
    points: [
      "Change where the content stops working, not at the size of one popular phone.",
    ],
    keywords: [
      "responsive",
      "mobile",
      "tablet",
      "desktop",
      "media query",
      "width",
    ],
    levels: [11],
    related: ["grid", "responsive-type"],
  },
  spacing: {
    term: "Spacing scale",
    definition:
      "A short list of allowed gaps, such as 4, 8, 16, 24 and 32, used for all space in and between parts.",
    why: "Fewer choices mean fewer debates and an even rhythm on every page.",
    example:
      "A label sits 8 from its input, fields are 16 apart and form sections are 32 apart.",
    points: ["Small gaps join things. Large gaps separate them."],
    keywords: ["margin", "padding", "gap", "white space", "distance", "15px"],
    levels: [11],
    related: ["layout-units", "grid", "token"],
  },

  // Type and icons
  typography: {
    term: "Typography guidelines",
    definition:
      "Rules for text: which fonts, a few sizes named by role, line height, line length and when to use each.",
    why: "Text is most of what people see. A few clear sizes show what matters most.",
    example:
      "Plank goes from nine text sizes to four: page title 30, card title 20, body 16 and caption 14.",
    points: [
      "Readability: body text of 16px or more, line height about 1.5, about 45 to 75 characters a line.",
      "Headings can be tighter, with a line height of about 1.2.",
      "Grid: line heights that are steps of 4 keep text in rhythm with the spacing scale.",
    ],
    keywords: [
      "font",
      "text size",
      "line height",
      "readability",
      "heading",
      "type scale",
    ],
    levels: [12],
    related: ["responsive-type", "font-performance", "grid"],
  },
  "responsive-type": {
    term: "Responsive type",
    definition:
      "Text sizes that adapt to the screen width and to the text size a reader has chosen.",
    why: "A huge desktop title breaks into one word per line on a phone.",
    example:
      "A page title is 30px on a desktop and 24px on a phone. Body text stays at 16px on both.",
    keywords: ["fluid", "clamp", "mobile text", "scale", "rem", "zoom"],
    levels: [12],
    related: ["typography", "breakpoints", "layout-units"],
  },
  "font-performance": {
    term: "Font performance",
    definition:
      "Keeping font files small and showing text right away while they load.",
    why: "Heavy fonts delay reading, most of all on slow phones.",
    example:
      "Load two weights instead of nine, in the WOFF2 format, and show a system font until they arrive.",
    keywords: [
      "woff2",
      "loading",
      "web font",
      "speed",
      "font-display",
      "weights",
    ],
    levels: [12],
    related: ["typography"],
  },
  iconography: {
    term: "Iconography guidelines",
    definition:
      "Rules for icons: one drawing style, a few sizes, one meaning each and a text name for people who can't see them.",
    why: "Mixed styles look messy, and an icon with two meanings makes people guess.",
    example:
      "Plank uses outline icons at 16, 20 and 24. Every icon button has a name such as “Edit project”.",
    points: [
      "Style: outline or filled, with one line thickness.",
      "Grid: draw every icon in the same square, with the same empty edge.",
      "Sizes: a short list, matched to the text beside it.",
      "Accessibility: name icon buttons and hide decorative icons from screen readers.",
    ],
    keywords: ["icons", "svg", "outline", "sizes", "symbol", "accessible name"],
    levels: [12],
    related: ["icon", "icon-naming", "reserved-icons"],
  },
  "icon-naming": {
    term: "Icon names and keywords",
    definition:
      "Naming icon files by what they show, and adding search words for what people use them for.",
    why: "People search for the job, such as “delete”, not for the drawing.",
    example:
      "The file is called trash. Its keywords are delete, remove and bin. The button itself is named “Delete project”.",
    keywords: ["search", "file name", "tags", "metadata", "find icon"],
    levels: [12],
    related: ["iconography", "trash-icon", "reserved-icons"],
  },
  "reserved-icons": {
    term: "Reserved icons",
    definition:
      "Icons that keep one fixed meaning in the whole product and may not be used for anything else.",
    why: "People act on icons from memory. A second meaning leads to mistakes.",
    example:
      "The star means favorite. Sam clicked a star to save work, because one screen used it that way.",
    keywords: ["star", "favorite", "save", "meaning", "close", "forbidden"],
    levels: [12],
    related: ["trash-icon", "iconography"],
  },
  "trash-icon": {
    term: "Trash icon",
    definition: "A bin symbol reserved for deleting something.",
    why: "If it also clears a filter, people are afraid to press it, or delete something by accident.",
    example:
      "A bin with the name “Delete project” deletes. To clear a filter, use a close icon or the text “Clear filter”.",
    keywords: ["delete", "remove", "bin", "garbage", "clear filter", "destroy"],
    levels: [12],
    related: ["reserved-icons", "icon-naming", "terminology"],
  },

  // Building and testing
  "component-states": {
    term: "Component states",
    definition:
      "The different conditions a part can be in: default, hover, focus, active, disabled, loading and error.",
    why: "A missing state blocks people. Without a loading state, someone may pay twice.",
    example:
      "After pressing Pay, the button shows a spinner and ignores a second press until the first is done.",
    keywords: [
      "hover",
      "focus",
      "disabled",
      "loading",
      "error",
      "active",
      "variant",
    ],
    levels: [13],
    related: ["button", "loading-indicator", "accessibility-guidelines"],
  },
  "design-editor": {
    term: "Design editor",
    definition:
      "The app designers use to draw screens and keep the shared UI kit.",
    why: "When everyone uses the same shared file, an update reaches every design.",
    example:
      "Isha changes the button in the shared file and the editor offers the update to all open designs.",
    points: [
      "Design version history shows who changed what, and lets you go back.",
    ],
    keywords: ["design tool", "drawing", "prototype", "version history", "app"],
    levels: [14],
    related: ["ui-kit", "design-plugins"],
  },
  "design-plugins": {
    term: "Design plugins",
    definition:
      "Small add-ons for a design editor that automate checks and repeated work.",
    why: "They catch mistakes while a design is still easy to change.",
    example:
      "One plugin checks contrast. Another exports colors and spaces as tokens for the code.",
    keywords: ["add-on", "extension", "automation", "export tokens", "sync"],
    levels: [14],
    related: ["design-editor", "token", "contrast"],
  },
  "version-control": {
    term: "Version control",
    definition:
      "A tool that stores every change to files, with who made it, when and why.",
    why: "You can see what changed and undo it safely.",
    example:
      "A button suddenly looks different. The history shows the change from Tuesday, and Dev reverts it.",
    keywords: ["git", "history", "undo", "branch", "commit", "revert"],
    levels: [14],
    related: ["commit-guidelines", "pr-templates"],
  },
  "contribution-guidelines": {
    term: "Contribution guidelines",
    definition:
      "Instructions for people outside the core team who want to change or add something to the system.",
    why: "Clear steps turn “it doesn't have what I need” into help instead of a private copy.",
    example:
      "Describe the need, check that nothing similar exists, agree on the design, then open a pull request.",
    keywords: [
      "contribute",
      "propose",
      "add component",
      "open source",
      "request",
    ],
    levels: [14],
    related: ["governance", "pr-templates", "ticketing"],
  },
  "component-catalog": {
    term: "Component catalog",
    definition:
      "A site that shows each component live, in all its variants and states, outside the real product.",
    why: "People find what exists and can check rare states without searching for a screen that has them.",
    example:
      "Open Button in the catalog and see it loading, disabled and in dark mode side by side.",
    keywords: ["storybook", "stories", "browse", "showcase", "preview"],
    levels: [14],
    related: ["documentation", "component-states"],
  },
  documentation: {
    term: "Documentation",
    definition:
      "The written home of the system: what each part does, when to use it, how to install it and what changed.",
    why: "If people can't find the answer, they build their own version.",
    example:
      "The Modal page shows a live example, “use when”, “avoid when”, keyboard behavior and code to copy.",
    keywords: ["docs", "guide", "reference", "help", "website", "readme"],
    levels: [14],
    related: ["component-catalog", "guidelines", "faqs"],
  },
  "code-style": {
    term: "Code style",
    definition:
      "Agreed rules for how code is written, checked automatically by tools called linters and formatters.",
    why: "Reviews can focus on whether the change is right, not on commas.",
    example:
      "A linter reports a color typed by hand and asks for a token instead.",
    keywords: [
      "linter",
      "lint",
      "formatter",
      "prettier",
      "conventions",
      "hardcoded",
    ],
    levels: [14],
    related: ["pr-templates", "token"],
  },
  "unit-testing": {
    term: "Unit testing",
    definition: "Small automatic checks that one part does what it should.",
    why: "They run after every change and catch a break before users do.",
    example:
      "A test presses a loading Pay button twice and checks that nothing is sent the second time.",
    keywords: [
      "tests",
      "automatic",
      "check",
      "behavior",
      "regression",
      "vitest",
    ],
    levels: [14],
    related: ["accessibility-testing", "component-states"],
  },
  "accessibility-testing": {
    term: "Accessibility testing",
    definition:
      "Checking that people with different abilities can use a part, with automatic tools and by hand.",
    why: "Tools find common problems, such as missing names. Only a person can tell if it makes sense.",
    example:
      "The tool passes. Then Dev puts the mouse away and finds that focus gets lost when the dialog closes.",
    keywords: [
      "a11y",
      "axe",
      "audit",
      "keyboard test",
      "screen reader",
      "check",
    ],
    levels: [14],
    related: ["accessibility-guidelines", "unit-testing"],
  },

  // Releases
  "semantic-versioning": {
    term: "Semantic versioning",
    definition:
      "Version numbers with a meaning: patch for a fix, minor for something new, major for a change that may break things.",
    why: "The number tells teams how careful to be before they update.",
    example:
      "2.4.1 to 2.4.2 is a fix. 2.4.2 to 2.5.0 adds an option. 2.5.0 to 3.0.0 changes something you rely on.",
    keywords: [
      "semver",
      "patch",
      "minor",
      "major",
      "breaking change",
      "version",
    ],
    levels: [14],
    related: ["release-strategy", "commit-guidelines"],
  },
  "release-strategy": {
    term: "Release strategy",
    definition:
      "The plan for how changes reach teams: how often, how they are announced and how old versions are retired.",
    why: "Surprises make teams afraid to update, and then they stay on old versions.",
    example:
      "Announce the change, support old and new together, publish a migration guide, then remove the old one in a major release.",
    keywords: [
      "changelog",
      "migration guide",
      "deprecate",
      "publish",
      "rollout",
    ],
    levels: [14, 15],
    related: ["semantic-versioning", "communication-channel"],
  },
  "commit-guidelines": {
    term: "Commit guidelines",
    definition:
      "Rules for describing each saved code change in a short, predictable way.",
    why: "Clear messages explain the history and can create the changelog automatically.",
    example: "fix(button): show focus outline in dark mode",
    keywords: [
      "conventional commits",
      "git",
      "message",
      "changelog",
      "history",
    ],
    levels: [14],
    related: ["version-control", "semantic-versioning", "pr-templates"],
  },
  "pr-templates": {
    term: "Pull request templates",
    definition:
      "A form that appears when someone proposes a code change, with the questions reviewers always ask.",
    why: "Nobody has to remember the checklist, and reviews go faster.",
    example:
      "The template asks: story added? Tests added? Keyboard checked? Dark mode checked?",
    keywords: ["pr", "review", "checklist", "merge request", "github"],
    levels: [14],
    related: ["contribution-guidelines", "code-style", "unit-testing"],
  },

  // Running the system
  "task-management": {
    term: "Task management",
    definition:
      "Keeping all work in one visible place, with an owner and a status for each task.",
    why: "People see what is being done and don't start the same work twice.",
    example:
      "A board with To do, Doing and Done shows that Leo is already working on the date picker.",
    keywords: ["board", "kanban", "backlog", "owner", "status", "planning"],
    levels: [15],
    related: ["ticketing", "milestones"],
  },
  ticketing: {
    term: "Ticketing",
    definition:
      "Collecting requests and bug reports as separate items that can be sorted, answered and followed.",
    why: "Requests in private chats get lost, and nobody can see that five teams need the same thing.",
    example:
      "“Our table rows are too tall for the button” is better than “Add a small button”. It describes the problem.",
    keywords: ["issue", "bug report", "request", "feature request", "support"],
    levels: [15],
    related: ["task-management", "contribution-guidelines"],
  },
  milestones: {
    term: "Milestones",
    definition:
      "Clear points in a plan where a useful group of work is finished and can be checked.",
    why: "They show progress and give people a moment to react before more is built.",
    example:
      "Milestone 1: tokens, Button and TextField are live on the Settings page.",
    keywords: ["goal", "deadline", "phase", "progress", "plan"],
    levels: [15],
    related: ["roadmap", "task-management"],
  },
  roadmap: {
    term: "Roadmap",
    definition:
      "A public view of what the team plans to do now, next and later.",
    why: "Teams can wait for what is coming, or say early that something is missing.",
    example: "Now: focus fixes. Next: date picker. Later: charts.",
    keywords: ["plan", "future", "priorities", "now next later", "strategy"],
    levels: [15],
    related: ["milestones", "vision"],
  },
  "component-analytics": {
    term: "Component analytics",
    definition:
      "Counting which components are used, where, and how often teams change or replace them.",
    why: "It shows what helps and what is missing. Numbers start the question, and people give the answer.",
    example:
      "Only one team uses the date picker. Ask why before you delete it.",
    keywords: ["adoption", "usage", "statistics", "measure", "metrics", "data"],
    levels: [15],
    related: ["tooling-analytics", "service-metrics"],
  },
  "tooling-analytics": {
    term: "Tooling analytics",
    definition:
      "Measuring how people use the system's tools, such as docs searches, UI kit use and installed versions.",
    why: "It shows where people look for help and don't find it.",
    example:
      "Forty people searched the docs for “date” this month and found nothing. Write that page.",
    keywords: ["docs search", "downloads", "usage", "statistics", "measure"],
    levels: [15],
    related: ["component-analytics", "documentation"],
  },
  "service-metrics": {
    term: "Service and health metrics",
    definition:
      "Numbers that show if the system is reliable and well supported, such as open bugs, reply time and build time.",
    why: "Teams depend on the system, so slow answers and old bugs cost trust.",
    example: "The team aims to answer every question within one working day.",
    keywords: [
      "performance",
      "reliability",
      "response time",
      "bugs",
      "quality",
      "kpi",
    ],
    levels: [15],
    related: ["logging", "component-analytics"],
  },
  logging: {
    term: "Logging",
    definition:
      "Automatically recording events and errors, so the team can see what went wrong and when.",
    why: "You learn about problems before someone writes to you.",
    example:
      "After a release, the log shows a new error from Modal in one browser. The team ships a patch the same day.",
    points: ["Record events, never passwords or other personal data."],
    keywords: ["errors", "monitoring", "events", "records", "debug", "log"],
    levels: [15],
    related: ["service-metrics", "unit-testing"],
  },
  "community-meetings": {
    term: "Community meetings",
    definition:
      "Regular meetings where the system's users see what is new, show their work and give feedback.",
    why: "People support a system they helped to shape.",
    example:
      "Once a month, the Mobile team shows how it used the new cards and what was missing.",
    keywords: ["feedback", "demo", "guild", "share", "event"],
    levels: [15],
    related: ["open-hours", "stakeholders"],
  },
  "communication-channel": {
    term: "Communication channel",
    definition:
      "One known place for questions, answers and news about the system.",
    why: "Others see the answer too, so the same question isn't asked five times.",
    example:
      "A chat channel called “design-system-help”, with new releases announced in the same place.",
    keywords: ["chat", "help", "questions", "announce", "news", "support"],
    levels: [15],
    related: ["open-hours", "faqs", "release-strategy"],
  },
  "open-hours": {
    term: "Open hours",
    definition:
      "A fixed time when anyone can drop in and get help from the system team.",
    why: "Some questions are easier to show than to write, and the team hears what is hard.",
    example:
      "Every Tuesday at 14:00, Yuki brings a screen and leaves with the right component.",
    keywords: ["office hours", "drop in", "support", "help", "talk"],
    levels: [15],
    related: ["communication-channel", "community-meetings"],
  },
  faqs: {
    term: "FAQs",
    definition:
      "A short list of questions people often ask, with clear answers.",
    why: "It gives an answer at any hour and saves the team from repeating itself.",
    example:
      "“Can I change the button color?” No. Use the danger variant for deleting, or tell us what you need.",
    keywords: ["frequently asked questions", "answers", "help", "common"],
    levels: [15],
    related: ["documentation", "communication-channel"],
  },
};
