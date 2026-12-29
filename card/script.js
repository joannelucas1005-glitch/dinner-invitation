// ======================================
// CHINESE NEW YEAR INVITATION ANIMATION
// ======================================

// ENVELOPE AND INVITATION

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

let isOpen = false;
let flowerInterval = null;
let openTimer = null;
let closeTimer = null;

// ======================================
// SAKURA FLOWER ANIMATION
// ======================================

function createFlower() {

    const flower = document.createElement("div");

    flower.classList.add("sakura");
    flower.textContent = "🌸";

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize =
        (Math.random() * 15 + 15) + "px";

    flower.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    document.body.appendChild(flower);

    flower.addEventListener("animationend", () => {
        flower.remove();
    });
}

function startFlowers() {

    stopFlowers();

    flowerInterval = setInterval(() => {
        createFlower();
    }, 300);
}

function stopFlowers() {

    clearInterval(flowerInterval);
    flowerInterval = null;

    document.querySelectorAll(".sakura").forEach(flower => {
        flower.remove();
    });
}

// ======================================
// OPEN AND CLOSE ENVELOPE
// ======================================

function toggleEnvelope() {

    clearTimeout(openTimer);
    clearTimeout(closeTimer);

    if (!isOpen) {

        isOpen = true;

        envelope.classList.add("open");

        openBtn.textContent = "Close Invitation 🧧";

        // Show large invitation after envelope opens

        openTimer = setTimeout(() => {

            document.body.classList.add("show-card");
            envelope.classList.add("show-full-card");

            startFlowers();

        }, 1000);

    } else {

        isOpen = false;

        stopFlowers();

        document.body.classList.remove("show-card");
        envelope.classList.remove("show-full-card");

        closeTimer = setTimeout(() => {
            envelope.classList.remove("open");
        }, 500);

        openBtn.textContent = "Open Invitation 🧧";
    }
}

openBtn.addEventListener("click", toggleEnvelope);

// ======================================
// LUXURY FIREWORKS ANIMATION
// ======================================

const fireworksCanvas = document.getElementById("fireworks");
const fireworksCtx = fireworksCanvas.getContext("2d");

let fireworksParticles = [];

// Resize fireworks canvas

function resizeFireworks() {

    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
}

resizeFireworks();

window.addEventListener("resize", resizeFireworks);

// Fireworks colors matching invitation theme

const fireworkColors = [
    "#FFD700", // Bright gold
    "#FFE4A3", // Champagne gold
    "#FFF5D6", // Warm ivory
    "#F4A6A6", // Soft pink
    "#E8B85C"  // Antique gold
];

// Create fireworks

function createFirework() {

    if (isOpen) return;

    const x = fireworksCanvas.width *
        (0.1 + Math.random() * 0.8);

    const y = fireworksCanvas.height *
        (0.1 + Math.random() * 0.55);

    const color = fireworkColors[
        Math.floor(Math.random() * fireworkColors.length)
    ];

    const count = 150;

    for (let i = 0; i < count; i++) {

        const angle = (Math.PI * 2 * i) / count;

        const speed = Math.random() * 4 + 3;

        fireworksParticles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 110,
            maxLife: 110,
            color: color,
            size: Math.random() * 2 + 1.5
        });
    }
}

// Animate fireworks

function animateFireworks() {

    fireworksCtx.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );

    fireworksParticles.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.015;

        p.vx *= 0.985;
        p.vy *= 0.985;

        p.life--;

        const alpha = Math.max(
            0,
            p.life / p.maxLife
        );

        fireworksCtx.globalAlpha = alpha;
        fireworksCtx.fillStyle = p.color;

        fireworksCtx.shadowBlur = 18;
        fireworksCtx.shadowColor = p.color;

        fireworksCtx.beginPath();

        fireworksCtx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        fireworksCtx.fill();
    });

    fireworksCtx.globalAlpha = 1;
    fireworksCtx.shadowBlur = 0;

    fireworksParticles = fireworksParticles.filter(
        p => p.life > 0
    );

    requestAnimationFrame(animateFireworks);
}

// Start fireworks every 700ms

setInterval(createFirework, 700);

createFirework();
animateFireworks();