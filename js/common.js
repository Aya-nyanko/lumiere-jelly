(() => {
    const header = document.querySelector(".site-header");
    const toggle = header.querySelector(".site-header__toggle");
    const nav = header.querySelector(".site-header__nav");
    const mobile = window.matchMedia("(max-width: 900px)");

    function setMenu(open, restoreFocus = false) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
        if (restoreFocus) toggle.focus();
    }

    function updateHeader() {
        header.classList.toggle("is-scrolled", window.scrollY > 100);
    }

    toggle.addEventListener("click", () => {
        setMenu(toggle.getAttribute("aria-expanded") === "false");
    });

    nav.addEventListener("click", event => {
        if (mobile.matches && event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("click", event => {
        if (!header.contains(event.target)) setMenu(false);
    });

    header.addEventListener("focusout", event => {
        if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            setMenu(false, true);
        }
    });

    mobile.addEventListener("change", () => setMenu(false));
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("pageshow", () => {
        setMenu(false);
        updateHeader();
    });
    header.setAttribute("data-menu-ready", "");
    updateHeader();
})();
