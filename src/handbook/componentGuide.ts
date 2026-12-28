import type { COMPONENT_IDS } from "./ids";
import type { ComponentText } from "./types";

type ComponentId = (typeof COMPONENT_IDS)[number];

export const componentGuide: Record<ComponentId, ComponentText> = {
  avatar: {
    term: "Avatar",
    definition: "A small round picture or initials that stand for a person.",
    why: "People recognize a face or initials faster than they read a name.",
    example:
      "Each Plank project shows the avatars of the people who work on it.",
    useWhen: "You show who wrote, owns or did something.",
    avoidWhen:
      "Nobody knows the person by initials alone. Show the name next to it.",
    keywords: ["person", "user", "profile", "picture", "initials", "photo"],
    levels: [4],
    related: ["badge", "card"],
  },
  "input-text": {
    term: "Text input",
    definition:
      "A field for one short line of typed text, with a label above it.",
    why: "Clear labels and errors decide if people can finish a form.",
    example:
      "The Create project form asks for a project name and an email address.",
    useWhen: "The answer is short and you can't list all options.",
    avoidWhen:
      "People choose from a few known options, or write more than one line.",
    keywords: ["textfield", "text field", "form", "field", "email", "type"],
    levels: [4, 11],
    related: ["textarea", "select", "microcopy"],
  },
  banner: {
    term: "Banner",
    definition:
      "A message across the page that stays visible until the problem is gone or someone closes it.",
    why: "Important news needs to wait until people have time to read it.",
    example: "“Your trial ends in 3 days” stays at the top of Plank.",
    useWhen: "People should know about something that affects the page.",
    avoidWhen:
      "They must decide before going on, or you only confirm a small action.",
    keywords: ["alert", "message", "notice", "warning", "announcement"],
    levels: [3],
    related: ["toast", "modal"],
  },
  badge: {
    term: "Badge",
    definition: "A small label that shows a status, a category or a count.",
    why: "People can scan a long list and spot what needs attention.",
    example: "A late Plank project has a badge with a warning icon and “Late”.",
    useWhen: "One or two words describe the thing beside it.",
    avoidWhen:
      "It should do something when pressed, or only its color explains it.",
    keywords: ["status", "tag", "label", "pill", "chip", "count"],
    levels: [8],
    related: ["avatar", "color"],
  },
  button: {
    term: "Button",
    definition: "A control that does something on this page when you press it.",
    why: "It is the most used part of a product, so every difference is noticed.",
    example:
      "“Save changes” is the one primary button on Plank's Settings page.",
    useWhen: "Pressing it saves, sends, opens or deletes something.",
    avoidWhen: "It only leads to another page. Use a link for that.",
    keywords: ["action", "press", "click", "primary", "danger", "submit"],
    levels: [1, 4, 8, 13],
    related: ["component-states", "loading-indicator", "icon"],
  },
  card: {
    term: "Card",
    definition: "A box that groups content and actions about one thing.",
    why: "The shared edge shows what belongs together.",
    example:
      "Each Plank project is a card with its name, status, due date and one button.",
    useWhen: "You show a few separate things, each with mixed content.",
    avoidWhen:
      "People compare many rows of similar facts. Use a table or list.",
    keywords: ["box", "tile", "panel", "container", "group"],
    levels: [11],
    related: ["list", "spacing", "grid"],
  },
  carousel: {
    term: "Carousel",
    definition:
      "A row of items where only some are visible and buttons bring in the next ones.",
    why: "It saves space, but many people never look past the first item.",
    example:
      "A gallery with three photos of the new office, moved by Previous and Next buttons.",
    useWhen: "The items are optional extras, such as photos of the same thing.",
    avoidWhen:
      "Any item is important, or it would move by itself. Show everything instead.",
    keywords: ["slider", "slideshow", "gallery", "rotate", "next", "previous"],
    levels: [],
    related: ["card", "tabs"],
  },
  dropdown: {
    term: "Dropdown menu",
    definition: "A button that opens a short list of actions.",
    why: "It keeps rarely used actions close without filling the screen.",
    example:
      "“More actions” on a Plank project holds Rename, Copy and Archive.",
    useWhen: "Several less important actions belong to one thing.",
    avoidWhen:
      "People pick a value for a form, or there is only one action to show.",
    keywords: ["menu", "more", "options", "actions", "popup", "overflow"],
    levels: [],
    related: ["select", "button"],
  },
  icon: {
    term: "Icon",
    definition: "A small, simple drawing that supports a word or an action.",
    why: "Familiar icons are quick to spot. Unknown ones make people guess.",
    example: "A bin beside the words “Delete project”.",
    useWhen: "It helps people find a labelled action faster.",
    avoidWhen:
      "It is the only explanation and has no text name for screen readers.",
    keywords: ["symbol", "svg", "picture", "glyph"],
    levels: [12],
    related: ["iconography", "reserved-icons", "tooltip"],
  },
  checkbox: {
    term: "Checkbox",
    definition: "A box people tick to choose any number of options.",
    why: "It says that more than one answer is fine.",
    example:
      "Pick the email topics you want in Plank, then press Save changes.",
    useWhen: "People choose none, one or several options and then save.",
    avoidWhen: "Only one option is allowed, or the change happens instantly.",
    keywords: ["tick", "check", "multiple choice", "form", "select many"],
    levels: [13],
    related: ["radio", "switch"],
  },
  radio: {
    term: "Radio buttons",
    definition: "A short list where people can choose exactly one option.",
    why: "All options are visible, so people can compare before they choose.",
    example: "Choose one of the three Plank plans: Solo, Team or Studio.",
    useWhen: "There are two to about six options and only one can be chosen.",
    avoidWhen: "Several answers are allowed, or the list is long.",
    keywords: ["single choice", "option", "form", "pick one", "radio group"],
    levels: [13],
    related: ["checkbox", "select"],
  },
  switch: {
    term: "Switch",
    definition: "A control that turns one setting on or off right away.",
    why: "It works like a light switch, so people expect an instant result.",
    example: "Turn on dark mode in Plank and the screen changes at once.",
    useWhen: "The change happens immediately, without a Save button.",
    avoidWhen: "The choice is part of a form that is saved later.",
    keywords: ["toggle", "on", "off", "setting", "instant"],
    levels: [13],
    related: ["checkbox", "dark-mode"],
  },
  select: {
    term: "Select",
    definition:
      "A field that opens a list, where people choose one value for a form.",
    why: "It keeps a long list small until it is needed.",
    example:
      "Choose a country at checkout. With about 200 countries, add a search inside.",
    useWhen: "There are more than about six options and one can be chosen.",
    avoidWhen: "There are only a few options. Show them as radio buttons.",
    keywords: [
      "picker",
      "combobox",
      "options",
      "country",
      "form",
      "dropdown list",
    ],
    levels: [13],
    related: ["radio", "dropdown", "input-text"],
  },
  textarea: {
    term: "Textarea",
    definition: "A field for typed text of more than one line.",
    why: "Its size tells people how much they can write.",
    example: "Write a comment on a Plank task.",
    useWhen: "People write sentences, such as a comment or a description.",
    avoidWhen: "The answer is one short line, such as a name.",
    keywords: ["comment", "message", "multiline", "long text", "form", "field"],
    levels: [4, 13],
    related: ["input-text"],
  },
  list: {
    term: "List",
    definition: "Items of the same kind, shown one under the other.",
    why: "People can scan it quickly, and screen readers say how many items there are.",
    example: "The tasks in a Plank project, each with a name and a due date.",
    useWhen: "Items have the same structure and people look for one of them.",
    avoidWhen: "People compare many facts per item. Use a table.",
    keywords: ["items", "rows", "bullets", "table"],
    levels: [],
    related: ["card", "badge"],
  },
  "loading-indicator": {
    term: "Loading indicator",
    definition:
      "A sign that something is happening and the answer is on its way.",
    why: "Without it, people think nothing happened and press again.",
    example: "Pay shows a spinner until the payment is done.",
    useWhen: "A wait takes longer than about a second.",
    avoidWhen:
      "The result appears almost instantly. A quick flash is distracting.",
    keywords: ["spinner", "wait", "progress", "skeleton", "busy"],
    levels: [13],
    related: ["component-states", "button"],
  },
  modal: {
    term: "Modal",
    definition:
      "A window on top of the page that must be answered or closed before anything else.",
    why: "It stops people, so use it only when stopping them is worth it.",
    example: "“Delete this project? This can't be undone.”",
    useWhen: "People must decide something before they can go on.",
    avoidWhen: "You only confirm that something worked. Use a toast.",
    keywords: ["dialog", "popup", "overlay", "confirm", "window", "delete"],
    levels: [3, 5, 13],
    related: ["toast", "banner", "pattern"],
  },
  tabs: {
    term: "Tabs",
    definition:
      "A row of labels that switch between views of the same thing, one at a time.",
    why: "People stay on the page and don't lose their place.",
    example: "A Plank project has the tabs Overview, Tasks and Files.",
    useWhen: "Each view makes sense alone and has a short name.",
    avoidWhen: "People need to compare the views, or follow them as steps.",
    keywords: ["switch view", "sections", "navigation", "panel"],
    levels: [13],
    related: ["carousel", "dropdown"],
  },
  toast: {
    term: "Toast",
    definition:
      "A short message that confirms something and goes away without an answer.",
    why: "People know it worked and can keep going.",
    example: "“Link copied” appears after you copy a project link.",
    useWhen: "You confirm a small action that just happened.",
    avoidWhen: "Missing the message would matter. Use a banner.",
    keywords: ["notification", "snackbar", "confirmation", "message", "copied"],
    levels: [3],
    related: ["banner", "modal"],
  },
  tooltip: {
    term: "Tooltip",
    definition:
      "A short hint that appears when a control has the mouse over it or keyboard focus.",
    why: "It explains a control without taking space.",
    example: "Pointing at the pencil icon shows “Edit project”.",
    useWhen: "A few extra words help, but people can manage without them.",
    avoidWhen:
      "The information is needed. Touch screens have no hover, so many people never see it.",
    keywords: ["hint", "hover", "help text", "info", "popover"],
    levels: [],
    related: ["icon", "microcopy", "onboarding-guidelines"],
  },
};
