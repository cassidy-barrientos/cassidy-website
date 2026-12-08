const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menuButton && navigation) {
  const closeMenu = () => { menuButton.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded)); navigation.classList.toggle('is-open', expanded);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuButton.focus(); } });
}
const copyButton = document.querySelector('.copy-email');
if (copyButton) copyButton.addEventListener('click', async () => {
  const address = document.querySelector('#email-address');
  const status = document.querySelector('.copy-status');
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = 'Email address copied.';
  } catch {
    const selection = window.getSelection(); const range = document.createRange();
    range.selectNodeContents(address); selection.removeAllRanges(); selection.addRange(range);
    status.textContent = 'Address selected. Press Ctrl+C or ⌘C to copy.';
  }
});
const year = document.querySelector('#year'); if (year) year.textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && navigation) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

// Keep the same map extent and color scale while switching the model estimate.
document.querySelectorAll('.sf-model-comparison').forEach(figure => {
  const buttons = figure.querySelectorAll('[data-model]');
  buttons.forEach(button => button.addEventListener('click', () => {
    const model = button.dataset.model;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.model === model)));
    figure.querySelectorAll('[data-map]').forEach(map => { map.hidden = map.dataset.map !== model; });
    figure.querySelector('.sf-current-model').textContent = model === 'original' ? 'Original S–R framework · ISRM-only' : 'Enhanced S–R framework · AERMOD-enhanced';
  }));
});
