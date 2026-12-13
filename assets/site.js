(function () {
  var header = document.querySelector('header.top');
  var btn = document.querySelector('.menu-btn');
  if (header && btn) {
    btn.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    header.querySelectorAll('nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var slogan = document.querySelector('.hero .slogan');
  if (slogan && 'IntersectionObserver' in window) {
    document.body.classList.add('has-slogan');
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle('slogan-out', !entries[0].isIntersecting);
    }, { rootMargin: '-64px 0px 0px 0px' }).observe(slogan);
  }
})();
