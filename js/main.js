// =============================================
// BITTE TANZ NICHT MIT CARLO - MAIN.JS
// =============================================

// ---- MARQUEE ----
const MARQUEE_TEXT = '🌸 bitte tanz nicht mit carlo 💖 bitte tanz nicht mit carlo ✨ bitte tanz nicht mit carlo 💕 ';

function buildMarquee(id, count = 20) {
  const el = document.getElementById(id);
  if (!el) return;
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `<span class="marquee-item">${MARQUEE_TEXT}</span>`;
  }
  el.innerHTML = html;
}

buildMarquee('marqueeTop', 8);
buildMarquee('marqueeBottom', 8);

// ---- FLOATING HEARTS ----
const HEART_EMOJIS = ['💖', '💕', '🌸', '✨', '💗', '🌷', '💫', '🎀', '💝', '🌺', '💞', '🩷'];

function buildHearts() {
  const container = document.getElementById('heartsContainer');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = HEART_EMOJIS[i % HEART_EMOJIS.length];
    container.appendChild(h);
  }
}
buildHearts();

// ---- BACKGROUND RAIN TEXT ----
const RAIN_PHRASES = [
  'bitte tanz nicht mit carlo',
  'nicht mit carlo tanzen',
  'bitte! nicht carlo',
  'tanz nicht mit carlo',
  'carlo? nein danke!',
  'liebe lola, bitte nicht',
];

function buildRain() {
  const container = document.getElementById('bgRain');
  if (!container) return;

  const count = window.innerWidth < 500 ? 10 : 18;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'rain-text';
    const phrase = RAIN_PHRASES[Math.floor(Math.random() * RAIN_PHRASES.length)];
    el.textContent = phrase;

    const fontSize = 10 + Math.random() * 12;
    const left     = Math.random() * 100;
    const duration = 8 + Math.random() * 14;
    const delay    = -(Math.random() * duration);

    el.style.cssText = `
      left: ${left}%;
      font-size: ${fontSize}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(el);
  }
}
buildRain();

// ---- ESCAPING CARLO BUTTON ----
const carloBtn = document.getElementById('carloBtn');
const carloWrapper = document.getElementById('carloWrapper');

if (carloBtn && carloWrapper) {
  // Make button fixed so it can move freely on screen
  let btnFixed = false;
  let btnX, btnY;
  let btnScale = 1;
  let escapeCount = 0;

  function initFixedBtn() {
    if (btnFixed) return;
    const rect = carloBtn.getBoundingClientRect();
    btnX = rect.left;
    btnY = rect.top;
    carloBtn.style.position = 'fixed';
    carloBtn.style.left = btnX + 'px';
    carloBtn.style.top  = btnY + 'px';
    carloBtn.style.transition = 'left 0.25s cubic-bezier(0.34,1.56,0.64,1), top 0.25s cubic-bezier(0.34,1.56,0.64,1), transform 0.25s ease';
    carloBtn.style.zIndex = '999';
    // hide the original wrapper space
    carloWrapper.style.height = carloBtn.offsetHeight + 'px';
    carloWrapper.style.visibility = 'hidden';
    btnFixed = true;
  }

  function escapeBtn(e) {
    e.preventDefault();
    initFixedBtn();

    escapeCount++;
    const maxW = window.innerWidth  - 160;
    const maxH = window.innerHeight - 100;

    // Random new position far from cursor/touch
    let newX, newY;
    const tries = 20;
    const curX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : window.innerWidth / 2);
    const curY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : window.innerHeight / 2);

    for (let t = 0; t < tries; t++) {
      newX = 20 + Math.random() * maxW;
      newY = 80 + Math.random() * (maxH - 80);
      const dx = newX - curX;
      const dy = newY - curY;
      if (Math.sqrt(dx * dx + dy * dy) > 120) break;
    }

    // shrink progressively, minimum 0.45
    btnScale = Math.max(0.45, 1 - escapeCount * 0.06);

    carloBtn.style.left      = newX + 'px';
    carloBtn.style.top       = newY + 'px';
    carloBtn.style.transform = `scale(${btnScale})`;

    // Funny shake
    carloBtn.animate([
      { rotate: '0deg' },
      { rotate: '-8deg' },
      { rotate: '8deg' },
      { rotate: '-4deg' },
      { rotate: '0deg' }
    ], { duration: 300, easing: 'ease-in-out' });
  }

  carloBtn.addEventListener('mouseover', escapeBtn);
  carloBtn.addEventListener('touchstart', escapeBtn, { passive: false });
}

// ---- NAVIGATION ----
function goToSuccess() {
  // Determine correct path (works from both root and /pages/)
  const isInPages = window.location.pathname.includes('/pages/');
  window.location.href = isInPages ? 'success.html' : 'pages/success.html';
}

// expose globally
window.goToSuccess = goToSuccess;
