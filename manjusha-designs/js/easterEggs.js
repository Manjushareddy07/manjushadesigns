/* ==========================================================================
   MANJUSHA DESIGNS — EASTER EGGS & DELIGHTFUL SNACKBARS
   Charming easter eggs and bottom-scroll confetti celebration.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('easterEggToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.soundEngine?.playPop(680);

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // Hover triggers
  document.querySelectorAll('[data-easter-egg]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      const msg = el.getAttribute('data-easter-egg');
      showToast(msg);
    });
  });

  // Bottom scroll detector
  let reachedBottom = false;
  window.addEventListener('scroll', () => {
    if (reachedBottom) return;
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.documentElement.scrollHeight - 60;

    if (scrollPosition >= threshold) {
      reachedBottom = true;
      showToast("You actually scrolled all the way here 👀✨");
      window.soundEngine?.playChime('high');
      triggerConfetti();
    }
  });

  // Confetti micro-burst effect on canvas
  function triggerConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9998';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#7928ca', '#0055ff', '#ff4d4f', '#ff7a00', '#ff2e93', '#10b981'];
    const particles = Array.from({ length: 70 }).map(() => ({
      x: window.innerWidth * (0.3 + Math.random() * 0.4),
      y: window.innerHeight - 50,
      vx: (Math.random() - 0.5) * 12,
      vy: -(Math.random() * 14 + 10),
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rSpeed: (Math.random() - 0.5) * 10
    }));

    let frame = 0;
    function animateConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45; // gravity
        p.rotation += p.rSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      frame++;
      if (frame < 120) {
        requestAnimationFrame(animateConfetti);
      } else {
        canvas.remove();
      }
    }
    animateConfetti();
  }
});
