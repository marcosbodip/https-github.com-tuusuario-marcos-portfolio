for (const gallery of document.querySelectorAll('[data-look-gallery]')) {
  const buttons = [...gallery.querySelectorAll('[data-look-choice]')];
  const figures = [...gallery.querySelectorAll('[data-look-image]')];
  for (const [index, button] of buttons.entries()) {
    button.addEventListener('click', () => {
      for (const [position, choice] of buttons.entries()) {
        choice.setAttribute('aria-pressed', String(position === index));
        figures[position].hidden = position !== index;
      }
    });
  }
}
