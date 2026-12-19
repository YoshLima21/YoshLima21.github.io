/* Interactive events map: filters, map, list and a pop-up per city.
   Events live in data/events.json (edit them in /admin or by hand).
   Needs WORLD (world.js) and, for project links and cover photos,
   PROJECT_PAGES (projects.js). */
(() => {
  const SCRIPT = document.currentScript ? document.currentScript.src : location.href;
  const SITE = new URL('./', SCRIPT);
  const hosts = [...document.querySelectorAll('.atlas')];
  if (!hosts.length || typeof WORLD === 'undefined') return;

  const NS = 'http://www.w3.org/2000/svg';
  const W = 1000, TOP = 30, BOTTOM = 710;
  const ALIAS = { 'United States': 'United States of America' };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const list = v => [].concat(v ?? []).map(x => typeof x === 'string' ? x.trim() : x).filter(Boolean);
  const PAGES = typeof PROJECT_PAGES !== 'undefined' ? PROJECT_PAGES : [];
  const pageOf = name => PAGES.find(p => p.title === name);
  const url = path => /^(https?:)?\/\//.test(path) ? path : new URL(String(path).replace(/^\/+/, ''), SITE).href;
  const proj = (lng, lat) => {
    const la = Math.max(-60, Math.min(84, lat)) * Math.PI / 180;
    return [(lng + 180) / 360 * W, (1 - Math.log(Math.tan(Math.PI / 4 + la / 2)) / Math.PI) / 2 * W];
  };

  /* dates: "2026-06-26", "2026-06", "2026" or "ongoing" */
  const parts = d => { const m = String(d || '').trim().match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/); return m ? { y: +m[1], m: m[2] ? +m[2] : 0, d: m[3] ? +m[3] : 0 } : null; };
  const dateLabel = (a, b) => {
    const s = parts(a), e = parts(b);
    if (!s) return /ongoing/i.test(a || '') ? 'Ongoing' : 'Date to confirm';
    if (!s.m) return String(s.y);
    if (!s.d) return `${MON[s.m - 1]} ${s.y}`;
    if (e && e.d && (e.y !== s.y || e.m !== s.m || e.d !== s.d)) {
      if (e.y === s.y && e.m === s.m) return `${MON[s.m - 1]} ${s.d}–${e.d}, ${s.y}`;
      if (e.y === s.y) return `${MON[s.m - 1]} ${s.d} – ${MON[e.m - 1]} ${e.d}, ${s.y}`;
    }
    return `${MON[s.m - 1]} ${s.d}, ${s.y}`;
  };
  const where = s => { try { const g = typeof s === 'string' ? JSON.parse(s) : s; const c = g && g.coordinates; return c && isFinite(c[0]) && isFinite(c[1]) ? { lng: +c[0], lat: +c[1] } : null; } catch (e) { return null; } };
  const strong = s => esc(s).replace(/(Lima[- ]Carmona(?:\s+YE)?|Yoshua E(?:\.|renoldo)? Lima[- ]Carmona)/g, '<b>$1</b>');

  const normalize = (raw) => (raw || []).map((e, i) => {
    const p = parts(e.date), ongoing = /ongoing/i.test(e.date || '');
    const loc = where(e.location);
    const projects = list(e.projects).concat(e.project ? list(e.project) : []);
    return {
      ...e, i, projects: [...new Set(projects)], types: list(e.types).length ? list(e.types) : list(e.type || e.kind),
      art: list(e.art_forms), funding: list(e.funding), people: list(e.collaborators), photos: list(e.photos), links: list(e.links),
      city: (e.city || '').trim(), country: (e.country || '').trim(), loc,
      place: loc && e.city ? `${e.city}|${e.country}` : '',
      label: dateLabel(e.date, e.end_date),
      year: p ? String(p.y) : ongoing ? 'Ongoing' : 'Date to confirm',
      sort: p ? p.y * 10000 + p.m * 100 + p.d : ongoing ? 1e9 : -1,
      text: [e.title, e.event, e.venue, e.city, e.country, e.authors, e.summary, e.role, ...list(e.collaborators), ...list(e.art_forms), ...list(e.types), ...list(e.funding), ...projects].join(' ').toLowerCase()
    };
  });

  const FILTERS = [
    ['types', 'Type', r => r.types, true],
    ['year', 'Year', r => r.year, true],
    ['project', 'Project', r => r.projects, true],
    ['city', 'City', r => r.city, true],
    ['country', 'Country', r => r.country],
    ['art', 'Art form', r => r.art],
    ['funding', 'Funding', r => r.funding],
    ['people', 'Collaborator', r => r.people],
    ['role', 'My role', r => r.role]
  ];

  /* one shared pop-up */
  let dlg;
  const dialog = () => {
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.className = 'ev-pop';
    dlg.setAttribute('aria-labelledby', 'ev-pop-h');
    dlg.innerHTML = `<div class="ev-pop-in"><div class="ev-pop-head"><div><span class="kick" id="ev-pop-k"></span><h2 id="ev-pop-h"></h2></div><button type="button" class="ev-x" aria-label="Close">&times;</button></div><div class="ev-pop-body"></div></div>`;
    document.body.appendChild(dlg);
    dlg.querySelector('.ev-x').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { document.documentElement.classList.remove('pop-open'); if (dlg._back) dlg._back.focus?.(); });
    return dlg;
  };
  const photosOf = r => {
    const own = r.photos.map(p => typeof p === 'string' ? { image: p } : p).filter(p => p && p.image);
    if (own.length) return own.map(p => `<figure><img src="${esc(url(p.image))}" alt="${esc(p.caption || r.title)}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('');
    const pg = r.projects.map(pageOf).find(Boolean);
    const ph = `<div class="ev-ph"><span>${esc(r.types[0] || 'Event')}</span><small>Photo coming soon</small></div>`;
    const src = pg ? 'assets/projects/' + pg.slug + '.jpg' : r.projects.includes('EEG microstates') ? 'assets/photos/eeg-setup.jpg' : '';
    if (!src) return ph;
    return `<figure class="cover"><img src="${esc(url(src))}" alt="${esc(pg ? pg.title : 'EEG recording')}" loading="lazy" onerror="this.parentNode.outerHTML=this.parentNode.nextElementSibling.innerHTML"></figure><template>${ph}</template>`;
  };
  const card = (r, lock) => {
    const chips = (label, vals, link) => vals.length ? `<div class="ev-row"><span>${label}</span><p>${vals.map(v => { const pg = link && pageOf(v); return pg && v !== lock ? `<a class="tag" href="${esc(url('projects/' + pg.slug + '.html'))}">${esc(v)}</a>` : `<span class="tag">${esc(v)}</span>`; }).join('')}</p></div>` : '';
    const place = [r.venue, r.city && `${r.city}, ${r.country}`].filter(Boolean).join(' · ');
    return `<article class="ev-card" id="ev-${r.i}">
      <div class="ev-photos">${photosOf(r)}</div>
      <div class="ev-txt">
        <p class="ev-meta"><span class="d">${esc(r.label)}</span>${r.types.map(t => `<span class="tag t-kind">${esc(t)}</span>`).join('')}${r.online ? '<span class="tag">Online</span>' : ''}</p>
        <h3>${esc(r.title)}</h3>
        ${r.event ? `<p class="ev-event">${esc(r.event)}</p>` : ''}
        ${place ? `<p class="ev-place">${esc(place)}</p>` : ''}
        ${r.summary ? `<p>${esc(r.summary)}</p>` : ''}
        ${r.authors ? `<p class="ev-auth">${strong(r.authors)}</p>` : ''}
        ${r.role ? `<div class="ev-row"><span>My role</span><p>${esc(r.role)}</p></div>` : ''}
        ${chips('Project', r.projects, true)}${chips('Art form', r.art)}${chips('Funding', r.funding)}${chips('With', r.people)}
        ${r.links.length ? `<p class="ev-links">${r.links.filter(l => l && l.url).map(l => `<a class="btn sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label || 'Link')}</a>`).join('')}</p>` : ''}
        ${r.confirm ? `<p><span class="todo">to confirm: ${esc(r.confirm)}</span></p>` : ''}
      </div></article>`;
  };
  const openPop = (title, kicker, rows, lock, focusId, back) => {
    const d = dialog();
    d.querySelector('#ev-pop-h').textContent = title;
    d.querySelector('#ev-pop-k').textContent = kicker;
    const body = d.querySelector('.ev-pop-body');
    body.innerHTML = rows.map(r => card(r, lock)).join('');
    body.scrollTop = 0;
    d._back = back;
    if (!d.open) { d.showModal(); document.documentElement.classList.add('pop-open'); }
    if (focusId != null) { const el = body.querySelector('#ev-' + focusId); if (el) { body.scrollTop = el.offsetTop - body.offsetTop - 8; el.classList.add('focus'); } }
  };

  const build = (host, all) => {
    const lock = host.dataset.project || '';
    const rows = all.filter(r => !lock || r.projects.includes(lock));
    const section = host.closest('section');
    if (lock && !rows.length) { if (section) section.remove(); document.querySelectorAll('a[href="#conferences"]').forEach(a => a.remove()); return; }
    const filters = FILTERS.filter(f => !(lock && f[0] === 'project'));
    const id = 'atl' + Math.random().toString(36).slice(2, 7);
    host.innerHTML = `
      <div class="filters" role="group" aria-label="Filter events">
        <label class="f-search"><span>Search</span><input type="search" placeholder="Title, place, person…" autocomplete="off"></label>
        ${filters.map(([k, label, , main]) => `<label class="${main ? 'f-main' : 'f-more'}" data-k="${k}"><span>${label}</span><select></select></label>`).join('')}
        <div class="f-end"><button type="button" class="f-toggle" aria-expanded="false" aria-controls="${id}">More filters</button><span class="f-count" aria-live="polite"></span><button type="button" class="f-clear" hidden>Clear filters</button></div>
      </div>
      <div class="atlas-body">
        <div class="map">
          <svg viewBox="0 30 1000 680" role="group" aria-label="World map of events. Choose a city to see what was presented there. Drag to move, use the buttons or Ctrl and scroll to zoom."><g class="land"></g><g class="pins"></g></svg>
          <div class="map-ctl"><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">&minus;</button><button type="button" data-z="fit">Fit</button></div>
          <div class="map-tip" hidden></div>
          <p class="map-hint">Tap a city to see photos and details.</p>
        </div>
        <ol class="tl ev"></ol>
      </div>`;
    const flt = host.querySelector('.filters');
    flt.id = id;
    const q = host.querySelector('input[type=search]');
    const svg = host.querySelector('svg'), land = host.querySelector('.land'), pinsG = host.querySelector('.pins');
    const tip = host.querySelector('.map-tip'), listEl = host.querySelector('ol.ev');
    const countEl = host.querySelector('.f-count'), clearBtn = host.querySelector('.f-clear'), more = host.querySelector('.f-toggle');
    const sel = k => host.querySelector(`label[data-k="${k}"] select`);

    const state = { q: '' };
    filters.forEach(([k]) => state[k] = '');
    const matches = (r, skip) => (skip === 'q' || !state.q || state.q.split(/\s+/).every(w => r.text.includes(w))) &&
      filters.every(([k, , get]) => k === skip || !state[k] || list(get(r)).includes(state[k]));

    const fillSelect = ([k, , get]) => {
      const s = sel(k), counts = new Map();
      rows.filter(r => matches(r, k)).forEach(r => list(get(r)).forEach(v => counts.set(v, (counts.get(v) || 0) + 1)));
      if (state[k] && !counts.has(state[k])) counts.set(state[k], 0);
      const opts = [...counts.keys()];
      if (k === 'year') opts.sort((a, b) => (b === 'Ongoing') - (a === 'Ongoing') || (/^\d/.test(b) - /^\d/.test(a)) || b.localeCompare(a));
      else opts.sort((a, b) => a.localeCompare(b));
      s.innerHTML = `<option value="">All</option>` + opts.map(v => `<option value="${esc(v)}">${esc(v)} (${counts.get(v)})</option>`).join('');
      s.value = state[k];
      s.closest('label').classList.toggle('set', !!state[k]);
    };

    /* map */
    const countryPaths = new Map();
    WORLD.forEach(c => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', c.d); land.appendChild(p); countryPaths.set(c.n, p); });
    let vb = { x: 0, y: TOP, w: W, h: BOTTOM - TOP };
    const aspect = () => svg.clientHeight / Math.max(1, svg.clientWidth) || 0.6;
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
    const pxScale = () => vb.w / Math.max(1, svg.clientWidth);
    const sizePins = () => {
      const s = pxScale(), k = Math.min(1, Math.max(0.72, svg.clientWidth / 640));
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
    const setVB = v => { vb = v; svg.setAttribute('viewBox', `${v.x} ${v.y} ${v.w} ${v.h}`); sizePins(); };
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
    let visible = [];
    const fit = () => {
      const pts = (visible.length ? visible : rows.filter(r => r.loc).map(r => ({ xy: proj(r.loc.lng, r.loc.lat) }))).map(p => p.xy);
      if (!pts.length) return goTo({ x: 0, y: TOP, w: W, h: BOTTOM - TOP });
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const a = aspect(), narrow = svg.clientWidth < 500;
      let w = Math.max(x1 - x0, 40) * (narrow ? 1.75 : 1.35), h = Math.max(y1 - y0, 20) * 1.5;
      if (h / w > a) w = h / a; else h = w * a;
      goTo({ x: (x0 + x1) / 2 - w / 2 + (narrow ? w * 0.06 : 0), y: (y0 + y1) / 2 - h / 2, w, h });
    };
    const showTip = g => {
      const box = svg.getBoundingClientRect(), hb = svg.parentElement.getBoundingClientRect();
      const [x, y] = g.dataset.xy.split(',').map(Number);
      tip.innerHTML = `<b>${esc(g.dataset.city)}</b><span>${esc(g.dataset.country)} · ${g.dataset.n} ${g.dataset.n === '1' ? 'event' : 'events'}</span>`;
      tip.style.left = ((x - vb.x) / vb.w * box.width + box.left - hb.left) + 'px';
      tip.style.top = ((y - vb.y) / vb.h * box.height + box.top - hb.top) + 'px';
      tip.hidden = false;
    };
    const hideTip = () => { tip.hidden = true; };
    let current = [];
    const openCity = (key, back, focusId) => {
      const evs = current.filter(r => r.place === key);
      if (!evs.length) return;
      openPop(evs[0].city, `${evs[0].country} · ${evs.length} ${evs.length === 1 ? 'event' : 'events'}`, evs, lock, focusId, back);
    };
    let moved = false;
    const drawPins = l => {
      const groups = new Map();
      l.filter(r => r.place).forEach(r => groups.set(r.place, [...(groups.get(r.place) || []), r]));
      pinsG.innerHTML = '';
      visible = [];
      [...groups].sort((a, b) => a[1].length - b[1].length).forEach(([key, evs]) => {
        const xy = proj(evs[0].loc.lng, evs[0].loc.lat);
        visible.push({ key, xy });
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'pin');
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', `${evs[0].city}, ${evs[0].country}: ${evs.length} ${evs.length === 1 ? 'event' : 'events'}. Open details.`);
        Object.assign(g.dataset, { key, xy: xy.join(','), n: evs.length, city: evs[0].city, country: evs[0].country });
        g.innerHTML = `<circle class="halo" cx="${xy[0]}" cy="${xy[1]}"/><circle class="dot" cx="${xy[0]}" cy="${xy[1]}"/><text text-anchor="middle">${evs.length}</text>`;
        g.addEventListener('click', () => { if (!moved) { hideTip(); openCity(key, g); } });
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCity(key, g); } });
        g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showTip(g); });
        g.addEventListener('pointerleave', hideTip);
        g.addEventListener('focus', () => showTip(g));
        g.addEventListener('blur', hideTip);
        pinsG.appendChild(g);
      });
      const on = new Set(l.filter(r => r.country && r.place).map(r => ALIAS[r.country] || r.country));
      countryPaths.forEach((path, n) => path.classList.toggle('on', on.has(n)));
      sizePins();
    };
    const drawList = l => {
      listEl.innerHTML = l.length ? l.map(r => `
        <li data-place="${esc(r.place)}">
          <span class="d">${esc(r.label)}</span>
          <div>
            <button type="button" class="ev-open" data-i="${r.i}">${esc(r.title)}</button>
            <small>${esc([r.event, r.venue].filter(Boolean).join(' · '))}${r.place ? '' : ' <span class="todo">add place</span>'}</small>
            <span class="tags">${r.types.map(t => `<span class="tag t-kind">${esc(t)}</span>`).join('')}${r.city ? `<span class="tag">${esc(r.city)}, ${esc(r.country)}</span>` : ''}</span>
          </div>
        </li>`).join('') : `<li class="none"><div><b>No events match these filters.</b><small>Try removing one of them.</small></div></li>`;
      listEl.querySelectorAll('li[data-place]').forEach(li => {
        const hot = on => { const g = pinsG.querySelector(`g.pin[data-key="${CSS.escape(li.dataset.place)}"]`); if (g) g.classList.toggle('hot', on); };
        li.addEventListener('pointerenter', () => hot(true));
        li.addEventListener('pointerleave', () => hot(false));
      });
      listEl.querySelectorAll('.ev-open').forEach(b => b.addEventListener('click', () => {
        const r = rows.find(x => x.i === +b.dataset.i);
        if (r.place) openCity(r.place, b, r.i); else openPop(r.title, r.label, [r], lock, null, b);
      }));
      const total = rows.length;
      countEl.textContent = l.length === total ? `${total} ${total === 1 ? 'event' : 'events'}` : `${l.length} of ${total} events`;
      const nMore = filters.filter(f => !f[3] && state[f[0]]).length;
      more.textContent = nMore ? `More filters (${nMore})` : 'More filters';
      clearBtn.hidden = !state.q && !filters.some(([k]) => state[k]);
    };
    const update = refit => {
      filters.forEach(fillSelect);
      current = rows.filter(r => matches(r)).sort((a, b) => b.sort - a.sort || a.i - b.i);
      drawList(current);
      drawPins(current);
      if (refit) fit();
    };
    filters.forEach(([k]) => sel(k).addEventListener('change', e => { state[k] = e.target.value; update(true); }));
    let qt; q.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { state.q = q.value.trim().toLowerCase(); update(true); }, 180); });
    clearBtn.addEventListener('click', () => { state.q = ''; q.value = ''; filters.forEach(([k]) => state[k] = ''); update(true); });
    more.addEventListener('click', () => { const o = flt.classList.toggle('open'); more.setAttribute('aria-expanded', o); });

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
    host.querySelector('[data-z=in]').addEventListener('click', () => goTo(zoomAt(0.6)));
    host.querySelector('[data-z=out]').addEventListener('click', () => goTo(zoomAt(1 / 0.6)));
    host.querySelector('[data-z=fit]').addEventListener('click', fit);
    const ptrs = new Map();
    let start = null;
    svg.addEventListener('pointerdown', e => {
      active = true; ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = false;
      start = { vb: { ...vb }, pts: [...ptrs.values()].map(p => [...p]) }; cancelAnimationFrame(anim);
    });
    svg.addEventListener('pointermove', e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      const b = svg.getBoundingClientRect(), now = [...ptrs.values()];
      if (now.length === 1 && start.pts.length === 1) {
        const dx = now[0][0] - start.pts[0][0], dy = now[0][1] - start.pts[0][1];
        if (!moved && Math.hypot(dx, dy) < 6) return;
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
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => setVB(clampVB(vb))).observe(svg);
    update(false);
    setVB(clampVB(vb));
    fit();
  };

  hosts.forEach(h => { h.innerHTML = '<p class="ev-loading">Loading events…</p>'; });
  fetch(new URL('data/events.json', SITE), { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => { const all = normalize(Array.isArray(d) ? d : d.events); hosts.forEach(h => build(h, all)); })
    .catch(() => hosts.forEach(h => { h.innerHTML = '<p class="ev-loading">The events could not be loaded. Please refresh the page.</p>'; }));
})();
