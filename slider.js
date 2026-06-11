/**
 * Slider de Imágenes - Entre Nubes
 * Maneja la rotación automática y manual de las imágenes del slider
 */

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('slider-container');
  if (!slider) return;

  const images = slider.querySelectorAll('.slider-image');
  const dots = slider.querySelectorAll('.slider-dot');
  const prevBtn = slider.querySelector('.slider-button.prev');
  const nextBtn = slider.querySelector('.slider-button.next');

  let current = 0;
  const total = images.length;
  let autoSlide;

  function goToSlide(index) {
    images[current].classList.remove('active');
    dots[current].classList.remove('active');

    current = (index + total) % total;

    images[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function nextSlide() {
    goToSlide(current + 1);
  }

  function prevSlide() {
    goToSlide(current - 1);
  }

  function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToSlide(index);
      resetAutoSlide();
    });
  });

  // Agrega los iconos de las flechas si no están definidos en el HTML
  if (prevBtn && !prevBtn.textContent.trim()) prevBtn.textContent = '‹';
  if (nextBtn && !nextBtn.textContent.trim()) nextBtn.textContent = '›';

  startAutoSlide();
});
