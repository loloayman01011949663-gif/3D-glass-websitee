/* ============================
   PARALLAX EFFECT (Hero Image)
=============================== */
document.addEventListener("mousemove", (e) => {
    const heroImg = document.querySelector(".hero-art img");
    let x = (window.innerWidth / 2 - e.clientX) / 40;
    let y = (window.innerHeight / 2 - e.clientY) / 40;

    heroImg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
});


/* ============================
   FLOAT ANIMATION (Hero Image)
=============================== */
setInterval(() => {
    const heroImg = document.querySelector(".hero-art img");
    heroImg.animate(
        [
            { transform: "translateY(0px)" },
            { transform: "translateY(-10px)" },
            { transform: "translateY(0px)" }
        ],
        {
            duration: 4000,
            easing: "ease-in-out"
        }
    );
}, 4000);


/* ============================
   LOGO LIGHT SHIMMER
=============================== */
setInterval(() => {
    const logo = document.querySelector(".logo .ai");

    logo.animate(
        [
            { opacity: 1, filter: "brightness(1)" },
            { opacity: 1, filter: "brightness(2)" },
            { opacity: 1, filter: "brightness(1)" }
        ],
        {
            duration: 2500,
            easing: "ease-in-out"
        }
    );
}, 3000);


/* ============================
   SCROLL REVEAL ANIMATION
=============================== */
const revealElements = document.querySelectorAll(".hero-text, .card, .hero-art");

function revealOnScroll() {
    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 80) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.transition = "1s ease";
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

// Set initial hidden state
revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
});


/* ============================
   CARD HOVER 3D ANIMATION
=============================== */
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 20).toFixed(2);
        const rotateY = ((centerX - x) / 20).toFixed(2);

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
});


/* ============================
   BUTTON GLOW ON HOVER
=============================== */
const discoverBtn = document.querySelector(".discover");

discoverBtn.addEventListener("mouseenter", () => {
    discoverBtn.style.boxShadow = "0 0 25px #34f1ff, 0 0 40px #ff8ac7";
    discoverBtn.style.transition = "0.3s ease";
});

discoverBtn.addEventListener("mouseleave", () => {
    discoverBtn.style.boxShadow = "none";
});


/* ============================
   MOUSE FOLLOW LIGHT EFFECT
=============================== */
const body = document.body;

const light = document.createElement("div");
light.style.position = "fixed";
light.style.width = "250px";
light.style.height = "250px";
light.style.borderRadius = "50%";
light.style.background = "radial-gradient(circle, rgba(255,255,255,0.25), rgba(255,0,150,0))";
light.style.pointerEvents = "none";
light.style.zIndex = "1";
light.style.filter = "blur(40px)";
body.appendChild(light);

document.addEventListener("mousemove", (e) => {
    light.style.left = `${e.clientX - 125}px`;
    light.style.top = `${e.clientY - 125}px`;
});
