// iPhone Duo: it keeps a column on the right for the clock and battery. When the phone reports one, the main buttons
// move into the empty part below it (styles.css, "side column"). Before the page is drawn, so nothing jumps.
(function () {
  function sync() {
    var p = document.createElement('div');
    p.style.cssText = 'position:fixed;visibility:hidden;padding:0 env(safe-area-inset-right) 0 env(safe-area-inset-left)';
    document.body.appendChild(p);
    var c = getComputedStyle(p), r = parseFloat(c.paddingRight) || 0, l = parseFloat(c.paddingLeft) || 0;
    p.remove();
    document.documentElement.classList.toggle('rail', r >= 56 && l < 20);
  }
  sync();
  // (Some phones only tell a moment after the page starts, or when it comes back to the front.)
  ['DOMContentLoaded', 'load', 'pageshow'].forEach(function (n) { addEventListener(n, sync); }); setTimeout(sync, 400);
  document.addEventListener('visibilitychange', sync);
  addEventListener('resize', function () { sync(); setTimeout(sync, 60); });
  addEventListener('orientationchange', function () { setTimeout(sync, 300); });
})();
