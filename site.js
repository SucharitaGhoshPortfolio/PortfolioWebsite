(function () {
  var btn = document.getElementById('menuBtn');
  var ov = document.getElementById('overlay');
  function setMenu(open) {
    ov.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.querySelector('span').textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (btn && ov) {
    btn.addEventListener('click', function () { setMenu(!ov.classList.contains('open')); });
    ov.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }
  var copy = document.getElementById('copyMail');
  if (copy) {
    copy.addEventListener('click', function () {
      var t = copy.getAttribute('data-mail'), old = copy.textContent;
      function done() { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = old; }, 1800); }
      if (navigator.clipboard) { navigator.clipboard.writeText(t).then(done, function () { location.href = 'mailto:' + t; }); }
      else { location.href = 'mailto:' + t; }
    });
  }
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  } else { els.forEach(function (el) { el.classList.add('in'); }); }
})();
