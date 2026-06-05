/* static-nav.js — wires up [data-href] clicks for static HTML pages */
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document.body) {
      if (t.dataset && t.dataset.href) {
        e.preventDefault();
        window.location.href = t.dataset.href;
        return;
      }
      t = t.parentElement;
    }
  });
})();
