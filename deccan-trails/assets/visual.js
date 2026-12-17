/* Visual redesign pass. Runs after enhance.js. */
(() => {
  const PLANE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.5 11.2 21.5 3l-6.6 18.2-3.7-7.6z"/></svg>';
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- rotating destination in the headline ---------- */
  const rot = $('#rot');
  // Long names would add a fourth headline line on phones and push the page around.
  const WORDS = innerWidth <= 760 ? ['India,', 'Kashmir,', 'Kerala,', 'Ladakh,', 'Goa,'] : ['India,', 'Kashmir,', 'Kerala,', 'Ladakh,', 'Rajasthan,', 'Meghalaya,', 'Goa,'];
  if (rot && !reduce) {
    let i = 0;
    const measure = t => { const s = document.createElement('span'); s.textContent = t; s.style.cssText = 'position:absolute;visibility:hidden'; rot.append(s); const w = s.offsetWidth; s.remove(); return w; };
    const pad = () => parseFloat(getComputedStyle(rot).paddingRight);
    rot.style.width = measure(WORDS[0]) + pad() + 'px';
    setInterval(() => {
      if (document.hidden || scrollY > innerHeight || window.motionPaused) return;
      i = (i + 1) % WORDS.length;
      const old = rot.querySelector('span:not(.out)');
      if (old) { old.className = 'out'; setTimeout(() => old.remove(), 650); }
      const n = document.createElement('span'); n.className = 'inn'; n.textContent = WORDS[i]; rot.append(n);
      rot.style.width = measure(WORDS[i]) + pad() + 'px';
    }, 2300);
    addEventListener('resize', () => { rot.style.width = measure(WORDS[i]) + pad() + 'px'; });
  }

  /* ---------- transparent nav while over the hero ---------- */
  // The menu turns transparent only once the opening fog has cleared, so it is never white on white.
  setTimeout(() => document.body.classList.add('navlive'), document.documentElement.classList.contains('skip') ? 300 : 3400);
  const navOver = () => nav.classList.toggle('over', frame.getBoundingClientRect().bottom > 70);

  /* ---------- lime marquee ---------- */
  const NAMES = ['Kashmir', 'Ladakh', 'Kerala', 'Goa', 'Andaman', 'Rajasthan', 'Varanasi', 'Meghalaya', 'Kedarnath', 'Ellora'];
  const strip = NAMES.map(n => `<span>${n}</span>${PLANE}`).join('');
  $('#destinations').insertAdjacentHTML('beforebegin', `<div class="band" aria-hidden="true"><div class="band-w" id="bandW"><div class="band-t"><div class="band-s">${strip}</div><div class="band-s">${strip}</div></div></div></div>`);
  const bandW = $('#bandW');

  /* ---------- colour bands ---------- */
  $('.pop-head').closest('section').classList.add('sec-dark');

  /* ---------- giant footer wordmark ---------- */
  $('.f-land').insertAdjacentHTML('beforeend', '<div class="bigmark" aria-hidden="true">deccan trails</div>');

  /* ---------- scroll effects: marquee leans with scroll speed, only while scrolling ---------- */
  let last = scrollY, lean = 0, running = false;
  function tick() {
    const d = scrollY - last; last = scrollY;
    lean += (clamp(d * .22, -9, 9) - lean) * .12;
    if (!reduce) bandW.style.transform = `skewX(${(-lean).toFixed(2)}deg)`;
    navOver();
    if (Math.abs(lean) > .05 || Math.abs(d) > 0) requestAnimationFrame(tick); else running = false;
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', kick, { passive: true });
  navOver();

})();

/* ---------- review fixes ---------- */
(() => {
  const S = window.SITE || {};
  const digits = v => (v || '').replace(/[^0-9+]/g, '');

  /* Contact buttons appear only when real details are set */
  if (S.phone) {
    [['#navCall', 'Call us'], ['#ctaCall', 'Call ' + S.phone], ['#mbarCall', 'Call']].forEach(([sel, label]) => {
      const a = $(sel); if (a) { a.href = 'tel:' + digits(S.phone); a.textContent = label; a.hidden = false; }
    });
  }
  const contact = $('#fContact');
  if (contact) {
    const lines = [];
    if (S.address) lines.push(S.address);
    if (S.phone) lines.push(S.phone);
    if (S.email) lines.push(S.email);
    contact.innerHTML = lines.map(l => `<span>${l}</span>`).join('');
    contact.hidden = !lines.length;
  }
  const socials = $('#socials');
  if (socials) {
    const map = { Instagram: S.instagram, Facebook: S.facebook, WhatsApp: S.whatsapp && 'https://wa.me/' + digits(S.whatsapp).replace('+', ''), YouTube: S.youtube };
    let any = false;
    $$('a', socials).forEach(a => { const url = map[a.getAttribute('aria-label')]; if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; any = true; } else a.remove(); });
    socials.hidden = !any;
  }
  if (S.whatsapp) {
    document.body.insertAdjacentHTML('beforeend', `<a class="wa" href="https://wa.me/${digits(S.whatsapp).replace('+', '')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></a>`);
  }

  /* Enquiry: WhatsApp first, email second. The thank-you only shows once one of them has opened. */
  const form = $('#enqForm');
  const wa = digits(S.whatsapp).replace('+', '');
  const doneP = $('.done p', sheet);
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) return form.reportValidity();
    const d = new FormData(form);
    const text = ['Hello Deccan Trails, I would like to plan a trip.', 'Name: ' + d.get('name'), 'Mobile: ' + d.get('phone'), d.get('trip') && 'Trip: ' + d.get('trip'), 'When: ' + (d.get('date') || 'Not sure yet'), 'Travellers: ' + d.get('pax') + ', ' + d.get('who'), d.get('msg') && 'Notes: ' + d.get('msg')].filter(Boolean).join('\n');
    if (wa) {
      window.open('https://wa.me/' + wa + '?text=' + encodeURIComponent(text), '_blank');
      doneP.textContent = 'WhatsApp has opened with your details. Press send there and we reply with a plan.';
    } else if (S.email) {
      location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Trip enquiry from ' + d.get('name')) + '&body=' + encodeURIComponent(text);
      doneP.textContent = 'Your email app has opened with your details. Press send there and we reply with a plan.';
    } else {
      console.warn('Deccan Trails: set SITE.whatsapp or SITE.email in assets/tours.js so enquiries are delivered.');
      doneP.textContent = 'This website is a prototype under construction, so your enquiry was not sent to anyone.';
    }
    const rows = [['Trip', d.get('trip') || 'Open to ideas'], ['When', d.get('date') || 'Not sure yet'], ['Travellers', d.get('pax') + ', ' + d.get('who')]];
    let sum = $('.dsum', sheet);
    if (!sum) { doneP.insertAdjacentHTML('beforebegin', '<dl class="dsum"></dl>'); sum = $('.dsum', sheet); }
    sum.innerHTML = rows.map(([k]) => `<div><dt>${k}</dt><dd></dd></div>`).join('');
    $$('dd', sum).forEach((dd, i) => { dd.textContent = rows[i][1]; });
    $('#doneT').textContent = 'Thank you, ' + String(d.get('name')).trim().split(' ')[0] + '!';
    sheet.classList.add('sent');
  });

  /* Travel month: the next twelve months, so it works in every browser */
  const MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const when = $('#mWhen'), t0 = new Date();
  for (let k = 0; k < 12; k++) { const dt = new Date(t0.getFullYear(), t0.getMonth() + k, 1); when.insertAdjacentHTML('beforeend', `<option>${MN[dt.getMonth()]} ${dt.getFullYear()}</option>`); }

  /* Indian mobile numbers only, and no dates in the past */
  const phoneIn = form.phone;
  phoneIn.removeAttribute('pattern');
  const checkPhone = () => {
    const n = phoneIn.value.replace(/[\s-]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0)/, '');
    phoneIn.setCustomValidity(/^[6-9]\d{9}$/.test(n) && !/^(\d)\1{9}$/.test(n) ? '' : 'Please enter a 10-digit Indian mobile number.');
  };
  phoneIn.addEventListener('input', checkPhone); checkPhone();
  const dIn = $('#dateIn');
  dIn.addEventListener('change', () => { if (dIn.value && dIn.value < dIn.min) dIn.value = dIn.min; });

  /* One control pauses everything that moves on its own */
  window.motionPaused = false;
  const band = $('.band');
  frame.insertAdjacentHTML('beforeend', '<button class="motion-btn" id="motionBtn" aria-pressed="false" aria-label="Pause moving content"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg></button>');
  const mBtn = $('#motionBtn');
  const _jr = jRestart;
  jRestart = () => { clearInterval(jTimer); if (!window.motionPaused) _jr(); };
  mBtn.addEventListener('click', () => {
    const p = window.motionPaused = !window.motionPaused;
    mBtn.setAttribute('aria-pressed', p); mBtn.setAttribute('aria-label', p ? 'Play moving content' : 'Pause moving content');
    mBtn.innerHTML = p ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
    p ? himg.pause() : himg.play().catch(() => {});
    band.classList.toggle('paused', p);
    document.body.classList.toggle('still', p);
    jRestart();
  });
  if (reduce) mBtn.click();

  /* Hidden reviews section: stop its timer */
  clearInterval(rTimer);

  /* Carousel arrows switch off at either end */
  const prevB = $('#tPrev'), nextB = $('#tNext');
  const arrows = () => { prevB.disabled = track.scrollLeft < 4; nextB.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; };
  track.addEventListener('scroll', arrows, { passive: true });
  new MutationObserver(arrows).observe(track, { childList: true });
  arrows();
})();
