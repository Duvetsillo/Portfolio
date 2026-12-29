// Mapa de Mindspace: la vista se acerca a la sala elegida.
(() => {
  const house = document.querySelector('.house');
  const view = house.querySelector('[data-house]'), map = view.querySelector('.house-map');
  const title = house.querySelector('[data-room-title]'), text = house.querySelector('[data-room-text]');
  const rooms = [...house.querySelectorAll('.house-rooms button')];
  const W = 1104, H = 800, VISIBLE = 774;
  const intro = {
    es: ['Entra en una sala', 'Toca el mapa o elige una sala. Es la interfaz real, no una ilustración.'],
    en: ['Step into a room', 'Tap the map or pick a room. This is the real interface, not an illustration.']
  };
  let current = 'all';
  const show = id => {
    current = id;
    const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
    const button = rooms.find(b => b.dataset.room === id);
    rooms.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    view.classList.toggle('inside', id !== 'all');
    if (id === 'all') { map.style.transform = ''; [title.textContent, text.textContent] = intro[lang]; return; }
    const [x, y, w, h] = button.dataset.box.split(',').map(Number);
    const zoom = Math.min(W / (w * 1.12), VISIBLE / (h * 1.16), 3.6);
    const pan = (centre, size, shown) => Math.min(0, Math.max(shown - size * zoom, shown / 2 - centre * zoom));
    map.style.transform = `translate(${pan(x + w / 2, W, W) / W * 100}%, ${pan(y + h / 2 - 6, VISIBLE, VISIBLE) / H * 100}%) scale(${zoom})`;
    title.textContent = button.dataset[lang === 'en' ? 'titleEn' : 'titleEs'];
    text.textContent = button.dataset[lang === 'en' ? 'textEn' : 'textEs'];
  };
  house.addEventListener('click', event => {
    const button = event.target.closest('[data-room]');
    if (button) show(button.closest('.house-map') && current !== 'all' ? 'all' : button.dataset.room);
    else if (event.target.closest('.house-map')) show('all');
  });
  house.addEventListener('keydown', event => { if (event.key === 'Escape') show('all'); });
  new MutationObserver(() => show(current)).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  show('all');
})();

// Proyectos: filtro por estado. En "Todos" se ven seis y un botón muestra el resto.
(() => {
  const filters = document.querySelector('.filters'), cards = [...document.querySelectorAll('.catalog-card')];
  const more = document.querySelector('.more-projects'), FIRST = 6;
  let filter = 'all', expanded = false;
  const update = () => {
    cards.forEach((card, index) => {
      card.hidden = filter === 'all' ? !expanded && index >= FIRST : card.dataset.state !== filter;
    });
    more.hidden = filter !== 'all' || expanded || cards.length <= FIRST;
  };
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    filter = button.dataset.filter;
    filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    update();
  });
  more.addEventListener('click', () => {
    expanded = true;
    update();
    cards[FIRST].tabIndex = -1;
    cards[FIRST].focus({ preventScroll: true });
  });
  update();
})();

// Entrada suave al bajar, como en el original. Sin JavaScript o con movimiento reducido todo está visible.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);
    if (entry.boundingClientRect.top < innerHeight * .6) return;
    entry.target.animate([{ opacity: 0, translate: '0 22px' }, { opacity: 1, translate: '0 0' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }));
  document.querySelectorAll('.mq-split, .mind-head, .catalog-card, .house, .residents, .shots, .aeth-grid, .chips, .status-panel, .tech-box, .use-grid article, .ilumi-grid, .reel header, .loop li, .prof-grid, .skills article, #contact > *').forEach(element => observer.observe(element));
})();

// Recorrido de proyectos: se desliza con el dedo, la rueda horizontal, el teclado o las flechas.
(() => {
  const track = document.querySelector('.reel-track'), buttons = document.querySelectorAll('[data-reel]');
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const update = () => {
    buttons[0].disabled = track.scrollLeft < 8;
    buttons[1].disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
  };
  buttons.forEach(button => button.addEventListener('click', () => track.scrollBy({
    left: step() * Number(button.dataset.reel),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  })));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
