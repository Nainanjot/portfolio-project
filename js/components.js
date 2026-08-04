// These versions are used only when someone opens an HTML file directly.
// When the site runs through a server, the separate component files are fetched.
const componentFallbacks = {
    "#header-placeholder": `
        <header class="site-header">
            <nav class="container nav-wrap" aria-label="Main navigation">
                <a class="brand" href="index.html">
                    Nainan<span class="brand-dot">.</span>
                </a>

                <button
                    class="menu-toggle"
                    type="button"
                    aria-expanded="false"
                    aria-controls="nav-links"
                >
                    Menu
                </button>

                <ul class="nav-links" id="nav-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="resume.html">Resume</a></li>
                    <li><a href="projects.html">Projects</a></li>
                    <li><a href="blog.html">Blog</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>

                <button
                    class="theme-toggle"
                    id="theme-toggle"
                    type="button"
                    aria-label="Switch color theme"
                >
                    Dark mode
                </button>
            </nav>
        </header>
    `,

    "#footer-placeholder": `
        <footer class="site-footer">
            <div class="container footer-grid">
                <div>
                    <a class="brand" href="index.html">
                        Nainan<span class="brand-dot">.</span>
                    </a>

                    <p>Thoughtful digital experiences, built with care.</p>
                </div>

                <div class="footer-links">
                    <a href="projects.html">Work</a>
                    <a href="blog.html">Writing</a>
                    <a href="contact.html">Connect</a>
                </div>

                <p>
                    &copy; <span id="year"></span> Nainan.
                    All rights reserved.
                </p>
            </div>
        </footer>
    `
};

function finishComponentSetup(selector) {
    if (selector === "#header-placeholder") {
        window.setupThemeToggle();
        setupNavigation();
        setActiveLink();
    }

    if (selector === "#footer-placeholder") {
        const year = document.getElementById("year");

        if (year) {
            year.textContent = new Date().getFullYear();
        }
    }
}

async function loadComponent(selector, filePath) {
    const target = document.querySelector(selector);

    if (!target) {
        return;
    }

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`Could not load ${filePath}`);
        }

        target.innerHTML = await response.text();
        finishComponentSetup(selector);
    } catch (error) {
        // Local file previews block fetch(), so use the matching fallback.
        target.innerHTML = componentFallbacks[selector]
            || `<p class="container">${error.message}</p>`;

        finishComponentSetup(selector);

        // Only report unexpected errors when the site is using HTTP or HTTPS.
        if (location.protocol !== "file:") {
            console.error("Component could not be loaded:", error);
        }
    }
}

function setupNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navigationLinks = document.querySelector(".nav-links");

    if (!menuButton || !navigationLinks) {
        return;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigationLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

function setActiveLink() {
    const currentPage =
        location.pathname.split("/").pop() || "index.html";

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("#header-placeholder", "components/header.html");
    loadComponent("#footer-placeholder", "components/footer.html");
});
