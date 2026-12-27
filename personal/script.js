/* Software & UX portfolio — small, dependency-free behaviour:
   hero entrance, scroll reveals, footer year, and the contact form (Formspree + mailto fallback). */
(() => {
  window.__site = true;
  const root = document.documentElement;

  // Hero entrance: start once fonts are ready (or after 600 ms) so the masked lines don't jump.
  const start = () => root.classList.add('ready');
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(start);
  } else {
    start();
  }

  // Scroll reveals.
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Contact form: Formspree, with a mailto fallback if the endpoint isn't set.
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzdwokqp';
  const CONTACT_EMAIL = 'swnssoe@gmail.com';
  const form = document.getElementById('contact-form');
  if (!form) return;
  const btn = form.querySelector('button[type="submit"]');
  const note = document.getElementById('form-note');
  const label = btn ? btn.textContent : '';
  let state = 'idle'; // idle | sending | sent | error

  // Honeypot field that bots fill in and people never see.
  const hp = document.createElement('input');
  hp.type = 'text'; hp.name = '_gotcha'; hp.tabIndex = -1; hp.autocomplete = 'off';
  hp.setAttribute('aria-hidden', 'true');
  hp.style.cssText = 'position:absolute;left:-9999px;opacity:0';
  form.appendChild(hp);

  const say = (text, cls) => { if (note) { note.textContent = text; note.className = 'form-note' + (cls ? ' ' + cls : ''); } };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state === 'sending' || state === 'sent') return;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    state = 'sending';
    if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }
    say('');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        state = 'sent';
        form.reset();
        if (btn) btn.textContent = 'Sent, thank you';
        say("Thanks! I'll get back to you soon.", 'ok');
        return;
      }
      throw new Error('status ' + res.status);
    } catch (err) {
      console.error('[contact-form]', err);
      state = 'error';
      if (btn) { btn.textContent = label; btn.disabled = false; }
      say(`That didn't send. Try again, or email ${CONTACT_EMAIL}.`, 'err');
    }
  });
})();

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
