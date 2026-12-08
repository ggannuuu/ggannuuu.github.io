// When the pages are opened straight from a folder, point folder links at their index.html.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href$="/"]').forEach(function (a) {
    if (a.protocol === 'file:') a.href += 'index.html';
  });
}
