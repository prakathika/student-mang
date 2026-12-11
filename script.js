const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
});

document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

const testimonials = [...document.querySelectorAll('.testimonial')];
const dots = [...document.querySelectorAll('.dot')];
let currentTestimonial = 0;
let carouselTimer;
function showTestimonial(index) {
  currentTestimonial = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((item, i) => item.classList.toggle('active', i === currentTestimonial));
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentTestimonial);
    dot.setAttribute('aria-pressed', String(i === currentTestimonial));
  });
}
function restartCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => showTestimonial(currentTestimonial + 1), 6500);
}
document.querySelector('.prev').addEventListener('click', () => { showTestimonial(currentTestimonial - 1); restartCarousel(); });
document.querySelector('.next').addEventListener('click', () => { showTestimonial(currentTestimonial + 1); restartCarousel(); });
dots.forEach((dot, i) => dot.addEventListener('click', () => { showTestimonial(i); restartCarousel(); }));
showTestimonial(0);
restartCarousel();

document.querySelectorAll('[data-course]').forEach(link => {
  link.addEventListener('click', () => {
    const course = document.querySelector('#course');
    course.value = link.dataset.course;
  });
});

document.querySelector('#enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const phone = form.get('phone').trim();
  const course = form.get('course');
  const message = form.get('message').trim() || 'No additional message';
  const text = `Hello BIGGBOSS ACADEMY!%0A%0AI'd like to enquire about a course.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACourse: ${encodeURIComponent(course)}%0AMessage: ${encodeURIComponent(message)}`;
  window.open(`https://wa.me/917448606383?text=${text}`, '_blank', 'noopener,noreferrer');
});
