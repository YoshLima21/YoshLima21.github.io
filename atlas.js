/* Interactive map and filters for the Talks section.
   Reads WORLD (world.js) and PLACES, EVENTS (events.js). */
{
  const svg = document.getElementById('map-svg');
  if (svg && typeof EVENTS !== 'undefined') {
    const NS = 'http://www.w3.org/2000/svg';
    const W = 1000, TOP = 30, BOTTOM = 710;
    const ALIAS = { 'United States': 'United States of America' };
    const MONTHS = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const proj = (lng, lat) => {
      const la = Math.max(-60, Math.min(84, lat)) * Math.PI / 180;
      return [(lng + 180) / 360 * W, (1 - Math.log(Math.tan(Math.PI / 4 + la / 2)) / Math.PI) / 2 * W];
    };

    /* rows: events joined with their place and projects */
    const atlasEl = svg.closest('.atlas');
    const lock = atlasEl && atlasEl.dataset.project || '';
    const projectsOf = e => typeof eventProjects === 'function' ? eventProjects(e) : [].concat(e.project || []);
    const rows = EVENTS.map((e, i) => {
      const p = e.place ? PLACES[e.place] : null;
      const m = MONTHS.indexOf(String(e.date).slice(0, 3).toLowerCase());
      const ongoing = !e.year && /ongoing/i.test(e.date);
      return { ...e, i, projects: projectsOf(e), city: p ? p.city : '', country: p ? p.country : '',
        yearLabel: e.year ? String(e.year) : ongoing ? 'Ongoing' : 'Date to confirm', undated: !e.year && !ongoing,
        sort: e.year ? e.year * 100 + (m < 0 ? 0 : m + 1) : ongoing ? 999999 : -1 };
    }).filter(r => !lock || r.projects.includes(lock));

    /* filters */
    const FILTERS = [
      ['kind', 'f-kind', r => r.kind],
      ['year', 'f-year', r => r.yearLabel],
      ['country', 'f-country', r => r.country],
      ['city', 'f-city', r => r.city],
      ['project', 'f-project', r => r.projects]
    ];
    if (lock) { const l = document.getElementById('f-project'); if (l) l.closest('label').hidden = true; }
    const state = {};
    FILTERS.forEach(([k]) => state[k] = '');
    const vals = v => [].concat(v).filter(Boolean);
    const matches = (r, skip) => FILTERS.every(([k, , get]) => k === skip || !state[k] || vals(get(r)).includes(state[k]));

    const fillSelect = ([k, id, get]) => {
      const sel = document.getElementById(id);
      const counts = new Map();
      rows.filter(r => matches(r, k)).forEach(r => vals(get(r)).forEach(v => counts.set(v, (counts.get(v) || 0) + 1)));
      if (state[k] && !counts.has(state[k])) counts.set(state[k], 0);
      let opts = [...counts.keys()];
      if (k === 'year') opts.sort((a, b) => (b === 'Ongoing') - (a === 'Ongoing') || (/^\d/.test(b) - /^\d/.test(a)) || b.localeCompare(a));
      else opts.sort((a, b) => a.localeCompare(b));
      sel.innerHTML = `<option value="">All</option>` + opts.map(v => `<option value="${esc(v)}">${esc(v)} (${counts.get(v)})</option>`).join('');
      sel.value = state[k];
      sel.closest('label').classList.toggle('set', !!state[k]);
    };

    /* map drawing */
    const land = document.getElementById('land'), pinsG = document.getElementById('pins');
    const tip = document.getElementById('map-tip');
    const countryPaths = new Map();
    WORLD.forEach(c => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', c.d);
      p.dataset.n = c.n;
      land.appendChild(p);
      countryPaths.set(c.n, p);
    });

    let vb = { x: 0, y: TOP, w: W, h: BOTTOM - TOP };
    const aspect = () => svg.clientHeight / Math.max(1, svg.clientWidth) || 0.6;
    const setVB = v => { vb = v; svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`); sizePins(); };
    const clampVB = v => {
      const a = aspect();
      let w = Math.min(Math.max(v.w, 18), W), h = w * a;
      if (h > BOTTOM - TOP + 200) { h = BOTTOM - TOP + 200; w = h / a; }
      const cx = v.x + v.w / 2, cy = v.y + v.h / 2;
      let x = cx - w / 2, y = cy - h / 2;
      x = Math.max(-w * 0.3, Math.min(W - w * 0.7, x));
      y = Math.max(TOP - h * 0.3, Math.min(BOTTOM - h * 0.7, y));
      return { x, y, w, h };
    };
    let anim = 0;
    const goTo = target => {
      target = clampVB(target);
      cancelAnimationFrame(anim);
      if (reduce) return setVB(target);
      const from = { ...vb }, t0 = performance.now(), D = 550;
      const step = t => {
        const k = Math.min(1, (t - t0) / D), e = 1 - (1 - k) ** 3;
        setVB({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e });
        if (k < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };

    let visiblePins = [];
    const fit = () => {
      const pts = (visiblePins.length ? visiblePins : Object.values(PLACES).map(p => ({ xy: proj(p.lng, p.lat) }))).map(p => p.xy);
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const a = aspect();
      const narrow = svg.clientWidth < 500; /* leave room for the zoom buttons on phones */
      let w = Math.max(x1 - x0, 40) * (narrow ? 1.75 : 1.35), h = Math.max(y1 - y0, 20) * 1.5;
      if (h / w > a) w = h / a; else h = w * a;
      goTo({ x: (x0 + x1) / 2 - w / 2 + (narrow ? w * 0.06 : 0), y: (y0 + y1) / 2 - h / 2, w, h });
    };

    const pxScale = () => vb.w / Math.max(1, svg.clientWidth);
    const sizePins = () => {
      const s = pxScale();
      const k = Math.min(1, Math.max(0.72, svg.clientWidth / 640)); /* smaller pins on phone-size maps */
      pinsG.querySelectorAll('g.pin').forEach(g => {
        const n = +g.dataset.n, r = (8 + Math.sqrt(n) * 4) * k * s;
        const [x, y] = g.dataset.xy.split(',').map(Number);
        g.querySelector('.halo').setAttribute('r', r * 1.8);
        g.querySelector('.dot').setAttribute('r', r);
        const t = g.querySelector('text');
        t.setAttribute('x', x); t.setAttribute('y', y + 4.2 * Math.max(k, .85) * s);
        t.setAttribute('font-size', 12 * Math.max(k, .85) * s);
      });
    };

    addEventListener('resize', sizePins);

    const showTip = (g, ev) => {
      const box = svg.getBoundingClientRect(), host = svg.parentElement.getBoundingClientRect();
      const [x, y] = g.dataset.xy.split(',').map(Number);
      const sx = (x - vb.x) / vb.w * box.width + box.left - host.left;
      const sy = (y - vb.y) / vb.h * box.height + box.top - host.top;
      tip.innerHTML = `<b>${esc(g.dataset.city)}</b><span>${esc(g.dataset.country)} · ${g.dataset.n} ${g.dataset.n === '1' ? 'event' : 'events'}</span>`;
      tip.style.left = sx + 'px'; tip.style.top = sy + 'px';
      tip.hidden = false;
    };
    const hideTip = () => { tip.hidden = true; };

    const drawPins = list => {
      const groups = new Map();
      list.filter(r => r.place).forEach(r => groups.set(r.place, [...(groups.get(r.place) || []), r]));
      pinsG.innerHTML = '';
      visiblePins = [];
      [...groups].sort((a, b) => a[1].length - b[1].length).forEach(([key, evs]) => {
        const p = PLACES[key]; if (!p) return;
        const xy = proj(p.lng, p.lat);
        visiblePins.push({ key, xy });
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'pin' + (state.city === p.city ? ' sel' : ''));
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', `${p.city}, ${p.country}: ${evs.length} ${evs.length === 1 ? 'event' : 'events'}. Show only this city.`);
        Object.assign(g.dataset, { key, xy: xy.join(','), n: evs.length, city: p.city, country: p.country });
        g.innerHTML = `<circle class="halo" cx="${xy[0]}" cy="${xy[1]}"/><circle class="dot" cx="${xy[0]}" cy="${xy[1]}"/><text text-anchor="middle">${evs.length}</text>`;
        const pick = () => { state.city = state.city === p.city ? '' : p.city; update(true); };
        g.addEventListener('click', e => { if (!moved) pick(); });
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
        g.addEventListener('pointerenter', e => showTip(g, e));
        g.addEventListener('pointerleave', hideTip);
        g.addEventListener('focus', e => showTip(g, e));
        g.addEventListener('blur', hideTip);
        pinsG.appendChild(g);
      });
      const on = new Set(list.filter(r => r.country).map(r => ALIAS[r.country] || r.country));
      countryPaths.forEach((path, n) => path.classList.toggle('on', on.has(n)));
      sizePins();
    };

    const listEl = document.getElementById('ev-list'), countEl = document.getElementById('f-count'), clearBtn = document.getElementById('f-clear');
    const drawList = list => {
      listEl.innerHTML = list.length ? list.map(r => `
        <li data-place="${esc(r.place || '')}">
          <span class="d">${esc(r.date)}</span>
          <div>
            <b>${esc(r.title)}</b>
            <small>${esc(r.detail)}${r.place ? '' : ' <span class="todo">add venue</span>'}${r.undated ? ' <span class="todo">add date</span>' : ''}</small>
            <span class="tags"><span class="tag t-kind">${esc(r.kind)}</span>${lock ? '' : r.projects.map(n => { const pg = typeof PROJECT_PAGES !== 'undefined' && PROJECT_PAGES.find(x => x.title === n); return pg ? `<a class="tag" href="projects/${esc(pg.slug)}.html">${esc(n)}</a>` : `<span class="tag">${esc(n)}</span>`; }).join('')}${r.city ? `<span class="tag">${esc(r.city)}, ${esc(r.country)}</span>` : ''}</span>
          </div>
        </li>`).join('') : `<li class="none"><div><b>No events match these filters.</b><small>Try removing one of them.</small></div></li>`;
      listEl.querySelectorAll('li[data-place]').forEach(li => {
        const hot = on => { const g = pinsG.querySelector(`g.pin[data-key="${li.dataset.place}"]`); if (g) g.classList.toggle('hot', on); };
        li.addEventListener('pointerenter', () => hot(true));
        li.addEventListener('pointerleave', () => hot(false));
      });
      const total = rows.length;
      countEl.textContent = list.length === total ? `${total} ${total === 1 ? 'event' : 'events'}` : `${list.length} of ${total} events`;
      clearBtn.hidden = !Object.values(state).some(Boolean);
    };

    const update = refit => {
      FILTERS.forEach(fillSelect);
      const list = rows.filter(r => matches(r)).sort((a, b) => b.sort - a.sort || a.i - b.i);
      drawList(list);
      drawPins(list);
      if (refit) fit();
    };

    FILTERS.forEach(([k, id]) => document.getElementById(id).addEventListener('change', e => { state[k] = e.target.value; update(true); }));
    clearBtn.addEventListener('click', () => { FILTERS.forEach(([k]) => state[k] = ''); update(true); });

    /* pan and zoom */
    const toSVG = (cx, cy) => { const b = svg.getBoundingClientRect(); return [vb.x + (cx - b.left) / b.width * vb.w, vb.y + (cy - b.top) / b.height * vb.h]; };
    const zoomAt = (f, px, py) => {
      const b = svg.getBoundingClientRect();
      const [sx, sy] = px == null ? [vb.x + vb.w / 2, vb.y + vb.h / 2] : toSVG(px, py);
      const w = vb.w * f, h = vb.h * f;
      const rx = px == null ? 0.5 : (px - b.left) / b.width, ry = py == null ? 0.5 : (py - b.top) / b.height;
      return clampVB({ x: sx - w * rx, y: sy - h * ry, w, h });
    };
    let active = false;
    svg.addEventListener('pointerleave', () => { active = false; });
    svg.addEventListener('wheel', e => { if (!active && !e.ctrlKey && !e.metaKey) return; e.preventDefault(); cancelAnimationFrame(anim); hideTip(); setVB(zoomAt(Math.exp(e.deltaY * 0.0015), e.clientX, e.clientY)); }, { passive: false });
    document.getElementById('z-in').addEventListener('click', () => goTo(zoomAt(0.6)));
    document.getElementById('z-out').addEventListener('click', () => goTo(zoomAt(1 / 0.6)));
    document.getElementById('z-fit').addEventListener('click', fit);

    const ptrs = new Map();
    let moved = false, start = null;
    svg.addEventListener('pointerdown', e => {
      active = true;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      moved = false;
      start = { vb: { ...vb }, pts: [...ptrs.values()].map(p => [...p]) };
      cancelAnimationFrame(anim);
    });
    svg.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      const b = svg.getBoundingClientRect(), now = [...ptrs.values()];
      if (now.length === 1 && start.pts.length === 1) {
        const dx = now[0][0] - start.pts[0][0], dy = now[0][1] - start.pts[0][1];
        if (!moved && Math.hypot(dx, dy) < 4) return;
        if (!moved) svg.setPointerCapture(e.pointerId);
        moved = true; hideTip();
        setVB(clampVB({ ...start.vb, x: start.vb.x - dx / b.width * start.vb.w, y: start.vb.y - dy / b.height * start.vb.h }));
      } else if (now.length === 2 && start.pts.length === 2) {
        moved = true; hideTip();
        const d0 = Math.hypot(start.pts[0][0] - start.pts[1][0], start.pts[0][1] - start.pts[1][1]);
        const d1 = Math.hypot(now[0][0] - now[1][0], now[0][1] - now[1][1]);
        const f = d0 / Math.max(d1, 1), cx = (now[0][0] + now[1][0]) / 2, cy = (now[0][1] + now[1][1]) / 2;
        const sx = start.vb.x + ((start.pts[0][0] + start.pts[1][0]) / 2 - b.left) / b.width * start.vb.w;
        const sy = start.vb.y + ((start.pts[0][1] + start.pts[1][1]) / 2 - b.top) / b.height * start.vb.h;
        const w = start.vb.w * f, h = start.vb.h * f;
        setVB(clampVB({ x: sx - (cx - b.left) / b.width * w, y: sy - (cy - b.top) / b.height * h, w, h }));
      }
    });
    const up = e => { ptrs.delete(e.pointerId); start = { vb: { ...vb }, pts: [...ptrs.values()].map(p => [...p]) }; setTimeout(() => moved = false, 0); };
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);

    const ro = new ResizeObserver(() => { setVB(clampVB(vb)); });
    ro.observe(svg);

    update(false);
    setVB(clampVB(vb));
    fit();
  }
}
