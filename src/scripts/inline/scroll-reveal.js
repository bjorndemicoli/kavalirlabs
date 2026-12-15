(function () {
  if (
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }
  var root = document.documentElement;
  root.classList.add('reveal-on');
  document.addEventListener('DOMContentLoaded', function () {
    try {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.15 }
      );
      document.querySelectorAll('[data-reveal]').forEach(function (el) {
        observer.observe(el);
      });
    } catch (error) {
      root.classList.remove('reveal-on');
    }
  });
})();
