/* Malvern Madondo — site scripts */

(() => {
  'use strict';
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (!toggle) return;

  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = root.dataset.theme;
  if (preference !== 'light' && preference !== 'dark') preference = null;

  function syncTheme() {
    const dark = preference ? preference === 'dark' : system.matches;
    if (preference) root.dataset.theme = preference;
    else delete root.dataset.theme;
    toggle.setAttribute('aria-pressed', String(dark));
  }

  toggle.addEventListener('click', () => {
    const dark = toggle.getAttribute('aria-pressed') === 'true';
    preference = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', preference); } catch (_) {}
    syncTheme();
  });

  if (system.addEventListener) system.addEventListener('change', syncTheme);
  else if (system.addListener) system.addListener(syncTheme);
  syncTheme();
  toggle.hidden = false;
})();