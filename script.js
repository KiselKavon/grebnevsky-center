
document.addEventListener('DOMContentLoaded', () => {

  // =====================================
  // НАСТРОЙКИ АНИМАЦИЙ
  // =====================================

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // =====================================
  // ПЛАВНОЕ ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ
  // =====================================

  const animatedElements = document.querySelectorAll(`
    .section,
    .news-card,
    .event-card,
    .contact-card,
    .center-direction-card,
    .center-project-card,
    .timeline-item,
    .gallery-placeholder,
    .history-photo-placeholder
  `);

  if (reduceMotion || !('IntersectionObserver' in window)) {
    animatedElements.forEach(element => {
      element.style.opacity = '1';
      element.style.transform = 'none';
    });
  } else {

    animatedElements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(25px)';
      element.style.transition =
        'opacity 0.8s ease, transform 0.8s ease';

      element.style.transitionDelay =
        `${Math.min(index % 3, 2) * 0.1}s`;
    });

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';

          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(element => {
      observer.observe(element);
    });

  }

  // =====================================
  // ПЛАВНАЯ ПРОКРУТКА
  // =====================================

  if (!reduceMotion) {

    document.documentElement.style.scrollBehavior = 'smooth';

  }

  // =====================================
  // АКТУАЛЬНЫЙ ГОД В ПОДВАЛЕ
  // =====================================

  const footerYear = document.querySelector('.footer-year');

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

});
