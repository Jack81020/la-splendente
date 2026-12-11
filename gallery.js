(() => {
  const photos = window.LA_SPLENDENTE_PHOTOS || [];
  const dialog = document.querySelector('#gallery-dialog');
  const galleries = [...document.querySelectorAll('[data-service-gallery]')].map(element => ({
    element,
    label: element.dataset.galleryLabel,
    photos: photos.filter(photo => photo.category === element.dataset.serviceGallery),
    preview: element.querySelector('[data-gallery-preview]'),
    browseButton: element.querySelector('[data-gallery-browse]'),
    summary: element.querySelector('[data-gallery-summary]'),
    empty: element.querySelector('[data-gallery-empty]'),
    signature: ''
  }));
  if (!dialog || !galleries.length) return;

  const title = dialog.querySelector('#gallery-dialog-title');
  const browser = dialog.querySelector('[data-gallery-browser]');
  const allGrid = dialog.querySelector('[data-gallery-all-grid]');
  const resultCount = dialog.querySelector('[data-gallery-result-count]');
  const viewer = dialog.querySelector('[data-gallery-viewer]');
  const stage = dialog.querySelector('[data-viewer-stage]');
  const image = dialog.querySelector('[data-viewer-image]');
  const caption = dialog.querySelector('[data-viewer-caption]');
  const count = dialog.querySelector('[data-viewer-count]');
  const zoomButton = dialog.querySelector('[data-gallery-zoom]');
  const backButton = dialog.querySelector('[data-gallery-back]');
  const previousButton = dialog.querySelector('[data-gallery-previous]');
  const nextButton = dialog.querySelector('[data-gallery-next]');
  let group = [];
  let currentIndex = 0;
  let lastTrigger = null;
  let lastThumbnail = null;
  let resizePending = false;

  function photoButton(photo) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'photo-button';
    button.dataset.photoId = photo.id;
    button.setAttribute('aria-label', 'Apri foto: ' + photo.alt);
    button.title = photo.alt;
    const thumbnail = document.createElement('img');
    thumbnail.src = photo.thumbnail;
    thumbnail.alt = '';
    thumbnail.width = 480;
    thumbnail.height = 360;
    thumbnail.loading = 'lazy';
    thumbnail.decoding = 'async';
    button.append(thumbnail);
    return button;
  }

  function renderPreview(gallery) {
    if (!gallery.photos.length) return;
    const width = gallery.preview.getBoundingClientRect().width;
    if (width <= 0) return;
    const headerHeight = document.querySelector('.site-header').getBoundingClientRect().height;
    const availableHeight = Math.max(240, window.innerHeight - headerHeight - 168);
    let capacity = 4;
    let columns = 2;
    if (width >= 760 && availableHeight >= 330) {
      capacity = 12;
      columns = 4;
    } else if (width >= 500 && availableHeight >= 330) {
      capacity = 9;
      columns = 3;
    }
    const visibleCount = Math.min(gallery.photos.length, capacity);
    columns = Math.min(columns, visibleCount);
    const rows = Math.ceil(visibleCount / columns);
    const naturalHeight = ((width - (columns - 1) * 10) / columns) * 0.75;
    const tileHeight = Math.floor(Math.max(96, Math.min(naturalHeight, (availableHeight - (rows - 1) * 10) / rows, 260)));
    const signature = visibleCount + ':' + columns + ':' + tileHeight;
    if (signature === gallery.signature) return;
    gallery.signature = signature;
    gallery.preview.style.setProperty('--preview-columns', columns);
    gallery.preview.style.setProperty('--preview-height', tileHeight + 'px');
    gallery.preview.dataset.previewCount = visibleCount;
    gallery.preview.replaceChildren(...gallery.photos.slice(0, visibleCount).map(photoButton));
  }

  function schedulePreviews() {
    if (resizePending) return;
    resizePending = true;
    window.requestAnimationFrame(() => {
      resizePending = false;
      galleries.forEach(renderPreview);
    });
  }

  function activateGallery(gallery) {
    group = gallery.photos;
    lastThumbnail = null;
    title.textContent = gallery.label + ' — I nostri lavori';
    backButton.setAttribute('aria-label', 'Tutte le foto di ' + gallery.label);
    resultCount.textContent = group.length === 1 ? '1 fotografia' : group.length + ' fotografie';
    allGrid.replaceChildren(...group.map(photoButton));
  }

  function openDialog() {
    if (dialog.open) return;
    lastTrigger = document.activeElement;
    window.scrollTo({ top: window.scrollY, left: window.scrollX, behavior: 'instant' });
    document.body.classList.add('gallery-open');
    dialog.showModal();
  }

  function setZoom(zoomed) {
    stage.classList.toggle('is-zoomed', zoomed);
    zoomButton.setAttribute('aria-pressed', String(zoomed));
    zoomButton.textContent = zoomed ? 'Riduci' : 'Ingrandisci';
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
    if (zoomed) {
      stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2);
      stage.scrollTop = Math.max(0, (stage.scrollHeight - stage.clientHeight) / 2);
    }
  }

  function showPhoto(index) {
    if (!group.length) return;
    currentIndex = (index + group.length) % group.length;
    const photo = group[currentIndex];
    setZoom(false);
    image.src = photo.src;
    image.alt = photo.alt;
    image.width = photo.width;
    image.height = photo.height;
    caption.textContent = photo.alt;
    count.textContent = (currentIndex + 1) + ' / ' + group.length;
    previousButton.disabled = group.length < 2;
    nextButton.disabled = group.length < 2;
    lastThumbnail = [...allGrid.children].find(button => button.dataset.photoId === photo.id);
  }

  function openPhoto(id) {
    const index = group.findIndex(photo => photo.id === id);
    if (index < 0) return;
    browser.hidden = true;
    viewer.hidden = false;
    showPhoto(index);
    openDialog();
    dialog.scrollTop = 0;
    backButton.focus({ preventScroll: true });
  }

  function showBrowser() {
    viewer.hidden = true;
    browser.hidden = false;
    setZoom(false);
    openDialog();
    if (lastThumbnail && allGrid.contains(lastThumbnail)) lastThumbnail.focus({ preventScroll: true });
    else dialog.querySelector('[data-gallery-close]').focus({ preventScroll: true });
  }

  galleries.forEach(gallery => {
    const hasPhotos = gallery.photos.length > 0;
    gallery.preview.hidden = !hasPhotos;
    gallery.empty.hidden = hasPhotos;
    gallery.browseButton.hidden = !hasPhotos;
    gallery.preview.dataset.previewCount = '0';
    gallery.summary.textContent = hasPhotos ? gallery.photos.length + ' foto' : '';
    if (!hasPhotos) return;
    gallery.browseButton.disabled = false;
    gallery.browseButton.setAttribute('aria-label', 'Sfoglia tutte le foto di ' + gallery.label);
    gallery.browseButton.addEventListener('click', () => {
      activateGallery(gallery);
      showBrowser();
    });
    gallery.preview.addEventListener('click', event => {
      const button = event.target.closest('[data-photo-id]');
      if (!button) return;
      activateGallery(gallery);
      openPhoto(button.dataset.photoId);
    });
    renderPreview(gallery);
  });

  allGrid.addEventListener('click', event => {
    const button = event.target.closest('[data-photo-id]');
    if (button) openPhoto(button.dataset.photoId);
  });
  backButton.addEventListener('click', showBrowser);
  zoomButton.addEventListener('click', () => setZoom(!stage.classList.contains('is-zoomed')));
  image.addEventListener('click', () => setZoom(!stage.classList.contains('is-zoomed')));
  previousButton.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(currentIndex + 1));
  dialog.querySelector('[data-gallery-close]').addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (viewer.hidden || (stage.classList.contains('is-zoomed') && event.target === stage)) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('gallery-open');
    setZoom(false);
    if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus({ preventScroll: true });
  });

  window.addEventListener('resize', schedulePreviews);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedulePreviews);
    galleries.forEach(gallery => observer.observe(gallery.element));
  }
})();
