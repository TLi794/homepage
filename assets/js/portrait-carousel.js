document.querySelectorAll('[data-avatar-carousel]').forEach((carousel) => {
  const photos = Array.from(carousel.querySelectorAll('.author__avatar-photo'));
  if (photos.length < 2) return;

  let current = 0;
  const show = (next) => {
    current = (next + photos.length) % photos.length;
    photos.forEach((photo, index) => {
      const active = index === current;
      photo.classList.toggle('is-active', active);
      photo.setAttribute('aria-hidden', String(!active));
    });
  };

  carousel.querySelector('[data-avatar-previous]').addEventListener('click', () => show(current - 1));
  carousel.querySelector('[data-avatar-next]').addEventListener('click', () => show(current + 1));
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
});
