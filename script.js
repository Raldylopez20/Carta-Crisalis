document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope-wrapper');
    const container = document.querySelector('.container');
    const card = document.getElementById('card');
    const resetBtn = document.getElementById('reset-btn');
    const confettiCanvas = document.getElementById('confetti');
    const instructionText = document.querySelector('.instruction-text');

    // Confetti logic
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#000000', '#222222', '#ffec00', '#666666']; // Batman colors

    function createConfetti() {
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * confettiCanvas.width,
                y: Math.random() * confettiCanvas.height - confettiCanvas.height,
                r: Math.random() * 6 + 2,
                d: Math.random() * 10 + 10, // density
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.floor(Math.random() * 10) - 10,
                tiltAngleIncremental: Math.random() * 0.07 + 0.05,
                tiltAngle: 0
            });
        }
    }

    function drawConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            ctx.stroke();
        }

        updateConfetti();
    }

    function updateConfetti() {
        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.tilt = Math.sin(p.tiltAngle) * 15;

            // If particle passes bottom of screen, recycle it
            if (p.y > confettiCanvas.height) {
                p.x = Math.random() * confettiCanvas.width;
                p.y = -20;
                p.tilt = Math.floor(Math.random() * 10) - 10;
            }
        }
    }

    let animationId;
    function startConfetti() {
        createConfetti();
        function loop() {
            drawConfetti();
            animationId = requestAnimationFrame(loop);
        }
        loop();
    }

    function stopConfetti() {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        particles = [];
    }

    // Envelope Interaction
    envelope.addEventListener('click', () => {
        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
            instructionText.classList.add('hidden'); // Hide instructions immediately

            // Play confetti
            startConfetti();

            // Show card after envelope animation
            setTimeout(() => {
                container.classList.add('card-active');
                card.classList.remove('hidden');

                // Small delay for the pop animation
                setTimeout(() => {
                    envelope.style.display = 'none'; // Completely hide envelope so it doesn't block
                    card.classList.add('visible');
                }, 500);

            }, 2000); // Increased wait time to 2 seconds
        }
    });

    resetBtn.addEventListener('click', () => {
        // Reset state (simple reload for now, or cleaner logic)
        location.reload();
    });

    window.addEventListener('resize', () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    });
});
