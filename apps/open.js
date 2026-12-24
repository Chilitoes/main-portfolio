// Opening an app: its icon on this page grows over the whole screen in the app's colour, and the app
// appears from it. Back shrinks the app into the same icon. The browser does it with a view transition
// between the two pages; one that can't (or a person who prefers less motion) gets the plain link.
// The app's half is the "Opened from the Apps page" block in its stylesheet.
(() => {
  const page = (url) => url.split(/[?#]/)[0];
  const box = (n) => n.getBoundingClientRect();
  // How much of an icon is on screen (0 to 1).
  const shown = (n) => {
    const r = box(n), w = Math.min(r.right, innerWidth) - Math.max(r.left, 0), h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    return w > 0 && h > 0 ? (w * h) / (r.width * r.height) : 0;
  };
  // The icon that stands for a link.
  const iconOf = (a) => [...a.closest('.hero-app, .app-head, .hobby').querySelectorAll('.icon, .hobby-icon, .hero-app-main img')].find((n) => shown(n) > 0.6);
  let clicked = null;
  addEventListener('click', (e) => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; clicked = e.target.closest && e.target.closest('a[href]'); }, true);
  const find = (url) => {
    const all = [...document.querySelectorAll('.open, .hero-app-go')].filter((a) => page(a.href) === page(url));
    for (const a of all.includes(clicked) ? [clicked, ...all] : all) { const icon = iconOf(a); if (icon) return icon; }
    return null;
  };

  // While the browser takes its pictures, a layer over the page holds the real icon, `size` px large and with
  // its middle where it stood, and a hidden copy keeps its place.
  function lift(vt, icon, name, size) {
    const r = box(icon), look = icon.style.cssText, hold = icon.cloneNode(), n = layer(r.left + (r.width - size) / 2, r.top + (r.height - size) / 2, size, name);
    hold.style.visibility = 'hidden';
    icon.style.cssText += `;margin:0;width:100%;height:100%;border-radius:23%`;
    icon.replaceWith(hold);
    n.append(icon);
    tidy(vt, () => { icon.style.cssText = look; hold.replaceWith(icon); n.remove(); });
  }
  function layer(x, y, size, name, k = 1) {
    const n = document.createElement('div');
    n.style.cssText = `position:fixed;left:0;top:0;width:${size}px;height:${size}px;transform-origin:0 0;transform:translate(${x}px,${y}px) scale(${k});view-transition-name:${name}`;
    document.body.append(n);
    return n;
  }

  // What was lifted goes back when the movement ends, or at the latest when the page is shown again.
  const lifted = new Set();
  function tidy(vt, f) {
    const once = () => { if (lifted.delete(once)) f(); };
    lifted.add(once);
    vt.finished.catch(() => {}).then(once);
  }

  const skip = (vt) => { vt.ready.catch(() => {}); vt.skipTransition(); };

  // Leaving: the icon, already 2.4 times its size so that it stays sharp (the app's stylesheet starts it at
  // 1 / 2.4), over a sheet that gets the app's colour there. Both grow to the middle.
  // Safari has view transitions but only lately tells which page is next: there the tapped link stands in.
  addEventListener('pageswap', (e) => {
    const vt = e.viewTransition, to = e.activation ? e.activation.entry.url : clicked && clicked.href;
    try { sessionStorage.setItem('apps-opened', to || ''); } catch {}
    if (!vt) return;
    const icon = to && find(to);
    if (!icon) { skip(vt); return; }
    const r = box(icon), side = 1.2 * Math.max(innerWidth, innerHeight), sheet = layer(r.left, r.top, side, 'app-tile', r.width / side);
    tidy(vt, () => sheet.remove());
    lift(vt, icon, 'app-icon', r.width * 2.4);
  });

  // Coming back: the page is at once as it was left (no entrance, no glide down to the old place), and the
  // app's page shrinks into the icon (styles.css, "coming back").
  const root = document.documentElement, again = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (again) {
    root.classList.add('back', 'arriving');
    addEventListener('load', () => setTimeout(() => root.classList.remove('arriving'), 1000));
  }
  addEventListener('pagereveal', (e) => {
    lifted.forEach((f) => f());
    const vt = e.viewTransition;
    if (!vt) return;
    let from = clicked && clicked.href;
    if (window.navigation && navigation.activation) from = navigation.activation.from && navigation.activation.from.url;
    else if (again && !from) try { from = sessionStorage.getItem('apps-opened'); } catch {}
    const icon = from && find(from);
    if (icon) lift(vt, icon, 'app', box(icon).width); else skip(vt);
  });
})();
