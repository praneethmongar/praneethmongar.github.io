/* Applies saved display settings before the page draws, so there is no flash. Stored in this browser only. */
(function () {
  var d = {};
  try { d = JSON.parse(localStorage.getItem('pm-display') || '{}') || {}; } catch (e) {}
  var h = document.documentElement;
  if (d.theme === 'dark' || d.theme === 'light') h.setAttribute('data-theme', d.theme);
  if (d.text === 's' || d.text === 'l' || d.text === 'xl') h.setAttribute('data-text', d.text);
  if (d.width === 'wide') h.setAttribute('data-width', 'wide');
})();
