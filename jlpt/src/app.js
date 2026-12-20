// Start: learn which levels have data (a new level is only new data files), draw the page for the
// current address, and send anything not yet saved to the account.
(() => {
  'use strict';
  const J = window.J;
  document.title = J.t('title');
  J.load('meta.json')
    .then((meta) => {
      J.READY_LEVELS = J.LEVELS.filter((lv) => meta.counts && meta.counts[lv]);
      J.READY_E = J.E_LEVELS.filter((lv) => meta.counts && meta.counts[lv]);
    })
    .catch(() => {})
    .finally(() => {
      J.route();
      if (J.account.token) J.sync();
    });
})();
