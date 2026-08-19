/* ==========================================================================
   MANJUSHA DESIGNS — EDITORIAL CASE STUDY MODAL ENGINE (REFINED)
   Clean Product Design storytelling with Design Decisions & sticky Table of Contents.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('caseStudyModal');
  const modalBody = document.getElementById('caseStudyModalContent');
  const closeBtn = document.getElementById('caseStudyCloseBtn');

  if (!modal || !modalBody) return;

  function openCaseStudy(projectId) {
    const project = PORTFOLIO_DATA.selectedWork.find((p) => p.id === projectId);
    if (!project || !project.caseStudy) return;

    const cs = project.caseStudy;

    const html = `
      <div class="cs-hero-banner">
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem;">
          ${project.tags.map(tag => `<span class="cs-tag">${tag}</span>`).join('')}
        </div>
        <h2 class="cs-title">${project.title}</h2>
        <p class="cs-subtitle">${project.subtitle}</p>

        <div class="cs-metadata-grid">
          <div class="cs-meta-item">
            <strong>Role</strong>
            <span>${cs.overview.role}</span>
          </div>
          <div class="cs-meta-item">
            <strong>Timeline</strong>
            <span>${cs.overview.timeline}</span>
          </div>
          <div class="cs-meta-item">
            <strong>Tools</strong>
            <span>${cs.overview.tools}</span>
          </div>
        </div>
      </div>

      <div class="cs-editorial-layout">
        <aside class="cs-sidebar">
          <div class="cs-toc-title">Case Study</div>
          <ul class="cs-toc-list">
            <li><a href="#cs-problem" class="cs-toc-link active">The Problem</a></li>
            <li><a href="#cs-users" class="cs-toc-link">Target Users</a></li>
            <li><a href="#cs-research" class="cs-toc-link">Research & Insights</a></li>
            <li><a href="#cs-definition" class="cs-toc-link">Problem Definition</a></li>
            <li><a href="#cs-ia-flow" class="cs-toc-link">IA & User Flow</a></li>
            <li><a href="#cs-decisions" class="cs-toc-link">Key Design Decisions</a></li>
            <li><a href="#cs-highfi" class="cs-toc-link">High-Fidelity UI</a></li>
            <li><a href="#cs-testing" class="cs-toc-link">Testing & Validation</a></li>
            <li><a href="#cs-solution" class="cs-toc-link">Final Solution</a></li>
            <li><a href="#cs-learnings" class="cs-toc-link">Learnings</a></li>
          </ul>
        </aside>

        <div class="cs-content-body">
          <!-- 01 The Problem -->
          <section id="cs-problem" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">01 / CONTEXT & CHALLENGE</span>
              <h3 class="cs-section-heading">The Problem</h3>
            </div>
            <p class="cs-paragraph">${cs.problem}</p>
          </section>

          <!-- 02 Users -->
          <section id="cs-users" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">02 / AUDIENCE</span>
              <h3 class="cs-section-heading">Who Experiences This?</h3>
            </div>
            <div class="cs-callout">
              <strong>Target Users:</strong> ${cs.users}
            </div>
          </section>

          <!-- 03 Research & Insights -->
          <section id="cs-research" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">03 / DISCOVERY</span>
              <h3 class="cs-section-heading">Research & Key Insights</h3>
            </div>
            <p class="cs-paragraph">${cs.research}</p>
            <div style="background: #faf7f2; border: var(--border-ink); border-radius: var(--radius-md); padding: 1.5rem 2rem; margin-top: 1.5rem; box-shadow: var(--shadow-sticker);">
              <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 0.75rem;">What Was Learned:</h4>
              <ul style="padding-left: 1.25rem; line-height: 1.7; color: var(--text-secondary);">
                ${cs.insights.map(insight => `<li><strong>${insight}</strong></li>`).join('')}
              </ul>
            </div>
          </section>

          <!-- 04 Problem Definition & Goals -->
          <section id="cs-definition" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">04 / STRATEGY</span>
              <h3 class="cs-section-heading">Problem Definition & Goals</h3>
            </div>
            <div class="cs-callout" style="border-left-color: var(--color-cobalt);">
              <strong style="color: var(--color-cobalt); font-size: 1.1rem;">How Might We:</strong>
              <p style="margin-top: 0.35rem; font-size: 1.05rem;">${cs.problemDefinition}</p>
            </div>

            <div style="margin-top: 1.5rem;">
              <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 0.5rem;">Project Goals:</h4>
              <ul style="padding-left: 1.25rem; line-height: 1.7; color: var(--text-secondary);">
                ${cs.goals.map(g => `<li>${g}</li>`).join('')}
              </ul>
            </div>
          </section>

          <!-- 05 IA & User Flow -->
          <section id="cs-ia-flow" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">05 / STRUCTURE</span>
              <h3 class="cs-section-heading">Information Architecture & Flow</h3>
            </div>
            <p class="cs-paragraph">${cs.ia}</p>
            <div class="cs-diagram-box">
              <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Optimized User Flow</span>
              <p style="margin-top: 0.5rem; font-family: var(--font-mono); font-size: 0.9rem; font-weight: 700; color: var(--color-purple);">${cs.userFlow}</p>
            </div>
            <p class="cs-paragraph">${cs.wireframes}</p>
          </section>

          <!-- 06 Design Decisions (Problem -> Decision -> Why) -->
          <section id="cs-decisions" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">06 / PRODUCT THINKING</span>
              <h3 class="cs-section-heading">Key Design Decisions</h3>
            </div>
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
              ${cs.designDecisions.map((d, i) => `
                <div style="background: white; border: var(--border-ink); border-radius: var(--radius-md); padding: 1.75rem; box-shadow: var(--shadow-sticker);">
                  <span class="sticker purple" style="font-size: 0.7rem; margin-bottom: 0.75rem;">DECISION 0${i + 1}</span>
                  <div style="margin-bottom: 0.5rem;"><strong style="color: var(--color-coral);">Problem:</strong> <span style="color: var(--text-secondary); font-size: 0.95rem;">${d.problem}</span></div>
                  <div style="margin-bottom: 0.5rem;"><strong style="color: var(--color-purple);">Design Decision:</strong> <span style="color: var(--text-primary); font-size: 0.95rem; font-weight: 700;">${d.decision}</span></div>
                  <div><strong style="color: var(--color-green);">Why It Matters:</strong> <span style="color: var(--text-secondary); font-size: 0.95rem;">${d.why}</span></div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- 07 High-Fidelity UI -->
          <section id="cs-highfi" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">07 / VISUAL DESIGN</span>
              <h3 class="cs-section-heading">High-Fidelity Interface</h3>
            </div>
            <img src="${project.image}" alt="${project.title} Interface Showcase" class="cs-image-showcase" />
            <p class="cs-paragraph">${cs.highFidelity}</p>
          </section>

          <!-- 08 Testing & Validation -->
          <section id="cs-testing" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">08 / VALIDATION</span>
              <h3 class="cs-section-heading">Testing & Feedback</h3>
            </div>
            <p class="cs-paragraph">${cs.testing}</p>
          </section>

          <!-- 09 Final Solution -->
          <section id="cs-solution" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">09 / OUTCOME</span>
              <h3 class="cs-section-heading">Final Solution</h3>
            </div>
            <p class="cs-paragraph">${cs.finalSolution}</p>
          </section>

          <!-- 10 Learnings -->
          <section id="cs-learnings" class="cs-section-block">
            <div class="cs-section-header">
              <span class="cs-section-num">10 / RETROSPECTIVE</span>
              <h3 class="cs-section-heading">What I Learned</h3>
            </div>
            <p class="cs-paragraph">${cs.learnings}</p>
          </section>
        </div>
      </div>
    `;

    modalBody.innerHTML = html;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    window.soundEngine?.playSwoosh();

    // Bind sidebar smooth scrolling
    const tocLinks = modalBody.querySelectorAll('.cs-toc-link');
    tocLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = modalBody.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
          tocLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    });
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    window.soundEngine?.playPop(380);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-case-study]');
    if (btn) {
      e.preventDefault();
      const id = btn.getAttribute('data-case-study');
      openCaseStudy(id);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});
