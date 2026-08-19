/* ==========================================================================
   MANJUSHA DESIGNS — BEFORE / AFTER INTERACTIVE DRAG SLIDER
   Smooth mouse and touch draggable slider using clip-path for pixel-perfect comparison.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('beforeAfterSlider');
  if (!container) return;

  const beforeLayer = container.querySelector('.slider-layer-before');
  const handleLine = container.querySelector('.slider-handle-line');
  let isDragging = false;

  function updateSlider(clientX) {
    const rect = container.getBoundingClientRect();
    let x = clientX - rect.left;
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;
    container.style.setProperty('--clip-pos', `${percentage}%`);
    if (handleLine) {
      handleLine.style.left = `${percentage}%`;
    }
  }

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSlider(e.clientX);
    window.soundEngine?.playPop(480);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Support
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    if (e.touches[0]) updateSlider(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    if (e.touches[0]) updateSlider(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Default initial split position
  container.style.setProperty('--clip-pos', '50%');
});
