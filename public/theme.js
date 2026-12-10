// Asettaa teeman ennen ensimmäistä piirtoa (ei välähdystä).
try {
  var t = JSON.parse(localStorage.getItem('maxout.theme') || '"dark"');
  if (t === 'system') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  var m = document.querySelector('meta[name="theme-color"]:not([media])');
  if (m) m.setAttribute('content', t === 'light' ? '#f3f2ee' : '#08090b');
} catch (e) {}
