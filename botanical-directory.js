(() => {
  const search = document.querySelector('#heritage-search');
  const category = document.querySelector('#heritage-theme');
  const part = document.querySelector('#botanical-part');
  const status = document.querySelector('#heritage-count');
  if (!search || !category || !part || !status) return;

  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const cards = Array.from(document.querySelectorAll('#heritage-entries .bot-card'), card => ({
    card,
    text: normalize(card.textContent + ' ' + card.dataset.parts),
    parts: card.dataset.parts.split('|')
  }));

  function filter() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    for (const {card, text, parts} of cards) {
      const matchesSearch = terms.every(term => text.includes(term));
      const matchesCategory = !category.value || card.dataset.theme === category.value;
      const matchesPart = !part.value || parts.includes(part.value);
      card.hidden = !(matchesSearch && matchesCategory && matchesPart);
    }
    status.textContent = cards.some(({card}) => !card.hidden) ? '' : 'No matching plants.';
  }

  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  part.addEventListener('change', filter);
  const initialPart = new URLSearchParams(location.search).get('part');
  if (Array.from(part.options).some(option => option.value === initialPart)) part.value = initialPart;
  filter();
})();
