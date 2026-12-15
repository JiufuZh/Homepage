(() => {
  'use strict';

  const study = document.querySelector('.h3-study');
  const topics = study.querySelector('.recording-switch');
  const filters = study.querySelector('.chip-choice');
  const map = study.querySelector('.tile-layout');
  const descriptions = {
    both: 'Chip 0 handles 221 tiles and chip 1 handles 220.',
    0: 'Chip 0 handles the 221 even-numbered tiles, starting with tile 0.',
    1: 'Chip 1 handles the 220 odd-numbered tiles, starting with tile 1.'
  };

  function bindChoices(group, update) {
    const buttons = group.querySelectorAll('button');
    function select(choice) {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
      update(choice);
    }
    buttons.forEach(button => button.addEventListener('click', () => select(button)));
    select(group.querySelector('[aria-pressed="true"]'));
    group.hidden = false;
  }

  bindChoices(filters, button => {
    const chip = button.dataset.filter;
    map.dataset.chip = chip;
    map.querySelector('.chip-count').textContent = descriptions[chip];
  });

  bindChoices(topics, button => {
    const id = button.getAttribute('aria-controls');
    study.querySelectorAll('.recording-stage > section').forEach(panel => {
      panel.hidden = panel.id !== id;
    });
  });
})();
