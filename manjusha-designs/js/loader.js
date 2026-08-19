/* ==========================================================================
   MANJUSHA DESIGNS — ANIMATED BRAND LOADER
   Interactive paint stroke wipe, MD monogram morph, percentage counter.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loaderOverlay');
  const counter = document.getElementById('loaderCounter');
  const bar = document.getElementById('loaderBarFill');

  if (!loader || !counter || !bar) return;

  const steps = [
    { pct: 0, text: '00', delay: 100 },
    { pct: 25, text: '25', delay: 350 },
    { pct: 50, text: '50', delay: 650 },
    { pct: 75, text: '75', delay: 950 },
    { pct: 100, text: '100', delay: 1250 }
  ];

  steps.forEach((step) => {
    setTimeout(() => {
      counter.textContent = step.text;
      bar.style.width = `${step.pct}%`;
      if (step.pct === 100) {
        window.soundEngine?.playChime('high');
        setTimeout(() => {
          loader.classList.add('hidden');
          // Trigger hero animations
          document.body.classList.add('page-loaded');
        }, 350);
      }
    }, step.delay);
  });
});
