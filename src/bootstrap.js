/**
 * Mount the full DRIVE interface in a dedicated browser page.
 * Pass markup, styles and the game initializer from the build script.
 */
function bootstrap(markup, styles, initialize) {
  function mount() {
    if (document.querySelector('[data-drive-mounted]')) return;

    let root = document.getElementById('drive-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'drive-root';
      document.body.appendChild(root);
    }
    root.dataset.driveMounted = 'true';

    if (!document.querySelector('meta[name="viewport"]')) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width,initial-scale=1,viewport-fit=cover';
      document.head.appendChild(meta);
    }

    document.title = 'DRIVE — JUMPRIFF demo';
    const style = document.createElement('style');
    style.id = 'drive-styles';
    style.textContent = styles;
    document.head.appendChild(style);
    root.innerHTML = markup;
    initialize();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
}

module.exports = bootstrap;
