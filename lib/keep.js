/* The photographs stay on the site: no "Save image" when a photo is held down
   or right-clicked, and none dragged out of the page. (keep.css does the part
   for iPhones.) Links, text and form fields keep their normal menu. A picture
   on a screen can always be captured, so this only stops the easy way. */
(function () {
  var PIC = 'img,picture,canvas,video,.c3d-card,[data-photo]';
  function onPhoto(e) {
    var t = e.target;
    if (!t || !t.closest || t.closest('input,textarea,[contenteditable]')) return false;
    if (t.closest(PIC)) return true;
    var box = t.closest('a,button,figure');
    if (box && box.querySelector('img')) return true;
    if (box || t.closest('p,h1,h2,h3,h4,li,header,footer,nav')) return false;
    // Something see-through may lie over the photo.
    var at = e.clientX || e.clientY ? document.elementsFromPoint(e.clientX, e.clientY) : [];
    for (var i = 0; i < at.length; i++) if (at[i].matches('img,canvas')) return true;
    return false;
  }
  addEventListener('contextmenu', function (e) { if (onPhoto(e)) e.preventDefault(); }, true);
  addEventListener('dragstart', function (e) { if (onPhoto(e)) e.preventDefault(); }, true);
})();
