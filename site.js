(function () {
  const c = window.TRACKDECK || {};
  document.querySelectorAll('[data-buy]').forEach(a => {
    if (c.buyUrl) { a.href = c.buyUrl; a.textContent = c.price ? 'Buy for ' + c.price : 'Buy and download'; }
    else { a.textContent = 'Coming soon'; a.setAttribute('aria-disabled', 'true'); }
  });
  document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + c.email; if (!a.textContent) a.textContent = c.email; });
  document.querySelectorAll('[data-seller]').forEach(e => { e.textContent = c.seller || 'seller name missing in config.js'; e.classList.toggle('missing', !c.seller); });
  document.querySelectorAll('[data-date]').forEach(e => { e.textContent = c.updated; });
})();
