// Apply the saved theme immediately to prevent a flash of the wrong colors.
(function applySavedThemeBeforePageLoads() {
    const savedTheme = localStorage.getItem("theme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);
})();

window.setupThemeToggle = function setupThemeToggle() {
    const themeButton = document.getElementById("theme-toggle");

    if (!themeButton) {
        return;
    }

    function applyTheme(theme) {
        const isDarkTheme = theme === "dark";

        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);

        themeButton.textContent = isDarkTheme ? "Light mode" : "Dark mode";
        themeButton.setAttribute(
            "aria-label",
            `Switch to ${isDarkTheme ? "light" : "dark"} mode`
        );
    }

    const savedTheme = localStorage.getItem("theme") || "light";

    applyTheme(savedTheme);

    themeButton.addEventListener("click", () => {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);
    });
};
