/* ==========================================================================
   MANJUSHA DESIGNS — CUSTOM SPRING CURSOR ENGINE
   Context-aware morphing cursor with spring physics and mobile detection.
   ========================================================================== */

class CustomCursor {
  constructor() {
    this.cursor = document.getElementById('customCursor');
    this.follower = document.getElementById('cursorFollower');
    this.label = document.getElementById('cursorLabel');
    this.pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.followerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    this.speed = 0.18;
    this.followerSpeed = 0.1;
    this.isTouch = window.matchMedia('(pointer: coarse)').matches;

    if (!this.isTouch && this.cursor && this.follower) {
      this.init();
    }
  }

  init() {
    document.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.bindHoverElements();
    this.render();
  }

  setLabel(text) {
    if (this.label) {
      this.label.textContent = text;
    }
  }

  bindHoverElements() {
    // Project cards
    document.querySelectorAll('[data-cursor="project"]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover-project');
        this.setLabel('VIEW ↗');
        window.soundEngine?.playPop(520);
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover-project');
        this.setLabel('');
      });
    });

    // Art & Paintings
    document.querySelectorAll('[data-cursor="art"]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover-art');
        this.setLabel('LOOK');
        window.soundEngine?.playPop(620);
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover-art');
        this.setLabel('');
      });
    });

    // DIY crafts
    document.querySelectorAll('[data-cursor="diy"]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover-diy');
        this.setLabel('EXPLORE');
        window.soundEngine?.playPop(480);
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover-diy');
        this.setLabel('');
      });
    });

    // Buttons & interactive links
    document.querySelectorAll('a, button, .btn, .interactive-link, [data-cursor="link"]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (!el.hasAttribute('data-cursor') || el.getAttribute('data-cursor') === 'link') {
          document.body.classList.add('cursor-hover-link');
          this.setLabel('GO →');
        }
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover-link');
        this.setLabel('');
      });
    });
  }

  render() {
    this.pos.x += (this.mouse.x - this.pos.x) * this.speed;
    this.pos.y += (this.mouse.y - this.pos.y) * this.speed;

    this.followerPos.x += (this.mouse.x - this.followerPos.x) * this.followerSpeed;
    this.followerPos.y += (this.mouse.y - this.followerPos.y) * this.followerSpeed;

    if (this.cursor) {
      this.cursor.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0) translate(-50%, -50%)`;
    }

    if (this.follower) {
      this.follower.style.transform = `translate3d(${this.followerPos.x}px, ${this.followerPos.y}px, 0) translate(-50%, -50%)`;
    }

    requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.customCursor = new CustomCursor();
});
