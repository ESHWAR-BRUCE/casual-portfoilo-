// Metaball Lava Canvas Component
(function initMetaballLava() {
  const canvas = document.getElementById('lava-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  const pointer = { x: -999, y: -999, active: false };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = [
    ['#ff3b1d', '#ff7b00'],
    ['#ff5e3a', '#ff9f1c'],
    ['#e11d48', '#fb7185'],
    ['#f97316', '#facc15'],
  ];

  const blobs = Array.from({ length: 12 }, (_, i) => {
    const r = 65 + Math.random() * 95;
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 1.1,
      vy: (Math.random() - 0.5) * 1.1 - 0.2,
      r,
      palette: colors[i % colors.length],
    };
  });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  function drawBlob(x, y, r, palette) {
    const grad = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    grad.addColorStop(0, palette[1]);
    grad.addColorStop(1, palette[0]);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    blobs.forEach((b) => {
      b.x += b.vx;
      b.y += b.vy;

      if (b.x < -b.r) b.x = width + b.r;
      if (b.x > width + b.r) b.x = -b.r;
      if (b.y < -b.r) b.y = height + b.r;
      if (b.y > height + b.r) b.y = -b.r;

      drawBlob(b.x, b.y, b.r, b.palette);
    });

    if (pointer.active) {
      drawBlob(pointer.x, pointer.y, 85, ['#ff3b1d', '#ffb020']);
    }

    requestAnimationFrame(animate);
  }

  animate();
})();

// CV Modal & PDF Viewer Logic
const cvModal = document.getElementById('cv-modal');
const openCvBtn = document.getElementById('open-cv-btn');
const heroCvBtn = document.getElementById('hero-cv-btn');
const closeCvBtn = document.getElementById('close-cv-btn');
const printCvBtn = document.getElementById('print-cv-btn');
const pdfUpload = document.getElementById('pdf-upload');
const pdfFrame = document.getElementById('pdf-frame');
const cvSheet = document.getElementById('cv-sheet');

function openCvModal() {
  cvModal.classList.remove('hidden');
}

function closeCvModal() {
  cvModal.classList.add('hidden');
}

openCvBtn?.addEventListener('click', openCvModal);
heroCvBtn?.addEventListener('click', openCvModal);
closeCvBtn?.addEventListener('click', closeCvModal);

cvModal?.addEventListener('click', (e) => {
  if (e.target === cvModal) closeCvModal();
});

printCvBtn?.addEventListener('click', () => {
  window.print();
});

pdfUpload?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  pdfFrame.src = url;
  pdfFrame.classList.remove('hidden');
  cvSheet.classList.add('hidden');
});

// Fluid Cursor UI Component (spring-physics fluid trail)
(function initFluidCursor() {
  const canvas = document.getElementById('fluid-cursor-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const pointer = { x: w / 2, y: h / 2, moved: false };
  const trailCount = 22;
  const points = Array.from({ length: trailCount }, () => ({
    x: pointer.x,
    y: pointer.y,
    vx: 0,
    vy: 0,
  }));

  function onMove(x, y) {
    pointer.x = x;
    pointer.y = y;
    pointer.moved = true;
  }

  window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY));
  window.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );

  let hue = 14;
  function animate() {
    ctx.clearRect(0, 0, w, h);

    if (pointer.moved) {
      hue = (hue + 0.6) % 360;
      let targetX = pointer.x;
      let targetY = pointer.y;

      points.forEach((p, idx) => {
        const spring = 0.35 - idx * 0.008;
        const friction = 0.72;
        p.vx = (p.vx + (targetX - p.x) * spring) * friction;
        p.vy = (p.vy + (targetY - p.y) * spring) * friction;
        p.x += p.vx;
        p.y += p.vy;
        targetX = p.x;
        targetY = p.y;
      });

      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const progress = 1 - i / points.length;
        const radius = 18 * progress;
        const localHue = (hue + i * 4) % 360;

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `hsla(${localHue}, 95%, 60%, ${0.45 * progress})`;
        ctx.lineWidth = radius * 2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
})();
