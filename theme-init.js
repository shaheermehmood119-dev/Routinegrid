/* Zero-flash theme & rail state bootstrap (CSP-safe external script) */
(function () {
  try {
    var theme = localStorage.getItem('routinegrid_theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      var meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', '#141513');
    }
    if (localStorage.getItem('routinegrid_rail_collapsed') === 'true') {
      document.documentElement.setAttribute('data-rail-collapsed', 'true');
    }
  } catch (e) {
    /* ignore storage errors in private mode */
  }
})();
