/* ==========================================================================
   MANJUSHA DESIGNS — CORE APPLICATION LOGIC (REFINED)
   Senior Product Design portfolio controller with 4-tier skills & clean interactions.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Render Skills Categories ---
  renderCategorizedSkills();

  // --- 2. Floating Navbar Scroll Behavior ---
  const navbar = document.getElementById('mainNavbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.soundEngine?.playSwoosh();
  });

  // --- 3. Sound Toggle Button ---
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const soundIcon = document.getElementById('soundIcon');

  function updateSoundIcon(isMuted) {
    if (!soundIcon) return;
    soundIcon.textContent = isMuted ? '🔇' : '🔊';
  }

  if (soundToggleBtn && window.soundEngine) {
    updateSoundIcon(window.soundEngine.muted);
    soundToggleBtn.addEventListener('click', () => {
      const isUnmuted = window.soundEngine.toggleMute();
      updateSoundIcon(!isUnmuted);
      if (isUnmuted) {
        window.soundEngine.playPop(520);
      }
    });
  }

  // --- 4. Hero Controlled Parallax (No text collision) ---
  const heroSection = document.getElementById('hero');
  const floatingLayers = document.querySelectorAll('.hero-visual-canvas .floating-layer');

  if (heroSection && window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const moveX = (clientX - centerX) / centerX;
      const moveY = (clientY - centerY) / centerY;

      floatingLayers.forEach((layer) => {
        const speed = parseFloat(layer.getAttribute('data-speed') || '10');
        const rotate = parseFloat(layer.getAttribute('data-rotate') || '0');
        const x = moveX * speed;
        const y = moveY * speed;
        layer.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`;
      });
    });
  }

  // --- 5. Magnetic Buttons Physics ---
  const magneticButtons = document.querySelectorAll('.magnetic-btn');
  if (window.matchMedia('(pointer: fine)').matches) {
    magneticButtons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${x * 0.22}px, ${y * 0.22}px, 0) scale(1.03)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = `translate3d(0, 0, 0) scale(1)`;
      });
    });
  }

  // --- 6. Resume Modal ---
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtns = document.querySelectorAll('[data-open-resume]');
  const closeResumeBtn = document.getElementById('closeResumeBtn');

  openResumeBtns.forEach((b) => {
    b.addEventListener('click', (e) => {
      e.preventDefault();
      resumeModal?.classList.add('active');
      document.body.style.overflow = 'hidden';
      window.soundEngine?.playChime('high');
    });
  });

  closeResumeBtn?.addEventListener('click', () => {
    resumeModal?.classList.remove('active');
    document.body.style.overflow = '';
    window.soundEngine?.playPop(400);
  });

  resumeModal?.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
      resumeModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // --- 7. Contact Form Interactive Handler ---
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccessMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const sendBtn = contactForm.querySelector('button[type="submit"]');
      if (sendBtn) sendBtn.textContent = 'SENDING... 🚀';

      setTimeout(() => {
        contactForm.style.display = 'none';
        if (formSuccess) formSuccess.style.display = 'block';
        window.soundEngine?.playChime('high');
      }, 800);
    });
  }

  // Copy Email Helper
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('manjushareddy.design@gmail.com');
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'COPIED TO CLIPBOARD! ✨';
      window.soundEngine?.playChime('high');
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2500);
    });
  }
});

// Helper: Render Categorized 4-Bucket Skills
function renderCategorizedSkills() {
  const container = document.getElementById('skillsCategorizedGrid');
  if (!container) return;

  const data = PORTFOLIO_DATA.skillsCategorized;

  container.innerHTML = `
    <div class="skill-category-card">
      <h4 class="skill-category-title">UX / Product</h4>
      <div class="skill-tags-group">
        ${data.uxProduct.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>

    <div class="skill-category-card">
      <h4 class="skill-category-title">UI / Visual</h4>
      <div class="skill-tags-group">
        ${data.uiVisual.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>

    <div class="skill-category-card">
      <h4 class="skill-category-title">Tools</h4>
      <div class="skill-tags-group">
        ${data.tools.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>

    <div class="skill-category-card">
      <h4 class="skill-category-title">Technical</h4>
      <div class="skill-tags-group">
        ${data.technical.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
  `;
}
