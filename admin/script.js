document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('.nav-item');
  const dashboardButtons = document.querySelectorAll('[data-open]');
  const sections = document.querySelectorAll('.content-section');
  const pageTitle = document.getElementById('page-title');

  const sectionTitles = {
    dashboard: 'Главная',
    pages: 'Страницы сайта',
    news: 'Новости и события',
    gallery: 'Фотогалерея',
    contacts: 'Контакты'
  };

  function openSection(sectionId) {
    const targetSection = document.getElementById(sectionId);

    if (!targetSection) return;

    sections.forEach(section => {
      section.classList.remove('active');
    });

    navButtons.forEach(button => {
      button.classList.remove('active');
    });

    targetSection.classList.add('active');

    const activeButton = document.querySelector(
      `.nav-item[data-section="${sectionId}"]`
    );

    if (activeButton) {
      activeButton.classList.add('active');
    }

    pageTitle.textContent = sectionTitles[sectionId] || 'Панель управления';

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      openSection(button.dataset.section);
    });
  });

  dashboardButtons.forEach(button => {
    button.addEventListener('click', () => {
      openSection(button.dataset.open);
    });
  });
});
