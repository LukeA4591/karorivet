// Karori & Island Bay Vet Clinics — site behaviour
(function () {
  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // Opening hours (24h, NZ time). [open, close] per day, Sunday = 0. null = closed.
  const HOURS = {
    karori: [[9, 18], [8, 19.5], [8, 19.5], [8, 19.5], [8, 19.5], [8, 19.5], [9, 18]],
    islandbay: [null, [8, 18.5], [8, 19], [8, 19], [8, 19], [8, 17.5], [9, 12]]
  };
  const fmt = (h) => {
    const hr = Math.floor(h), min = Math.round((h - hr) * 60);
    const ap = hr >= 12 ? 'pm' : 'am', h12 = ((hr + 11) % 12) + 1;
    return h12 + (min ? '.' + String(min).padStart(2, '0') : '') + ap;
  };
  let now;
  try {
    const parts = new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    now = { day: days[get('weekday')], time: +get('hour') + get('minute') / 60 };
  } catch (e) {
    const d = new Date(); now = { day: d.getDay(), time: d.getHours() + d.getMinutes() / 60 };
  }
  document.querySelectorAll('[data-status]').forEach((el) => {
    const h = HOURS[el.dataset.status];
    if (!h) return;
    const today = h[now.day];
    if (today && now.time >= today[0] && now.time < today[1]) {
      el.classList.add('open');
      el.textContent = 'Open now · closes ' + fmt(today[1]);
    } else {
      el.classList.add('closed');
      // find next opening
      for (let i = 0; i < 8; i++) {
        const d = (now.day + i) % 7, slot = h[d];
        if (slot && (i > 0 || now.time < slot[0])) {
          const label = i === 0 ? 'today' : i === 1 ? 'tomorrow' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d];
          el.textContent = 'Closed · opens ' + label + ' ' + fmt(slot[0]);
          break;
        }
      }
    }
  });
  document.querySelectorAll('.hours tr[data-days]').forEach((tr) => {
    if (tr.dataset.days.split(',').map(Number).includes(now.day)) tr.classList.add('today');
  });

  // Forms: set data-endpoint on a <form> (e.g. a Formspree URL) to enable online sending.
  document.querySelectorAll('form[data-endpoint]').forEach((form) => {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const show = (cls, text) => { msg.className = 'form-msg show ' + cls; msg.textContent = text; };
      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        show('err', 'Online forms are not connected yet. Please call Karori on 04 476 3555 or Island Bay on 04 383 6012.');
        return;
      }
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
        form.reset();
        show('ok', form.dataset.success || 'Thanks! We have received your details.');
      } catch (err) {
        show('err', 'Sorry, something went wrong. Please call us instead.');
      }
    });
  });

  // Reveal on scroll
  const io = 'IntersectionObserver' in window && new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
