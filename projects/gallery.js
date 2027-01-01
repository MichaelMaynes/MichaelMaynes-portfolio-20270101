// Each screenshot is a regular linked figure when JavaScript is unavailable.
const gallery = document.querySelector('.gallery');
const controls = gallery.querySelector('.gallery-controls');

if (controls) {
  const slides = [...gallery.querySelectorAll('figure')];
  const count = controls.querySelector('.count');
  let current = 0;

  function display(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
    count.textContent = (current + 1) + ' / ' + slides.length;
  }

  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => display(current + Number(button.dataset.step)));
  });
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const onImage = slides[current].contains(document.activeElement);
      display(current + (event.key === 'ArrowRight' ? 1 : -1));
      if (onImage) slides[current].querySelector('a').focus({preventScroll: true});
    }
  });
  display(0);
  controls.hidden = false;
}
