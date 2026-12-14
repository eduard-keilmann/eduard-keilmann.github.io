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
  if (typeof systemTheme.addEventListener === "function") {
    systemTheme.addEventListener("change", applyTheme);
  } else if (typeof systemTheme.addListener === "function") {
    systemTheme.addListener(applyTheme);
  }

  // The head script runs while the page is still being parsed. Initialize
  // the buttons once the markup is ready, before deferred scripts finish.
  document.addEventListener("readystatechange", () => {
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
  }, { once: true });
})();
