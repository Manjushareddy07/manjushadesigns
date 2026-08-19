/* ==========================================================================
   MANJUSHA DESIGNS — "FROM CHAOS -> CLARITY" PROCESS ENGINE
   Interactive 7-stage roadmap with animated deliverables feedback.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('processStepsContainer');
  const detailsBox = document.getElementById('processDetailsBox');

  if (!container || !detailsBox) return;

  function renderProcessDetails(step) {
    detailsBox.innerHTML = `
      <div style="background: white; border: var(--border-ink); border-radius: var(--radius-lg); padding: 2rem 2.5rem; box-shadow: var(--shadow-sticker-lg); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem;">
        <div style="display: flex; align-items: center; gap: 1.5rem;">
          <div style="font-size: 2.8rem; background: var(--bg-soft-lavender); width: 72px; height: 72px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: var(--border-ink);">${step.icon}</div>
          <div>
            <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 800; color: var(--color-purple); text-transform: uppercase;">STAGE ${step.num} / 07</span>
            <h4 style="font-family: var(--font-display); font-size: 1.7rem; font-weight: 900; margin: 0.2rem 0;">${step.name}</h4>
            <p style="font-size: 1rem; color: var(--text-secondary); max-width: 600px;">${step.summary}</p>
          </div>
        </div>
        <div style="background: var(--bg-cream); padding: 1rem 1.5rem; border-radius: var(--radius-md); border: 1px dashed rgba(24,21,35,0.2);">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 0.25rem;">Key Deliverables</span>
          <strong style="font-family: var(--font-display); font-size: 0.95rem; color: var(--text-primary);">${step.deliverables}</strong>
        </div>
      </div>
    `;
  }

  // Initial render with step 1
  if (PORTFOLIO_DATA.designProcess[0]) {
    renderProcessDetails(PORTFOLIO_DATA.designProcess[0]);
  }

  const nodes = container.querySelectorAll('.process-step-node');
  nodes.forEach((node, index) => {
    node.addEventListener('click', () => {
      nodes.forEach((n) => n.classList.remove('active'));
      node.classList.add('active');

      const step = PORTFOLIO_DATA.designProcess[index];
      if (step) {
        renderProcessDetails(step);
        window.soundEngine?.playPop(560);
      }
    });
  });
});
