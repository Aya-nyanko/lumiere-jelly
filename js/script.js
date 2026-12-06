/* =========================
   Loading Animation
========================= */

window.addEventListener("load", () => {

    const loading =
        document.getElementById("loading");

    setTimeout(() => {

        loading.style.opacity = "0";

        loading.style.transition =
            "opacity .75s ease";

        setTimeout(() => {

            loading.style.display = "none";

        }, 750);

    }, 750);

});


/* =========================
   Hero Slider
========================= */

const slides =
    document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach((slide) => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

if (slides.length > 0) {

    setInterval(nextSlide, 5000);

}


/* =========================
   Scroll Reveal
========================= */

const reveals =
    document.querySelectorAll(".reveal");

function revealElements() {

    reveals.forEach((element) => {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop <
            windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

const homeHero = document.querySelector(".home-page .hero");
const reducedHeroMotion = matchMedia("(prefers-reduced-motion: reduce)");
let lastHeroTint = 0;

function updateHeroTint() {
    if (!homeHero) return;

    const progress = Math.min(1, Math.max(0, window.scrollY) / 110);
    const tint = reducedHeroMotion.matches ? 0 : progress * .25;

    if (tint !== lastHeroTint) {
        homeHero.style.setProperty("--hero-scroll-tint", tint);
        lastHeroTint = tint;
    }
}

window.addEventListener("scroll", () => {
    revealElements();
    updateHeroTint();
}, { passive: true });

if (homeHero) reducedHeroMotion.addEventListener("change", updateHeroTint);
revealElements();
updateHeroTint();


/* =========================
   Card Hover Effect
========================= */

const cards =
    document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transition =
                "0.4s";

            card.style.transform =
                "translateY(-10px) scale(1.03)";

        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0) scale(1)";
        }
    );

});
/* =========================
   Crystal Particles
========================= */

const particles = document.getElementById("particles");
const drift = particles?.querySelector(".particle-drift");

if (particles) {
    const stars = document.createDocumentFragment();

    for (let index = 0; index < 50; index++) {
        const sparkle = document.createElement("span");
        sparkle.className = "sparkle";
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.animationDelay = Math.random() * 12 + "s";
        sparkle.style.animationDuration = 8 + Math.random() * 8 + "s";
        stars.appendChild(sparkle);
    }

    (drift || particles).appendChild(stars);
}

/* =========================
   HOME lighting
========================= */

const homeContent = document.querySelector(".home-content");

if (homeContent && drift) {
    const light = homeContent.querySelector(".home-cursor-light");
    const mouseEffects = matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let pointerFrame = 0;
    let mouseX = 0;
    let mouseY = 0;
    let lightOnContent = false;

    function updateLighting() {
        pointerFrame = 0;
        const bounds = lightOnContent ? homeContent.getBoundingClientRect() : null;
        const driftX = (mouseX / window.innerWidth - .5) * 44;
        const driftY = (mouseY / window.innerHeight - .5) * 30;
        drift.style.transform = `translate3d(${driftX}px, ${driftY}px, 0)`;

        if (bounds) {
            light.style.setProperty("--light-x", `${mouseX - bounds.left}px`);
            light.style.setProperty("--light-y", `${mouseY - bounds.top}px`);
        }

        light.classList.toggle("is-lit", lightOnContent);
    }

    function followPointer(event) {
        if (event.pointerType !== "mouse" || document.hidden) return;
        mouseX = event.clientX;
        mouseY = event.clientY;
        lightOnContent = homeContent.contains(event.target);
        if (!pointerFrame) pointerFrame = requestAnimationFrame(updateLighting);
    }

    function resetLighting() {
        if (pointerFrame) cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
        drift.style.removeProperty("transform");
        light.classList.remove("is-lit");
    }

    function syncLighting() {
        if (mouseEffects.matches && !document.hidden) {
            document.addEventListener("pointermove", followPointer, { passive: true });
        } else {
            document.removeEventListener("pointermove", followPointer);
            resetLighting();
        }

        document.body.classList.toggle("home-effects-paused", document.hidden);
    }

    mouseEffects.addEventListener("change", syncLighting);
    document.addEventListener("visibilitychange", syncLighting);
    document.documentElement.addEventListener("pointerleave", resetLighting);
    window.addEventListener("blur", resetLighting);
    syncLighting();

    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            entry.target.classList.toggle("home-effects-in-view", entry.isIntersecting);
        }
    });

    for (const section of homeContent.querySelectorAll("section.reveal")) {
        observer.observe(section);
    }
}

window.addEventListener("load", () => {

    const title =
        document.getElementById("hero-title");

    setTimeout(() => {

        title.style.transition =
            "2s";

        title.style.opacity =
            "1";

        title.style.transform =
            "translateY(0)";

    }, 1000);

});
window.addEventListener("load",()=>{

    const lines =
        document.querySelectorAll(
            "#hero-title .line"
        );

    let totalDelay = 0;

    lines.forEach((line,lineIndex)=>{

        const text = line.textContent;

        line.textContent = "";

        [...text].forEach((char,index)=>{

            const span =
                document.createElement("span");

            span.classList.add("char");

            span.textContent = char;

            const delay =
                (lineIndex * 2) +
                (index * 0.12);

            span.style.animationDelay =
                delay + "s";

            totalDelay = delay;

            line.appendChild(span);

        });

    });

    setTimeout(()=>{

        document
            .querySelector(".gold-line")
            .classList.add("active");

    }, (totalDelay + 1) * 1000);

});
/* =========================
   Hero Description Animation
========================= */

window.addEventListener("load",()=>{

    const lines =
        document.querySelectorAll(
            "#hero-description .desc-line"
        );

    let totalDelay = 4;

    lines.forEach((line,lineIndex)=>{

        const text =
            line.textContent;

        line.textContent = "";

        [...text].forEach((char,index)=>{

            const span =
                document.createElement("span");

            span.classList.add("desc-char");

            span.textContent = char;

            const delay =
                totalDelay +
                (lineIndex * 1.5) +
                (index * 0.05);

            span.style.animationDelay =
                delay + "s";

            line.appendChild(span);

        });

    });

    setTimeout(()=>{

        document
            .querySelector(".crystal-divider")
            .classList.add("active");

    }, 8000);

});
