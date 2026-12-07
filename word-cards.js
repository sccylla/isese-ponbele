// Real definition links still work without JavaScript and can open in a new tab.
document.addEventListener('click', event => {
  const row = event.target.closest('[data-word-card]');
  if (!row || event.target.closest('button') || event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey || window.getSelection()?.toString()) return;
  const link = row.querySelector('h2 a, h3 a');
  if (!link || typeof HTMLDialogElement === 'undefined') return;
  event.preventDefault();
  const dialog = document.createElement('dialog');
  dialog.className = 'dictionary-detail';
  dialog.setAttribute('aria-labelledby', 'open-word-title');
  const content = row.cloneNode(true);
  content.removeAttribute('data-word-card');
  content.removeAttribute('class');
  const heading = content.querySelector('h2, h3');
  heading.id = 'open-word-title';
  heading.textContent = link.textContent;
  content.querySelectorAll('[data-related]').forEach(button => {
    const related = document.createElement('a');
    related.href = '/dictionary.html?q=' + encodeURIComponent(button.dataset.related);
    related.textContent = button.textContent;
    button.replaceWith(related);
  });
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'word-card-close';
  close.textContent = 'Close';
  close.addEventListener('click', () => dialog.close());
  const full = link.cloneNode(false);
  full.textContent = 'View full dictionary entry →';
  dialog.append(close, content, full);
  document.body.append(dialog);
  dialog.addEventListener('close', () => {
    dialog.remove();
    link.focus({preventScroll:true});
  }, {once:true});
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
  dialog.showModal();
});
