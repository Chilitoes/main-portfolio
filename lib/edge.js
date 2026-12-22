/* Some phones (Safari on folding iPhones) keep a strip at the side free for the browser's own buttons and lay
   out everything with position:fixed beside it, while the page itself is as wide as the screen. The header and
   the picture then stop short of the edge. This measures the strip; the stylesheets add it as --gap. */
(function () {
  var d = document.documentElement, p = document.createElement('i'), last = 0;
  p.setAttribute('aria-hidden', 'true');
  p.style.cssText = 'position:fixed;left:0;right:0;top:0;height:0;visibility:hidden;pointer-events:none';
  function measure() {
    var a = d.getBoundingClientRect(), b = p.getBoundingClientRect(), g = Math.round(a.right - b.right);
    if (!(g > 1 && g < 240) || Math.abs(a.left - b.left) > 1) g = 0;
    if (g === last) return;
    last = g;
    if (g) d.style.setProperty('--gap', g + 'px'); else d.style.removeProperty('--gap');
    dispatchEvent(new Event('resize'));
  }
  function start() {
    document.body.appendChild(p); measure();
    if ('ResizeObserver' in window) { var o = new ResizeObserver(measure); o.observe(p); o.observe(d); }
    addEventListener('resize', measure); addEventListener('orientationchange', measure); addEventListener('pageshow', measure);
    if (window.visualViewport) visualViewport.addEventListener('resize', measure);
  }
  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
})();
