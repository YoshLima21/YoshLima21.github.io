/* Builds a project page from PROJECT_PAGES (projects.js).
   The page only needs <body data-project="slug"> and <main id="project">. */
{
  const slug = document.body.dataset.project;
  const all = typeof PROJECT_PAGES !== 'undefined' ? PROJECT_PAGES : [];
  const idx = all.findIndex(p => p.slug === slug);
  const p = all[idx];
  const main = document.getElementById('project');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  const KIND = { news: 'News', site: 'Website', data: 'Open data', paper: 'Paper', video: 'Video', award: 'Award', social: 'Social' };

  if (!p || !main) {
    if (main) main.innerHTML = `<section class="band"><div class="wrap"><h1>Project not found</h1><p><a href="../index.html#research">Back to all projects</a></p></div></section>`;
  } else {
    document.title = `${p.title.replace(/<[^>]+>/g, '')} · Yoshua E. Lima-Carmona`;
    const cover = p.cover || `../assets/projects/${p.slug}.jpg`;
    const sections = [];
    const add = (id, kick, title, body, extraClass = '') => sections.push({ id, kick, title, body, extraClass });

    /* overview */
    const facts = (p.facts || []).length ? `<dl class="p-facts">${p.facts.map(f => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}</dl>` : '';
    const kws = (p.keywords || []).length ? `<div class="p-kw"><span>Keywords</span><ul class="chips">${p.keywords.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>` : '';
    add('overview', 'Overview', 'About the project',
      `<div class="p-grid"><div class="p-text">${(p.description || []).map(d => `<p>${d}</p>`).join('')}</div><aside>${facts}${kws}</aside></div>`);

    /* people */
    if ((p.people || []).length) add('people', 'Collaborators', 'Who it is made with',
      `<ul class="people">${p.people.map(m => `<li>${m.url ? `<a href="${esc(m.url)}"><b>${esc(m.name)}</b></a>` : `<b>${esc(m.name)}</b>`}<span>${esc(m.role || '')}</span></li>`).join('')}</ul>`);

    /* publications */
    if ((p.publications || []).length) add('publications', 'Publications', 'Related publications',
      `<ol class="pubs">${p.publications.map(x => `<li><span class="yr">${esc(x.year || '')}</span><div>
        <a class="t" href="${esc(x.url)}">${esc(x.title)}</a>
        <span class="a">${x.authors || ''} ${x.venue ? `<span class="v">${esc(x.venue)}</span>.` : ''}</span></div></li>`).join('')}</ol>`);

    /* gallery */
    const photos = p.photos || [];
    if (p.flickr || photos.length) {
      const fl = p.flickr ? `<div class="flickr">
          <div class="flickr-frame"><iframe src="https://embedr.flickr.com/photosets/${esc(p.flickr.id)}" title="${esc(p.title)} photo album on Flickr" loading="lazy" allowfullscreen></iframe></div>
          <a class="btn main" href="${esc(p.flickr.url)}">View the full album on Flickr</a>
        </div>` : '';
      const ph = photos.length ? `<div class="p-photos">${photos.map(src => `<a href="../${esc(src)}"><img src="../${esc(src)}" alt="" loading="lazy"></a>`).join('')}</div>` : '';
      add('gallery', 'Gallery', 'Photos', fl + ph);
    }

    /* videos */
    const yt = p.youtube || [], ig = p.instagram || [];
    if (yt.length || ig.length) add('videos', 'Watch', 'Videos',
      `<div class="p-videos">${yt.map(id => `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}" title="${esc(p.title)} video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`).join('')}
       ${ig.map(u => `<div class="vid ig"><iframe src="${esc(u.replace(/\/?$/, '/'))}embed/" title="${esc(p.title)} on Instagram" loading="lazy" allowfullscreen></iframe></div>`).join('')}</div>`);

    /* events: filled by atlas.js with this project locked */
    const hasEvents = typeof EVENTS !== 'undefined' && typeof eventProjects === 'function' && EVENTS.some(e => eventProjects(e).includes(p.title));
    if (hasEvents) add('conferences', 'Talks &amp; Performances', 'Where it has been shown', `
      <div class="atlas" data-project="${esc(p.title)}">
        <div class="filters" role="group" aria-label="Filter events">
          <label><span>Type</span><select id="f-kind"></select></label>
          <label><span>Year</span><select id="f-year"></select></label>
          <label><span>Country</span><select id="f-country"></select></label>
          <label><span>City</span><select id="f-city"></select></label>
          <label><span>Project</span><select id="f-project"></select></label>
          <div class="f-end"><span id="f-count" aria-live="polite"></span><button type="button" id="f-clear" hidden>Clear filters</button></div>
        </div>
        <div class="atlas-body">
          <div class="map">
            <svg id="map-svg" viewBox="0 30 1000 680" role="group" aria-label="World map of this project's events. Drag to move, use the buttons or Ctrl and scroll to zoom, and choose a city to filter."><g id="land"></g><g id="pins"></g></svg>
            <div class="map-ctl"><button type="button" id="z-in" aria-label="Zoom in">+</button><button type="button" id="z-out" aria-label="Zoom out">&minus;</button><button type="button" id="z-fit">Fit</button></div>
            <div class="map-tip" id="map-tip" hidden></div>
          </div>
          <ol class="tl ev" id="ev-list"></ol>
        </div>
      </div>`);

    /* links */
    if ((p.links || []).length) add('links', 'More', 'Links and press',
      `<ul class="p-links">${p.links.map(l => `<li><a href="${esc(l.url)}"><span class="k">${esc(KIND[l.kind] || 'Link')}</span><b>${esc(l.label)}</b><small>${esc(host(l.url))}</small></a></li>`).join('')}</ul>`);

    /* related projects: most shared keywords */
    const kwSet = new Set((p.keywords || []).map(k => k.toLowerCase()));
    const related = all.filter(o => o !== p).map((o, i) => ({ o, i, n: (o.keywords || []).filter(k => kwSet.has(k.toLowerCase())).length }))
      .filter(r => r.n > 0).sort((a, b) => b.n - a.n || a.i - b.i).slice(0, 3).map(r => r.o);
    if (related.length) add('related', 'Keep exploring', 'Related projects',
      `<div class="cards rel">${related.map(o => `<article class="card photo">
        <img class="bg" src="../assets/projects/${esc(o.slug)}.jpg" alt="" loading="lazy" onerror="this.remove()">
        <a class="stretch" href="${esc(o.slug)}.html" aria-label="Open ${esc(o.title)}"></a>
        <div class="txt"><span class="k">${esc(o.tags || '')}</span><h3>${esc(o.title)}</h3><p>${o.summary || ''}</p></div></article>`).join('')}</div>`);

    const prev = all[(idx - 1 + all.length) % all.length], next = all[(idx + 1) % all.length];
    const quick = [p.flickr && { label: 'Photos', href: '#gallery' }, (p.publications || []).length && { label: 'Publications', href: '#publications' }, hasEvents && { label: 'Events map', href: '#conferences' }].filter(Boolean);

    main.innerHTML = `
      <section class="p-hero">
        <img class="bg" src="${esc(cover)}" alt="" onerror="this.remove()">
        <div class="wrap">
          <a class="back" href="../index.html#research">&larr; All projects</a>
          <span class="k">${esc(p.tags || '')}</span>
          <h1>${esc(p.title)}</h1>
          <p class="sub">${p.summary || ''}</p>
          ${quick.length ? `<div class="btns">${quick.map((q, i) => `<a class="btn${i ? '' : ' main'}" href="${q.href}">${q.label}</a>`).join('')}</div>` : ''}
        </div>
      </section>
      ${sections.map((s, i) => `
      <section class="band${i % 2 ? ' alt' : ''} ${s.extraClass}" id="${s.id}">
        <div class="wrap">
          <span class="kick">${s.kick}</span>
          <h2>${s.title}</h2>
          ${s.id === 'conferences' ? '<p class="lede">This list comes from the events map on the main page, so new events show up here too.</p>' : ''}
          ${s.body}
        </div>
      </section>`).join('')}
      <nav class="p-nav band" aria-label="More projects"><div class="wrap">
        <a href="${esc(prev.slug)}.html"><span>&larr; Previous project</span><b>${esc(prev.title)}</b></a>
        <a href="../index.html#research" class="mid">All projects</a>
        <a href="${esc(next.slug)}.html" class="nx"><span>Next project &rarr;</span><b>${esc(next.title)}</b></a>
      </div></nav>`;
  }

  const h = document.querySelector('header');
  if (h) { const on = () => h.classList.toggle('solid', scrollY > 40); addEventListener('scroll', on, { passive: true }); on(); }
}
