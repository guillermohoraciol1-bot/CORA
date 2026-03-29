const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Corazón matemático
function heart(t) {
    return {
        x: 16 * Math.pow(Math.sin(t), 3),
        y: -(13 * Math.cos(t) - 5 * Math.cos(2*t)
            - 2 * Math.cos(3*t) - Math.cos(4*t))
    };
}

// Partículas del corazón
let particles = [];
function createParticles() {
    for (let i = 0; i < 1000; i++) {
        let t = Math.random() * Math.PI * 2;
        let h = heart(t);

        particles.push({
            baseX: h.x,
            baseY: h.y,
            size: Math.random() * 8 + 4, // corazones más grandes
            alpha: 0,
            offset: Math.random() * 2,
            show: false
        });
    }
}
createParticles();

// Partículas de fondo
let backgroundParticles = [];
for (let i = 0; i < 140; i++) {
    backgroundParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5,
        speed: Math.random() * 0.35 + 0.05
    });
}

// Corazones flotantes
let floatingHearts = [];

let appearProgress = 0; // controla aparición

// Texto animado
let textElement = document.getElementById('text');
let fullText = "Eres lo mejor que me pasó ❤️";
let index = 0;

function typeText() {
    if (index < fullText.length) {
        textElement.textContent += fullText[index];
        index++;
        setTimeout(typeText, 120);
    }
}

setTimeout(() => {
    textElement.style.opacity = 1;
    typeText();
}, 1500);

// Animación principal
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fondo
    backgroundParticles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.2)";
        ctx.fill();

        p.y -= p.speed;
        if (p.y < 0) p.y = canvas.height;
    });

    if (appearProgress < 1) {
        appearProgress += 0.006; // aparición más lenta y dramática
    }

    let baseScale = 16 * appearProgress;
    let scale = baseScale + Math.sin(time * 0.6) * 2.5;

    let visibleCount = Math.floor(appearProgress * particles.length);

    particles.forEach((p, i) => {
        if (i > visibleCount) return;

        let x = canvas.width / 2 + p.baseX * scale;
        let y = canvas.height / 2 + p.baseY * scale;

        let hue = (time * 8 + p.offset * 60) % 360;

        ctx.font = `${p.size * 1.1}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (!p.show) {
            p.show = true;
            p.alpha = 0;
        }

        p.alpha += 0.014;
        if (p.alpha > 1) p.alpha = 1;

        ctx.fillStyle = `hsla(${hue}, 90%, 70%, ${p.alpha})`;
        ctx.fillText('❤️', x, y);
    });

    // Corazones flotantes
    floatingHearts.forEach((h, i) => {
        ctx.font = `${h.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgba(255, 100, 150, ${h.alpha})`;
        ctx.fillText("💖", h.x, h.y);

        h.y -= 0.75;
        h.alpha -= 0.01;

        if (h.alpha <= 0) floatingHearts.splice(i, 1);
    });

    // Crear nuevos
    if (Math.random() < 0.03 * appearProgress) {
        floatingHearts.push({
            x: Math.random() * canvas.width,
            y: canvas.height,
            size: Math.random() * 20 + 10,
            alpha: 1
        });
    }

    time += 0.03;
    requestAnimationFrame(animate);
}

animate();

// Interacción clic
document.addEventListener("click", () => {
    floatingHearts.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        size: 30,
        alpha: 1
    });
});

