/**
 * Simple Confetti Utility
 * Creates a canvas overlay and draws falling confetti particles.
 */
const Confetti = (() => {
    let canvas;
    let ctx;
    let particles = [];
    let animationId;
    
    const colors = ['#ff6b81', '#ff4757', '#7bed9f', '#70a1ff', '#ffa502'];

    function init() {
        if (canvas) return;
        canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '999';
        document.body.appendChild(canvas);
        ctx = canvas.getContext('2d');
        resize();
        window.addEventListener('resize', resize);
    }

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles(count = 100) {
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 5 - 2
            });
        }
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, index) => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            // Reset if out of view
            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });

        animationId = requestAnimationFrame(update);
    }

    function start() {
        init();
        createParticles(150);
        update();
        
        // Auto stop after 5 seconds to save resources
        setTimeout(stop, 5000);
    }

    function stop() {
        cancelAnimationFrame(animationId);
        if(canvas) {
            canvas.remove();
            canvas = null;
        }
        particles = [];
    }

    return { start, stop };
})();
