/* ==========================================================================
   MANJUSHA DESIGNS — INTERACTIVE COLOR PALETTE & MOOD ENGINE
   Dynamically shifts theme moods and glows based on swatch hover/clicks.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const swatches = document.querySelectorAll('.palette-swatch');
  const moodIndicator = document.getElementById('paletteMoodIndicator');

  const moodMap = {
    cobalt: { label: 'CURIOUS', mood: 'cobalt' },
    purple: { label: 'CREATIVE', mood: 'lavender' },
    pink: { label: 'CHAOTIC', mood: 'peach' },
    green: { label: 'DETAIL-OBSESSED', mood: 'mint' },
    orange: { label: 'EXPERIMENTAL', mood: 'butter' }
  };

  swatches.forEach((swatch) => {
    const moodKey = swatch.getAttribute('data-mood-key');
    const data = moodMap[moodKey];

    if (!data) return;

    swatch.addEventListener('mouseenter', () => {
      if (moodIndicator) {
        moodIndicator.textContent = data.label;
      }
      window.soundEngine?.playPop(580);
    });

    swatch.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      swatch.classList.add('active');

      document.body.setAttribute('data-mood', data.mood);
      if (moodIndicator) {
        moodIndicator.textContent = `★ ${data.label}`;
      }
      window.soundEngine?.playChime('high');
    });
  });

  const widget = document.querySelector('.hero-palette-widget');
  if (widget) {
    widget.addEventListener('mouseleave', () => {
      const activeSwatch = document.querySelector('.palette-swatch.active');
      if (activeSwatch && moodIndicator) {
        const activeKey = activeSwatch.getAttribute('data-mood-key');
        moodIndicator.textContent = moodMap[activeKey]?.label || 'CREATIVE';
      }
    });
  }
});
