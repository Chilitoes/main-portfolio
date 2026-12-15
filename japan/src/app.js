// Boot Japan 47: render immediately from localStorage, then hydrate signed-in session in background.
(() => {
  'use strict';
  const JP = window.JP;

  JP.store.onChange(() => JP.render());
  JP.render();

  JP.account.loadConfig();
  if (JP.store.isSignedIn()) {
    JP.store.refreshFromServer().catch(() => {});
    JP.account.refreshMe();
  }

  let lastDesktop = window.innerWidth >= 1024;
  window.addEventListener('resize', () => {
    const nowDesktop = window.innerWidth >= 1024;
    if (nowDesktop !== lastDesktop) {
      lastDesktop = nowDesktop;
      JP.render();
    }
  });
})();
