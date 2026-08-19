/* ==========================================================================
   MANJUSHA DESIGNS — PLAYGROUND & LIGHTBOX ENGINE (REFINED)
   Renders dynamic playground items with concise 1-2 line descriptions and filters.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const playgroundGrid = document.getElementById('playgroundGrid');
  const filterBtns = document.querySelectorAll('.playground-tab-btn');

  function renderPlayground(filter = 'all') {
    if (!playgroundGrid) return;

    const items = PORTFOLIO_DATA.playground.filter((item) => {
      if (filter === 'all') return true;
      return item.category.toLowerCase() === filter.toLowerCase();
    });

    playgroundGrid.innerHTML = items.map((item) => `
      <div class="playground-item-card" data-artwork-id="${item.id}" data-cursor="art">
        <div class="playground-img-wrap">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="playground-badge">${item.badge}</span>
        </div>
        <div class="playground-item-body">
          <span class="playground-type">${item.type}</span>
          <h4 class="playground-title">${item.title}</h4>
          <p class="playground-desc">${item.desc}</p>
        </div>
      </div>
    `).join('');

    bindLightboxEvents();
  }

  // Filter Buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-category');
      renderPlayground(category);
      window.soundEngine?.playPop(520);
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById('artworkLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbMedium = document.getElementById('lightboxMedium');
  const lbYear = document.getElementById('lightboxYear');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbClose = document.getElementById('lightboxCloseBtn');

  function openLightbox(itemId) {
    const item = PORTFOLIO_DATA.playground.find((p) => p.id === itemId);
    if (!item || !lightbox) return;

    if (lbImg) lbImg.src = item.image;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbMedium) lbMedium.textContent = `${item.category} • ${item.badge}`;
    if (lbYear) lbYear.textContent = item.type;
    if (lbDesc) lbDesc.textContent = item.desc;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    window.soundEngine?.playChime('high');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    window.soundEngine?.playPop(360);
  }

  function bindLightboxEvents() {
    document.querySelectorAll('.playground-item-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-artwork-id');
        openLightbox(id);
      });
    });
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Initial render
  renderPlayground('all');
});
