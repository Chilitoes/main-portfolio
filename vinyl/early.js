// Runs before the first paint: a visitor gets the top bar straight away instead of the menu at the bottom,
// which used to jump to the top once the app had loaded.
try { if (!JSON.parse(localStorage.getItem('crate:session') || 'null')) document.body.classList.add('signed-out'); } catch (e) { document.body.classList.add('signed-out'); }

// iPhones show the pressed look of a button only on pages that listen for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
