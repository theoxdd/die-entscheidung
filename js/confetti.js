// =============================================
// CONFETTI.JS - Festive success animation
// =============================================

(function () {
  const canvas  = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS  = ['#ff6b9d','#e91e8c','#c77dff','#ffe066','#62dfff','#ff9fcc','#b5ffe1','#fff'];
  const EMOJIS  = ['🎉','💖','✨','🌸','🎊','💕','🌷','🎀'];
  const PIECES  = [];
  const COUNT   = window.innerWidth < 500 ? 90 : 160;

  class Piece {
    constructor(fromTop) {
      this.reset(fromTop);
    }

    reset(fromTop = false) {
      this.x     = Math.random() * canvas.width;
      this.y     = fromTop ? -20 : Math.random() * canvas.height;
      this.vx    = (Math.random() - 0.5) * 3;
      this.vy    = 1.5 + Math.random() * 4;
      this.rot   = Math.random() * Math.PI * 2;
      this.rotV  = (Math.random() - 0.5) * 0.15;
      this.w     = 8 + Math.random() * 14;
      this.h     = this.w * (0.4 + Math.random() * 0.6);
      this.alpha = 0.8 + Math.random() * 0.2;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.isEmoji = Math.random() < 0.18;
      this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      this.shape = Math.floor(Math.random() * 3); // 0=rect, 1=circle, 2=star
    }

    update() {
      this.x   += this.vx;
      this.y   += this.vy;
      this.rot += this.rotV;
      this.vx  += (Math.random() - 0.5) * 0.05;
      if (this.y > canvas.height + 30) this.reset(true);
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.globalAlpha = this.alpha;

      if (this.isEmoji) {
        ctx.font = `${this.w + 4}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
      } else {
        ctx.fillStyle = this.color;
        if (this.shape === 0) {
          ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
        } else if (this.shape === 1) {
          ctx.beginPath();
          ctx.ellipse(0, 0, this.w / 2, this.h / 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // star
          ctx.beginPath();
          const r1 = this.w / 2, r2 = this.w / 4;
          for (let i = 0; i < 10; i++) {
            const r   = i % 2 === 0 ? r1 : r2;
            const ang = (i * Math.PI) / 5 - Math.PI / 2;
            i === 0 ? ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r)
                    : ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
          }
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  // Spawn all pieces
  for (let i = 0; i < COUNT; i++) {
    PIECES.push(new Piece(false));
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    PIECES.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  loop();

  // Extra burst on click / tap
  canvas.addEventListener('click', burst);
  canvas.addEventListener('touchstart', e => {
    const t = e.touches[0];
    burst({ clientX: t.clientX, clientY: t.clientY });
  });

  function burst(e) {
    for (let i = 0; i < 20; i++) {
      const p = new Piece(true);
      p.x  = e.clientX;
      p.y  = e.clientY;
      p.vx = (Math.random() - 0.5) * 10;
      p.vy = -4 - Math.random() * 8;
      PIECES.push(p);
    }
  }
})();
