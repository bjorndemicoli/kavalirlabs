(() => {
  // Let first-time visitors see the panel with the initial paint. The bundled
  // script enables its controls when the consent handlers are ready.
  const panel = document.getElementById('cookie-consent');
  let preference;
  try {
    preference = localStorage.getItem(panel.dataset.preferenceKey);
  } catch {
    // The visitor can still choose for the current page.
  }
  panel.hidden = preference === 'accepted' || preference === 'rejected';
})();
