for (const reader of document.querySelectorAll('.book-reader')) {
  reader.addEventListener('toggle', () => {
    const frame = reader.querySelector('iframe');
    if (reader.open && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
  });
}
