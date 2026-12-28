/** Text inside the live examples. All names are fictional, from Plank. */
export const demoText = {
  avatar: ["Asha", "Leo", "Yuki"],
  input: {
    label: "Project name",
    description: "People see this in their project list.",
    value: "Website refresh",
    error: "Enter a name for the project.",
  },
  banner: {
    title: "Your trial ends in 3 days",
    body: "Choose a plan to keep your projects.",
  },
  badge: { done: "Done", late: "Late", draft: "Draft" },
  button: {
    primary: "Save changes",
    secondary: "Cancel",
    danger: "Delete project",
    pressed: (label: string) => `You pressed “${label}”.`,
  },
  card: {
    title: "Mobile app",
    body: "Due 18 Dec 2026, with 5 tasks left.",
    action: "Open project",
    opened: "This would open Mobile app.",
  },
  carousel: {
    label: "New office photos",
    previous: "Previous photo",
    next: "Next photo",
    slides: ["The front door", "The big table", "The kitchen"],
    position: (index: number, total: number) => `${index} of ${total}`,
  },
  dropdown: {
    button: "More actions",
    items: ["Rename", "Copy", "Archive"],
    chosen: (item: string) => `You chose “${item}”.`,
  },
  icon: { edit: "Edit", remove: "Delete", search: "Search" },
  checkbox: {
    label: "Email topics",
    options: ["Task updates", "Weekly summary", "Product news"],
  },
  radio: { legend: "Choose a plan", options: ["Solo", "Team", "Studio"] },
  switch: {
    label: "Compact rows",
    description: "The rows below change right away.",
    rows: ["Website refresh", "Mobile app"],
  },
  select: {
    label: "Country",
    placeholder: "Choose a country",
    options: [
      "Brazil",
      "Canada",
      "France",
      "Germany",
      "India",
      "Japan",
      "Kenya",
      "Norway",
    ],
  },
  textarea: { label: "Comment", value: "The new home page looks great." },
  list: {
    label: "Tasks",
    items: [
      { name: "Write the new home page", due: "14 Dec 2026" },
      { name: "Publish the test site", due: "18 Dec 2026" },
      { name: "Check every page on a phone", due: "22 Dec 2026" },
    ],
  },
  loading: { action: "Pay 9 credits", done: "Paid. You can try it again." },
  modal: {
    open: "Delete project",
    title: "Delete this project?",
    body: "This can't be undone. (It's only an example, so nothing is deleted.)",
    cancel: "Keep project",
    confirm: "Delete project",
  },
  tabs: {
    label: "Website refresh",
    items: [
      { id: "overview", label: "Overview", body: "On track, due 28 Dec 2026." },
      { id: "tasks", label: "Tasks", body: "3 tasks, 1 done." },
      { id: "files", label: "Files", body: "2 files, added by Leo." },
    ],
  },
  toast: { action: "Copy link", message: "Link copied" },
  tooltip: {
    label: "Edit project",
    hint: "Change the name and due date",
    note: "Point at the button, or move to it with Tab.",
  },
};
