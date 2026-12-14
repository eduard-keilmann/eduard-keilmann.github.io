(() => {
  const darkStyles = document.getElementById("dark-theme-styles");
  const systemTheme = window.matchMedia(darkStyles.media);
  const storageKey = "theme-mode";
  let preference = null;
  let buttons = [];

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      preference = savedTheme;
    }
  } catch {
    // Theme selection still works when storage is disabled.
  }

  function applyTheme() {
    const isDark = preference === null ? systemTheme.matches : preference === "dark";
    darkStyles.media = preference === null ? systemTheme.media : (isDark ? "all" : "not all");

    const nextTheme = isDark ? "light" : "dark";
    const label = `Switch to ${nextTheme} mode`;
    for (const button of buttons) {
      button.setAttribute("aria-label", label);
      button.title = label;
      for (const icon of button.querySelectorAll("[data-theme-icon]")) {
        icon.hidden = icon.dataset.themeIcon !== nextTheme;
      }
    }
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    buttons = document.querySelectorAll(".theme-toggle");
    applyTheme();

    for (const button of buttons) {
      button.addEventListener("click", () => {
        const isDark = preference === null ? systemTheme.matches : preference === "dark";
        preference = isDark ? "light" : "dark";

        try {
          localStorage.setItem(storageKey, preference);
        } catch {
          // Keep the choice for this page when storage is disabled.
        }

        applyTheme();
      });
      button.hidden = false;
    }
  });
})();
