// Applies the saved theme before the first paint, so it does not flash.
// A separate file, so the site can use a Content Security Policy without inline scripts.
try {
  const { settings } = JSON.parse(localStorage.getItem("design-system-game"));
  if (settings.theme === "light" || settings.theme === "dark") {
    document.documentElement.dataset.theme = settings.theme;
  }
} catch {
  // No save, or storage is blocked. The device theme applies.
}
