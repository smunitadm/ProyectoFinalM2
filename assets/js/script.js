document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".navbar .nav-link");

    links.forEach((link) => {
        link.addEventListener("mouseenter", () => link.classList.add("is-hovered"));
        link.addEventListener("mouseleave", () => link.classList.remove("is-hovered"));

        link.addEventListener("click", () => {
            links.forEach((l) => l.classList.remove("is-active"));
            link.classList.add("is-active");
        });
    });

    const nav = document.querySelector("nav.navbar");
    if (nav) {
        const collapse = nav.querySelector("#navbarSupportedContent");
        const target = collapse || nav;

        let btn = document.getElementById("themeToggle");
        if (!btn) {
            btn = document.createElement("button");
            btn.type = "button";
            btn.id = "themeToggle";
            btn.className = "btn btn-sm btn-outline-secondary ms-md-3 mt-2 mt-md-0";
            target.appendChild(btn);
        }

        const applyTheme = (dark) => {
            document.body.classList.toggle("dark-mode", dark);
            btn.textContent = dark ? "Modo claro" : "Modo oscuro";
            localStorage.setItem("theme", dark ? "dark" : "light");
        };

        applyTheme(localStorage.getItem("theme") === "dark");

        btn.addEventListener("click", () => {
            applyTheme(!document.body.classList.contains("dark-mode"));
        });
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
        const revealEls = document.querySelectorAll(
            "section, .DisenoCaja1, #FormacionAcademica, #ExperienciaLaboral"
        );

        revealEls.forEach((el) => el.classList.add("reveal"));

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) e.target.classList.add("is-visible");
                });
            },
            { threshold: 0.15 }
        );

        revealEls.forEach((el) => io.observe(el));
    }

    document
        .querySelectorAll("#FormacionAcademica > h2, #ExperienciaLaboral > h2")
        .forEach((h2) => h2.classList.add("titulo-hover-center"));

    document
        .querySelectorAll("#ExperienciaLaboral p.h4")
        .forEach((t) => t.classList.add("titulo-hover-left"));
});
