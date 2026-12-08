const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}));

document.querySelectorAll('.case-toggle').forEach(button => button.addEventListener('click', () => {
  const card = button.closest('.project-feature');
  const isOpen = card.classList.toggle('is-open');
  button.setAttribute('aria-expanded', String(isOpen));
  button.firstChild.textContent = isOpen ? 'Close case study ' : 'Read case study ';
}));

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

document.querySelector('#year').textContent = new Date().getFullYear();

const speakingTrack = document.querySelector('.speaking-track');
if (speakingTrack) {
  const slides = [...speakingTrack.querySelectorAll('.speaking-card')];
  const count = document.querySelector('.carousel-count');
  let activeSlide = 0;
  const showSlide = index => {
    activeSlide = (index + slides.length) % slides.length;
    speakingTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    count.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };
  document.querySelectorAll('.carousel-arrow').forEach(button => button.addEventListener('click', () => {
    showSlide(activeSlide + (button.dataset.direction === 'next' ? 1 : -1));
  }));
}
