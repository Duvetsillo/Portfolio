const projectGalleries = {
  mindspace: { title: 'Mindspace', images: [
    { path: 'assets/mindspace/casa.webp', fixture: true, es: 'La casa completa: doce salas y sus habitantes', en: 'The whole house: twelve rooms and their residents' },
    { path: 'assets/mindspace/panel.webp', fixture: true, es: 'El panel: mapa, habitantes y conversación. Copia local, sin conexión', en: 'The panel: map, residents and conversation. Local copy, disconnected' },
    { path: 'assets/mindspace/biblioteca.webp', fixture: true, es: 'La Biblioteca, con Oracle y los estantes vacíos de la copia local', en: 'The Library, with Oracle and the empty shelves of the local copy' },
    { path: 'assets/mindspace/su-vida.webp', fixture: true, es: 'Su vida: qué hacen, diario, equipo y proyectos', en: 'Their life: activity, diary, team and projects' },
    { path: 'assets/mindspace/oficina.webp', fixture: true, es: 'Mi oficina, vista de cerca', en: 'My office, up close' }
  ] },
  ilumi: { title: 'Ilumi', images: [
    { file: 'ilumi-catalog', es: 'Catálogo público de gorras y filtros de productos', en: 'Public hat catalog and product filters' },
    { file: 'ilumi-product', es: 'Ficha pública con fotos e información de una gorra', en: 'Public product page with hat photos and details' },
    { path: 'assets/ilumi/inicio.webp', es: 'Portada pública, modo claro', en: 'Public homepage, light mode' },
    { path: 'assets/ilumi/estilos.webp', es: 'Gorras por estilo: ajustables, snapbacks, flex, cerradas y trucker', en: 'Hats by style: adjustable, snapbacks, flex, fitted and trucker' },
    { path: 'assets/ilumi/marcas.webp', es: 'Marcas disponibles en la tienda', en: 'Brands available in the store' },
    { path: 'assets/ilumi/noche.webp', es: 'Portada pública, modo noche', en: 'Public homepage, night mode' },
    { path: 'assets/ilumi/mlb.webp', es: 'Gorras de la liga MLB, con filtros por equipo', en: 'MLB hats, with team filters' },
    { path: 'assets/ilumi/mayoreo.webp', es: 'Ilumi Wholesale, el programa de mayoreo', en: 'Ilumi Wholesale, the membership program' },
    { path: 'assets/ilumi/nochecat.webp', es: 'Catálogo completo, modo noche', en: 'Full catalog, night mode' },
    { path: 'assets/ilumi/talla.webp', es: 'Guía de tallas para gorras cerradas', en: 'Size guide for fitted hats' },
    { path: 'assets/ilumi/movil.webp', es: 'Portada en una pantalla de 390 px', en: 'Homepage on a 390 px screen' }
  ] },
  karen: { title: 'Karen Desktop Pet', images: [
    { file: 'karen-pet-speaking-141', fixture: false, es: 'Versión 1.4.1 instalada: reproducción real de una respuesta, con boca y gestos sincronizados', en: 'Installed version 1.4.1: actual reply playback with synchronized mouth and gestures' },
    { file: 'karen-pet-perception-141', fixture: true, es: 'Percepción en 1.4.1: transcripción de ejemplo para revisar antes de enviar y captura de pantalla por elección', en: 'Perception in 1.4.1: sample transcript for review before sending and opt-in screen snapshots' },
    { file: 'karen-pet-appearance', fixture: true, es: 'Tamaño de 50 a 200 %, presets y vista previa en directo de la mascota', en: 'Size from 50 to 200%, presets and a live pet preview' },
    { file: 'karen-pet-expressions', fixture: true, es: 'Nueve estados, mirada independiente y controles de movimiento', en: 'Nine states, independent gaze and motion controls' }
  ] },
  aetherion: { title: 'Aetherion', images: [
    { file: 'aetherion-overview', es: 'Portada refinada: Satoshi y galería del cliente Qt 6', en: 'Refined homepage: Satoshi and the Qt 6 client gallery' },
    { file: 'aetherion-hardware', es: 'Recorrido del hardware al informe, con movimiento reducido disponible', en: 'Workflow from hardware to report, with reduced-motion support' },
    { file: 'aetherion-client', es: 'Cinco categorías de tareas y criterios de validación', en: 'Five task categories and validation criteria' },
    { file: 'aetherion-web-download', es: 'Descarga actualizada del cliente Qt 6, requisitos y FAQ', en: 'Updated Qt 6 client download, requirements and FAQ' },
    { file: 'aetherion-studio-workspace', studio: true, fixture: false, es: 'Workspace con hardware real y seis modelos locales', en: 'Workspace with real hardware and six local models' },
    { file: 'aetherion-studio-models', studio: true, fixture: true, es: 'Biblioteca, filtros y compatibilidad estimada', en: 'Library, filters and estimated compatibility' },
    { file: 'aetherion-studio-benchmark', studio: true, fixture: true, es: 'Configuración, ajustes avanzados y ejecución', en: 'Configuration, advanced settings and execution' },
    { file: 'aetherion-studio-results', studio: true, fixture: true, es: 'Resultados, métricas medidas y comparación', en: 'Results, measured metrics and comparison' },
    { file: 'aetherion-studio-history', studio: true, fixture: true, es: 'Historial de experimentos y acceso a informes', en: 'Experiment history and report access' },
    { file: 'aetherion-studio-hardware', studio: true, fixture: true, es: 'Hardware, RAM y VRAM disponible', en: 'Hardware, RAM and available VRAM' },
    { file: 'aetherion-studio-settings', studio: true, fixture: true, es: 'Preferencias, almacenamiento, runtime y cuenta', en: 'Preferences, storage, runtime and account' },
    { file: 'aetherion-studio-login', studio: true, fixture: true, es: 'Acceso al cliente y sesión local', en: 'Client sign-in and local session' },
    { file: 'aetherion-studio-register', studio: true, fixture: true, es: 'Registro y configuración de la cuenta', en: 'Registration and account setup' },
    { file: 'aetherion-studio-download', studio: true, fixture: true, es: 'Exploración y descarga de modelos GGUF', en: 'GGUF model exploration and download' },
    { file: 'aetherion-web-mobile', es: 'Portada responsive en una ventana de 390 × 844 px', en: 'Responsive homepage in a 390 × 844 px viewport' },
    { file: 'aetherion-license-accounts', manager: true, fixture: true, es: 'Cuentas de demostración, filtros online/offline y último contacto autenticado', en: 'Demonstration accounts, online/offline filters and last authenticated contact' },
    { file: 'aetherion-license-plans', manager: true, fixture: true, es: 'Edición de un plan existente: duración personalizada de 45 días, sin emitir otra clave', en: 'Edit an existing plan: 45-day custom duration without issuing another key' },
    { file: 'aetherion-license-manager', manager: true, fixture: true, es: 'Emisión de licencias: vista sin credenciales, claves ni direcciones privadas', en: 'License issuance: view without credentials, keys or private addresses' }
  ] },
  homarr: { title: 'Homarr', images: [{ file: 'homarr', es: 'Dashboard para gestionar servicios y stacks', en: 'Dashboard for managing services and stacks' }] },
  jellyfin: { title: 'Jellyfin', images: [
    { file: 'jellyfin-home', es: 'Inicio y categorías multimedia', en: 'Home and media categories' },
    { file: 'jellyfin-library', es: 'Biblioteca y continuación de reproducción', en: 'Library and continue watching' },
    { file: 'jellyfin-channels', es: 'Exploración de canales de televisión', en: 'TV channel browsing' },
    { file: 'jellyfin-guide', es: 'Vista de la guía de televisión', en: 'TV guide view' },
    { file: 'jellyfin-login', es: 'Acceso al servidor multimedia', en: 'Media server sign-in' }
  ] }
};
const galleryDialog = document.querySelector('.project-lightbox');
let galleryKey = 'homarr';
let galleryIndex = 0;
let galleryTrigger;
function renderGallery() {
  const gallery = projectGalleries[galleryKey];
  const shot = gallery.images[galleryIndex];
  const spanish = document.documentElement.lang === 'es';
  const caption = spanish ? shot.es : shot.en;
  document.getElementById('gallery-title').textContent = shot.manager ? 'Aetherion License Manager' : shot.studio ? 'Aetherion Studio' : gallery.title;
  document.getElementById('gallery-kicker').textContent = shot.fixture
    ? (spanish ? 'INTERFAZ IMPLEMENTADA / DATOS DE DEMOSTRACIÓN' : 'IMPLEMENTED INTERFACE / DEMONSTRATION DATA')
    : (spanish ? 'PROYECTO / CAPTURAS REALES' : 'PROJECT / REAL SCREENSHOTS');
  const image = document.getElementById('gallery-image');
  const status = document.getElementById('gallery-status');
  image.parentElement.setAttribute('aria-busy', 'true');
  if (status) status.textContent = spanish ? 'Cargando captura…' : 'Loading screenshot…';
  image.src = shot.path || `assets/projects/${shot.file}.png`;
  image.alt = caption;
  document.getElementById('gallery-caption').textContent = `${galleryIndex + 1} / ${gallery.images.length} — ${caption}`;
  galleryDialog.querySelector('.gallery-prev').disabled = galleryIndex === 0;
  galleryDialog.querySelector('.gallery-next').disabled = galleryIndex === gallery.images.length - 1;
  galleryDialog.querySelector('.gallery-prev').setAttribute('aria-label', spanish ? 'Imagen anterior' : 'Previous image');
  galleryDialog.querySelector('.gallery-next').setAttribute('aria-label', spanish ? 'Imagen siguiente' : 'Next image');
  galleryDialog.querySelector('.gallery-close').setAttribute('aria-label', spanish ? 'Cerrar galería' : 'Close gallery');
}
const galleryImage = document.getElementById('gallery-image');
galleryImage.addEventListener('load', () => {
  galleryImage.parentElement.setAttribute('aria-busy', 'false');
  document.getElementById('gallery-status').textContent = '';
});
galleryImage.addEventListener('error', () => {
  galleryImage.parentElement.setAttribute('aria-busy', 'false');
  document.getElementById('gallery-status').textContent = document.documentElement.lang === 'es'
    ? 'No se pudo cargar esta captura. Elige otra vista.'
    : 'This screenshot could not load. Choose another view.';
});

document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  galleryKey = button.dataset.gallery;
  galleryIndex = Number(button.dataset.slide || 0);
  galleryTrigger = button;
  renderGallery();
  galleryDialog.showModal();
  document.body.style.overflow = 'hidden';
}));
function changeSlide(delta) {
  galleryIndex = Math.max(0, Math.min(projectGalleries[galleryKey].images.length - 1, galleryIndex + delta));
  renderGallery();
}
galleryDialog.querySelector('.gallery-prev').addEventListener('click', () => changeSlide(-1));
galleryDialog.querySelector('.gallery-next').addEventListener('click', () => changeSlide(1));
galleryDialog.querySelector('.gallery-close').addEventListener('click', () => galleryDialog.close());
galleryDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); changeSlide(-1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); changeSlide(1); }
});
galleryDialog.addEventListener('click', event => {
  if (event.target === galleryDialog) {
    const bounds = galleryDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) galleryDialog.close();
  }
});
galleryDialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  galleryTrigger?.focus();
});
