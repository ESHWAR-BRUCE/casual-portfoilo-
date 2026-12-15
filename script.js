/* =========================================================
   YEDDULA ESHWAR YADAV — PORTFOLIO INTERACTIONS & ANIMATIONS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initTextPressure();
  initCursorGlow();
  initScrollReveal();
  initTiltCards();
  initMagneticButtons();
  initMobileMenu();
  initResumeModal();
});

/* ---------------------------------------------------------
   1. TEXT PRESSURE UI COMPONENT (Mouse + Touch Responsive)
   --------------------------------------------------------- */
function initTextPressure() {
  const container = document.getElementById('textPressureTitle');
  if (!container) return;

  const text = container.dataset.text || 'ESHWAR YADAV';
  container.innerHTML = '';

  const chars = [];
  for (const ch of text) {
    const span = document.createElement('span');
    if (ch === ' ') {
      span.className = 'pressure-char pressure-space';
      span.innerHTML = '&nbsp;';
    } else {
      span.className = 'pressure-char';
      span.textContent = ch;
    }
    container.appendChild(span);
    chars.push(span);
  }

  const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
  const smooth = { x: pointer.x, y: pointer.y };

  const updatePointer = (clientX, clientY) => {
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.active = true;
  };

  window.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  container.addEventListener('touchstart', (e) => {
    if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  container.addEventListener('touchmove', (e) => {
    if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  const animate = () => {
    smooth.x += (pointer.x - smooth.x) * 0.14;
    smooth.y += (pointer.y - smooth.y) * 0.14;

    const maxDist = Math.max(container.offsetWidth * 0.45, 180);

    chars.forEach((span) => {
      if (span.classList.contains('pressure-space')) return;
      const rect = span.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = smooth.x - cx;
      const dy = smooth.y - cy;
      const dist = Math.hypot(dx, dy);

      const influence = Math.max(0, 1 - dist / maxDist);
      const weight = Math.round(350 + influence * 550); // 350 -> 900
      const scaleY = 1 + influence * 0.28;
      const scaleX = 1 - influence * 0.08;
      const translateY = -influence * 8;
      const alpha = 0.72 + influence * 0.28;

      span.style.fontWeight = weight;
      span.style.opacity = alpha.toFixed(2);
      span.style.transform = `translateY(${translateY.toFixed(1)}px) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      span.style.color = influence > 0.45 ? '#38bdf8' : '#f1f5f9';
    });

    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}

/* ---------------------------------------------------------
   2. AMBIENT CURSOR GLOW
   --------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
}

/* ---------------------------------------------------------
   3. SCROLL REVEAL (IntersectionObserver)
   --------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   4. 3D TILT CARDS (Desktop Hover)
   --------------------------------------------------------- */
function initTiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---------------------------------------------------------
   5. MAGNETIC BUTTONS
   --------------------------------------------------------- */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------------------------------------------------------
   6. MOBILE MENU DRAWER
   --------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  const toggle = () => {
    const isOpen = drawer.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  };

  btn.addEventListener('click', toggle);
  drawer.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => {
      drawer.classList.remove('open');
      btn.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------------------------------------------------------
   7. INTERACTIVE RESUME MODAL
   --------------------------------------------------------- */
function initResumeModal() {
  const modal = document.getElementById('resumeModal');
  const openBtns = ['openResumeNav', 'openResumeHero', 'openResumeMobile', 'openResumeFooter']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const closeBtn = document.getElementById('closeResumeBtn');
  const printBtn = document.getElementById('printResumeBtn');

  if (!modal) return;

  const openModal = () => {
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('open'));
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    setTimeout(() => {
      modal.hidden = true;
      document.body.style.overflow = '';
    }, 220);
  };

  openBtns.forEach((b) => b.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}
