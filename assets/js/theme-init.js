(function () {
  var t = localStorage.getItem('theme');
  if (!t) {
    var h = new Date().getHours();
    t = (h >= 7 && h < 19) ? 'light' : 'dark';
  }
  document.documentElement.setAttribute('data-theme', t);
})();
