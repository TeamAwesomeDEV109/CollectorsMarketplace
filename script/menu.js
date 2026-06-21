const menuButton = document.querySelector(".hamburger-menu");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
    const closeMenu = () => {
        siteNav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open main navigation");
    };

    const toggleMenu = () => {
        const isOpen = siteNav.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close main navigation" : "Open main navigation");
    };

    menuButton.addEventListener("click", toggleMenu);

    siteNav.addEventListener("click", (event) => {
        if (event.target.tagName === "A") {
            closeMenu();
        }
    });

    document.addEventListener("click", (event) => {
        if (!siteNav.contains(event.target) && !menuButton.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}
