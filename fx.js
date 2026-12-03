/* ===== Tech visual effects ===== */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Particle network background --- */
  const cv = document.getElementById("bg");
  const ctx = cv.getContext("2d");
  let W, H, pts = [];
  const mouse = { x: -999, y: -999 };

  function resize() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    const n = Math.min(110, Math.floor((W * H) / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.6 + .6
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 15000) {
          ctx.strokeStyle = `rgba(0,229,255,${(1 - d / 15000) * .22})`;
          ctx.lineWidth = .7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const mx = p.x - mouse.x, my = p.y - mouse.y, md = mx * mx + my * my;
      if (md < 30000) {
        ctx.strokeStyle = `rgba(168,85,247,${(1 - md / 30000) * .5})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(0,229,255,.8)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize(); draw();

  /* --- Cursor glow --- */
  const glow = document.getElementById("cursorGlow");
  addEventListener("mousemove", e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
  });

  /* --- Typewriter --- */
  const roles = ["Data Analyst", "Power BI & Fabric Developer", "Databricks & PySpark", "Python & ML Engineer", "T-SQL & Data Modeling", "Generative AI & Video Creator"];
  const el = document.getElementById("typed");
  let r = 0, c = 0, del = false;
  (function type() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!del && c < word.length) c++;
    else if (del && c > 0) c--;
    else if (!del) { del = true; return setTimeout(type, 1600); }
    else { del = false; r = (r + 1) % roles.length; }
    setTimeout(type, del ? 40 : 85);
  })();

  /* --- Counters --- */
  document.getElementById("statProjects").dataset.to = PROJECTS.length;
  document.querySelectorAll(".count").forEach(n => {
    const to = +n.dataset.to; let v = 0;
    const step = () => { v++; n.textContent = String(Math.min(v, to)).padStart(2, "0"); if (v < to) setTimeout(step, 120); };
    n.textContent = "00"; setTimeout(step, 600);
  });

  /* --- Card tilt + spotlight --- */
  document.addEventListener("mousemove", e => {
    const card = e.target.closest(".card, .skill");
    if (!card) return;
    const b = card.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
    card.style.transform = `perspective(800px) rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 6}deg) translateY(-4px)`;
  });
  document.addEventListener("mouseout", e => {
    const card = e.target.closest(".card, .skill");
    if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
  });
})();
