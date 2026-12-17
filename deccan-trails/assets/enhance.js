/* Second pass: tour pages, season finder, polish. Runs after the main page script. */
(() => {
  const SMALL = id => IMG(id, 1);
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const byId = id => TOURS.find(t => t.id === id);

  /* ---------- intro only plays once per visit ---------- */
  try { sessionStorage.setItem('dtIntro', '1'); } catch (e) {}
  if (document.documentElement.classList.contains('skip') && document.getElementById('intro')) { ready(); intro.remove(); }

  /* ---------- hero: caption, pause when off screen ---------- */
  frame.insertAdjacentHTML('beforeend', '<button class="hero-tagline" data-tour="meghalaya"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" stroke="currentColor" stroke-width="2"/></svg>Nohkalikai Falls, Meghalaya</button>');
  new IntersectionObserver(([e]) => { if (reduce || !himg.src) return; e.isIntersecting ? himg.play().catch(() => {}) : himg.pause(); }).observe(frame);

  /* ---------- word-by-word headlines ---------- */
  const splitWords = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (!w.trim()) return f.append(' ');
          const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s);
        });
        n.replaceWith(f);
      } else if (n.nodeName !== 'BR') splitWords(n);
    });
  };
  if (!reduce) $$('h2.rv:not(.reflect), .esc-head h2, .cta h2').forEach(h => {
    splitWords(h); $$('.w', h).forEach((w, i) => w.style.setProperty('--i', i));
    h.classList.add('split', 'rv');
    if (!h.classList.contains('in')) io.observe(h);
  });

  /* ---------- season finder over the destination carousel ---------- */
  const head = $('.pop-head');
  head.firstElementChild.outerHTML = `<div><h2 class="h2 rv in"><b>Where to go</b> month by month</h2><p class="pop-sub" id="popSub"></p></div>`;
  head.insertAdjacentHTML('afterend', `<div class="months" id="months" role="group" aria-label="When are you travelling?">${NAMES.map((m, i) => `<button type="button" data-m="${i + 1}" aria-pressed="false">${m}</button>`).join('')}</div>`);
  const LONG = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const listNames = arr => arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
  const card = (t, i, why, pic, im = pic || t.img) => `<button class="dcard${why ? ' pick' : ''}" style="--d:${Math.min(i, 4) * .07}s" data-tour="${t.id}"><span class="im"><img loading="lazy" alt="${t.title}" src="${IMG(im)}" srcset="${SMALL(im)} 700w, ${IMG(im)} 1200w" sizes="(max-width:760px) 72vw, 25vw"></span><span class="flag">${why ? 'Our pick' : 'Also at its best'}</span><span class="cap"><b>${t.title}</b><span>${why || nd(t.dur) + ', best ' + t.bestText}</span><em>From <strong>${inr(t.price)}</strong></em></span></button>`;
  function showMonth(m) {
    $$('.months button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === m));
    const row = $('#months'), on = $(`.months button[data-m="${m}"]`);
    if (row && on) row.scrollLeft += on.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - on.offsetWidth) / 2;
    const picks = (window.MONTH_PICKS[m] || []).map(([id, why, pic]) => [byId(id), why, pic]).filter(p => p[0]);
    const ids = picks.map(p => p[0].id);
    const also = TOURS.filter(t => !ids.includes(t.id) && t.season.peak.includes(m));
    $('#popSub').innerHTML = `Our three picks for <b>${LONG[m - 1]}</b> and why${also.length ? `, then ${also.length} more trip${also.length > 1 ? 's' : ''} at their best.` : '.'}`;
    track.innerHTML = picks.map(([t, why, pic], i) => card(t, i, why, pic)).join('') + also.map((t, i) => card(t, i + 3)).join('');
    const skip = [];
    TOURS.forEach(t => t.season.off.forEach(([ms, why]) => { if (ms.includes(m)) skip.push(`<b>${t.title}</b> (${why})`); }));
    $('#skip').innerHTML = skip.length ? `<span>Not in ${LONG[m - 1]}</span>${listNames(skip)}.` : '';
    track.scrollLeft = 0;
  }
  track.insertAdjacentHTML('afterend', '<p class="mskip" id="skip" aria-live="polite"></p>');
  $$('.months button').forEach(b => b.addEventListener('click', () => showMonth(+b.dataset.m)));
  showMonth(new Date().getMonth() + 1);

  /* ---------- destination dropdown with photos ---------- */
  const toIn = $('#toIn');
  toIn.removeAttribute('list');
  toIn.setAttribute('role', 'combobox'); toIn.setAttribute('aria-expanded', 'false'); toIn.setAttribute('aria-controls', 'dd');
  toIn.closest('.fld').insertAdjacentHTML('beforeend', '<div class="dd" id="dd" role="listbox"></div>');
  const dd = $('#dd');
  const open = o => { dd.classList.toggle('open', o); toIn.setAttribute('aria-expanded', o); };
  const fill = () => {
    if (mode !== 'packages') return open(false);
    const k = toIn.value.trim().toLowerCase();
    const hits = TOURS.filter(t => !k || (t.title + ' ' + t.places).toLowerCase().includes(k)).slice(0, 7);
    dd.innerHTML = hits.map(t => `<button type="button" role="option" data-v="${t.title}"><img alt="" src="${SMALL(t.img)}"><span>${t.title}<small>${nd(t.dur)}, from ${inr(t.price)}</small></span></button>`).join('');
    open(hits.length > 0);
  };
  toIn.addEventListener('focus', fill);
  toIn.addEventListener('input', fill);
  toIn.addEventListener('keydown', e => {
    const items = $$('button', dd); if (!items.length || !dd.classList.contains('open')) return;
    let i = items.findIndex(b => b.classList.contains('hi'));
    if (e.key === 'Escape') return open(false);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); i = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((b, k) => b.classList.toggle('hi', k === i)); }
    if (e.key === 'Enter' && i > -1) { e.preventDefault(); items[i].click(); }
  });
  dd.addEventListener('mousedown', e => e.preventDefault());
  dd.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; toIn.value = b.dataset.v; open(false); });
  toIn.addEventListener('blur', () => open(false));

  /* ---------- tour page ---------- */
  document.body.insertAdjacentHTML('beforeend', `<div class="tp" id="tp" role="dialog" aria-modal="true" aria-labelledby="tpTitle"><div class="tp-bg" data-tp-close></div><div class="tp-panel" id="tpPanel" data-lenis-prevent></div></div>`);
  const tp = $('#tp'), panel = $('#tpPanel');
  let tpPax = 2, tpTour = null, tpFrom = null;
  const tpTotal = () => { $('#tpN').textContent = tpPax; $('#tpSum').textContent = inr(Math.round(tpPax * tpTour.price * 1.05)); };
  function openTour(id, fromPop) {
    const t = byId(id); if (!t) return;
    tpTour = t; tpFrom = document.activeElement; tpPax = pax;
    panel.innerHTML = `<button class="tp-x" data-tp-close aria-label="Close tour"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
      <div class="tp-hero"><img alt="${t.title}" src="${IMG(t.img)}"><div><small>${t.tag}, ${nd(t.dur)}</small><h2 id="tpTitle">${t.title}</h2><p>${t.places}</p></div></div>
      <div class="tp-body"><div>
        <div class="tp-facts"><div><small>Duration</small>${nd(t.dur)}</div><div><small>Pace</small>${t.pace}<span class="sub">${window.PACE[t.pace]}</span></div><div><small>Best time</small>${t.bestText}</div><div><small>Getting there</small>${t.getThere}</div></div>
        <h3>When to go</h3>
        <div class="mstrip" role="img" aria-label="Best months: ${t.bestText}">${NAMES.map((n, i) => `<span class="${t.season.peak.includes(i + 1) ? 'peak' : t.season.good.includes(i + 1) ? 'good' : 'off'}">${n}</span>`).join('')}</div>
        <p class="mkey"><span class="peak">At its best</span><span class="good">Good</span><span class="off">Not ideal</span></p>
        ${t.season.off.length ? `<p class="moff">${t.season.off.map(([ms, why]) => `<b>${ms.length > 1 ? NAMES[ms[0] - 1] + ' to ' + NAMES[ms[ms.length - 1] - 1] : NAMES[ms[0] - 1]}:</b> ${why}.`).join(' ')}</p>` : ''}
        ${t.note ? `<p class="tp-note">${t.note}</p>` : ''}
        <h3>Day by day</h3>
        <ol class="tl">${t.days.map((d, i) => `<li><i>${i + 1}</i><div><b>${d[0]}</b><span>${d[1]}</span></div></li>`).join('')}</ol>
        <div class="inex"><div class="y"><h3>Included</h3><ul>${t.incl.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="n"><h3>Not included</h3><ul>${t.excl.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
      </div>
      <aside class="book"><small>Starting from</small><div class="pp">${inr(t.price)}</div><small>${basis(t)}</small>
        <div class="row"><span>Travellers</span><div class="stepper"><button type="button" id="tpM" aria-label="Fewer travellers">−</button><output id="tpN">2</output><button type="button" id="tpP" aria-label="More travellers">+</button></div></div>
        <div class="row" style="margin-top:0"><span>Total with 5% GST</span><span class="tot" id="tpSum"></span></div>
        <button class="btn btn-lime" id="tpGo">Plan this trip</button>${window.SITE && SITE.whatsapp ? `<a class="btn btn-line" target="_blank" rel="noopener" href="https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Deccan Trails, I would like to know more about ' + t.title + ' (' + nd(t.dur) + ').')}">Ask on WhatsApp</a>` : ''}
        <p class="fine">You choose the dates. Every day of the plan can be changed.</p></aside></div>`;
    tpTotal();
    $('#tpM').onclick = () => { tpPax = Math.max(1, tpPax - 1); tpTotal(); };
    $('#tpP').onclick = () => { tpPax = Math.min(40, tpPax + 1); tpTotal(); };
    $('#tpGo').onclick = () => { openModal(`${t.title} (${nd(t.dur)})`); $('#enqForm').pax.value = tpPax <= 4 ? String(tpPax) : tpPax <= 8 ? '5 to 8' : '9+ (group)'; };
    panel.scrollTop = 0;
    tp.classList.add('open'); document.body.style.overflow = 'hidden'; lenis && lenis.stop();
    if (!fromPop) try { history.pushState({ tour: id }, '', '#tour-' + id); } catch (e) {}
    setTimeout(() => $('.tp-x', panel).focus({ preventScroll: true }), 80);
  }
  function closeTour() { if (history.state && history.state.tour) history.back(); else hideTour(); }
  addEventListener('popstate', e => { const s = e.state; if (s && s.tour) openTour(s.tour, true); else if (tp.classList.contains('open')) hideTour(); });
  function hideTour() { tp.classList.remove('open'); document.body.style.overflow = ''; lenis && lenis.start(); if (tpFrom && tpFrom.isConnected) tpFrom.focus({ preventScroll: true }); }
  tp.addEventListener('click', e => { if (e.target.closest('[data-tp-close]')) closeTour(); });
  // Any tour card opens its page. Runs before the older "enquire" handlers.
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-tour], .pcard[id^="t-"]'); if (!c) return;
    e.preventDefault(); e.stopPropagation();
    openTour(c.dataset.tour || c.id.slice(2));
  }, true);

  /* Keep keyboard focus inside whichever dialog is open */
  document.addEventListener('keydown', e => {
    const box = modal.classList.contains('open') ? sheet : tp.classList.contains('open') ? panel : null;
    if (!box) return;
    if (e.key === 'Escape' && box === panel) return closeTour();
    if (e.key !== 'Tab') return;
    const f = [...box.querySelectorAll('button,a[href],input,select,textarea')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  $$('.acard[data-tour]').forEach(c => { const t = byId(c.dataset.tour), s = $('.t small', c); if (t && s) s.textContent = 'Best: ' + t.bestText.split(',')[0]; });

  /* ---------- testimonials: trip photos ---------- */
  const TRIP = ['kashmir','ladakh','kedarnath','goa','kerala','golden','ajanta','andaman'];
  $$('.av-in').forEach((a, i) => { const t = byId(TRIP[i]); if (t) a.style.backgroundImage = `url(${SMALL(t.img)})`; });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce && fine) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    lenis.on('scroll', onScroll);
    // Pop-up lists scroll on their own.
    $$('.dd,.sheet').forEach(el => el.setAttribute('data-lenis-prevent', ''));
    // Sideways rows: only a sideways swipe scrolls the row natively. Vertical wheel always goes to smooth scroll,
    // so the page never switches between smooth and instant scrolling as the cursor crosses the cards.
    $$('.track,.months').forEach(el => el.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) el.setAttribute('data-lenis-prevent-wheel', '');
      else el.removeAttribute('data-lenis-prevent-wheel');
    }, { capture: true, passive: true }));
  }

  /* ---------- progress bar, hiding nav, current section ---------- */
  const bar = document.createElement('div'); bar.className = 'progress'; document.body.append(bar);
  const links = $$('.links a').filter(a => a.getAttribute('href').length > 1);
  const secs = links.map(a => $(a.getAttribute('href')));
  let lastY = 0;
  function chrome() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    const past = y > scene.offsetHeight - innerHeight;
    nav.classList.toggle('away', past && y > lastY + 2 && !mm.classList.contains('open'));
    if (y < lastY - 2 || !past) nav.classList.remove('away');
    lastY = y;
    let best = -1, bestTop = -Infinity;
    secs.forEach((s, i) => { if (!s) return; const top = s.getBoundingClientRect().top; if (top < innerHeight * .4 && top > bestTop) { bestTop = top; best = i; } });
    links.forEach((a, i) => a.classList.toggle('cur', i === best));
    const mb = $('#mbar'); if (mb) mb.classList.toggle('on', y > innerHeight * .9 && y < max - 500);
  }
  addEventListener('scroll', () => requestAnimationFrame(chrome), { passive: true });
  chrome();

  /* ---------- phone action bar ---------- */
  document.body.insertAdjacentHTML('beforeend', `<div class="mbar" id="mbar"><a class="btn btn-line" id="mbarCall" hidden href="#">Call</a><button class="btn btn-lime" data-enquire>Plan my trip</button></div>`);
  bindEnquire($('#mbar [data-enquire]'));

  /* ---------- deep link: #tour-kashmir opens that tour ---------- */
  const m = /^#tour-([a-z]+)$/.exec(location.hash);
  if (m) setTimeout(() => { openTour(m[1], true); try { history.replaceState({ tour: m[1] }, '', location.hash); } catch (e) {} }, 400);
})();
