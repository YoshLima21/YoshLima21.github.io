/* Interactive neuron network for the hero background.
   Neurons drift, connect with synapses when close, and fire action potentials
   that travel along connections. The pointer pushes neurons away and makes
   nearby ones fire. Pauses offscreen; draws one still frame under reduced motion. */
{
  const canvas = document.getElementById('neurons');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const LINK = 150, PUSH = 130;
    let W = 0, H = 0, dpr = 1, nodes = [], pulses = [], running = false, visible = true, raf = 0, last = 0;
    const mouse = {x: -9999, y: -9999, on: false};

    const rand = (a, b) => a + Math.random() * (b - a);

    function makeNode() {
      const n = {x: rand(0, W), y: rand(0, H), vx: rand(-.15, .15), vy: rand(-.15, .15),
        r: rand(2.2, 4.2), glow: 0, cool: rand(0, 4), dend: []};
      const k = 3 + (Math.random() * 3 | 0);
      for (let i = 0; i < k; i++) {
        const a = (i / k) * Math.PI * 2 + rand(-.4, .4), len = rand(10, 22);
        n.dend.push({a, len, bend: rand(-.6, .6), fork: Math.random() < .5});
      }
      return n;
    }

    function resize() {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = Math.max(28, Math.min(95, Math.round(W * H / 15000)));
      while (nodes.length < want) nodes.push(makeNode());
      nodes.length = want;
      nodes.forEach(n => { n.x = Math.min(n.x, W); n.y = Math.min(n.y, H); });
      if (!running) draw();
    }

    function fire(n) {
      if (n.cool > 0) return;
      n.glow = 1; n.cool = rand(1.2, 2.5);
      for (const m of nodes) {
        if (m === n) continue;
        const d = Math.hypot(m.x - n.x, m.y - n.y);
        if (d < LINK && Math.random() < .55) pulses.push({a: n, b: m, t: 0, s: rand(.9, 1.6)});
      }
    }

    function step(dt) {
      for (const n of nodes) {
        if (mouse.on) {
          const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < PUSH && d > .1) {
            const f = (1 - d / PUSH) * 1.6;
            n.vx += dx / d * f * dt * 3; n.vy += dy / d * f * dt * 3;
            if (Math.random() < .04) fire(n);
          }
        }
        n.vx *= .985; n.vy *= .985;
        const sp = Math.hypot(n.vx, n.vy);
        if (sp < .08) { n.vx += rand(-.02, .02); n.vy += rand(-.02, .02); }
        if (sp > 3) { n.vx *= 3 / sp; n.vy *= 3 / sp; }
        n.x += n.vx * dt * 60; n.y += n.vy * dt * 60;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
        n.glow = Math.max(0, n.glow - dt * 1.4);
        n.cool -= dt;
        if (Math.random() < dt * .03) fire(n);
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += dt * p.s;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          if (Math.random() < .35) fire(p.b); else p.b.glow = Math.max(p.b.glow, .6);
        }
      }
      if (pulses.length > 160) pulses.splice(0, pulses.length - 160);
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // synapses
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            const al = (1 - d / LINK) * .32 + Math.max(a.glow, b.glow) * .25;
            ctx.strokeStyle = `rgba(150,190,235,${al.toFixed(3)})`;
            ctx.beginPath();
            const mx = (a.x + b.x) / 2 + (b.y - a.y) * .12, my = (a.y + b.y) / 2 - (b.x - a.x) * .12;
            ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y); ctx.stroke();
          }
        }
      }
      // action potentials
      for (const p of pulses) {
        const {a, b, t} = p;
        const mx = (a.x + b.x) / 2 + (b.y - a.y) * .12, my = (a.y + b.y) / 2 - (b.x - a.x) * .12;
        const u = 1 - t, x = u * u * a.x + 2 * u * t * mx + t * t * b.x, y = u * u * a.y + 2 * u * t * my + t * t * b.y;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, 'rgba(255,120,130,.95)'); g.addColorStop(1, 'rgba(255,92,102,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
      }
      // neurons: dendrites, glow, soma
      for (const n of nodes) {
        ctx.strokeStyle = `rgba(190,215,245,${(.35 + n.glow * .5).toFixed(3)})`;
        ctx.lineWidth = 1;
        for (const d of n.dend) {
          const ex = n.x + Math.cos(d.a) * d.len, ey = n.y + Math.sin(d.a) * d.len;
          const cx = n.x + Math.cos(d.a + d.bend) * d.len * .6, cy = n.y + Math.sin(d.a + d.bend) * d.len * .6;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.quadraticCurveTo(cx, cy, ex, ey);
          if (d.fork) {
            ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.cos(d.a + .6) * 6, ey + Math.sin(d.a + .6) * 6);
            ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.cos(d.a - .6) * 6, ey + Math.sin(d.a - .6) * 6);
          }
          ctx.stroke();
        }
        if (n.glow > .02) {
          const R = n.r * 6;
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, R);
          g.addColorStop(0, `rgba(255,92,102,${(n.glow * .7).toFixed(3)})`); g.addColorStop(1, 'rgba(255,92,102,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, R, 0, 7); ctx.fill();
        }
        const mix = n.glow;
        ctx.fillStyle = `rgb(${Math.round(215 + 40 * mix)},${Math.round(232 - 120 * mix)},${Math.round(250 - 130 * mix)})`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + n.glow * 1.5, 0, 7); ctx.fill();
      }
    }

    function loop(now) {
      const dt = Math.min(.05, (now - last) / 1000 || 0);
      last = now;
      step(dt); draw();
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running || still.matches || !visible || document.hidden) return;
      running = true; last = performance.now(); raf = requestAnimationFrame(loop);
    }
    function stop() { running = false; cancelAnimationFrame(raf); }

    function point(e) {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true;
    }
    hero.addEventListener('pointermove', point, {passive: true});
    hero.addEventListener('pointerdown', e => {
      point(e);
      for (const n of nodes) if (Math.hypot(n.x - mouse.x, n.y - mouse.y) < 90) { n.cool = 0; fire(n); }
    }, {passive: true});
    hero.addEventListener('pointerleave', () => { mouse.on = false; });
    hero.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') mouse.on = false; });

    new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    still.addEventListener('change', () => { still.matches ? (stop(), draw()) : start(); });
    new ResizeObserver(resize).observe(hero);

    resize();
    // a few warm-up firings so the first frame already shows activity
    for (let i = 0; i < 5; i++) fire(nodes[(Math.random() * nodes.length) | 0]);
    for (let i = 0; i < 30; i++) step(1 / 60);
    draw();
    start();
  }
}
