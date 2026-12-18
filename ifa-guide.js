(() => {
  const chart = [...document.querySelectorAll('.ifa-chart li')];
  const controls = document.querySelector('.ifa-inputs');
  const [right, left] = controls.querySelectorAll('select');
  const result = document.querySelector('.ifa-result');
  function render() {
    const a = right.selectedIndex;
    const b = left.selectedIndex;
    const title = chart[a].querySelector('strong').textContent;
    const leg = (i, side) => chart[i].querySelectorAll('g')[side].cloneNode(true);
    result.querySelector('svg').replaceChildren(leg(b, 0), leg(a, 1));
    result.querySelector('strong').textContent = a === b ? title : right.value + ' – ' + left.value;
    result.querySelector('small').textContent = a === b ? 'Principal Odù' : 'Mixed Odù';
  }
  controls.addEventListener('change', render);
  controls.querySelector('button').addEventListener('click', () => {
    [left.selectedIndex, right.selectedIndex] = [right.selectedIndex, left.selectedIndex];
    render();
  });
  render();
  controls.hidden = false;
})();
