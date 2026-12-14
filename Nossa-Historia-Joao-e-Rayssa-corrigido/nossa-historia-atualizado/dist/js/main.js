(() => {
  const config = window.ALBUM_CONFIG;
  const $ = (id) => document.getElementById(id);
  const photos = config.photos;
  const timeline = $('timeline');
  const grid = $('photoGrid');
  let activePhoto = 0;

  function updateCounter() {
    const start = new Date(config.startDate).getTime();
    const now = Date.now();
    let remaining = Math.max(0, now - start);
    const days = Math.floor(remaining / 86400000); remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000); remaining %= 60000;
    const seconds = Math.floor(remaining / 1000);
    $('days').textContent = days.toLocaleString('pt-BR');
    $('hours').textContent = String(hours).padStart(2, '0');
    $('minutes').textContent = String(minutes).padStart(2, '0');
    $('seconds').textContent = String(seconds).padStart(2, '0');
  }
  updateCounter(); setInterval(updateCounter, 1000);

  config.events.forEach((event, index) => {
    const photo = photos[event.photo % photos.length];
    const article = document.createElement('article');
    article.className = `timeline-item ${index % 2 ? 'reverse' : ''}`;
    article.innerHTML = `
      <button class="timeline-photo polaroid" type="button" data-photo="${event.photo}" aria-label="Ampliar fotografia ${event.photo + 1}">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
      </button>`;
    timeline.appendChild(article);
  });

  photos.forEach((photo, index) => {
    const button = document.createElement('button');
    button.className = `gallery-photo gallery-photo-${index % 6}`;
    button.type = 'button'; button.dataset.photo = index;
    button.setAttribute('aria-label', `Abrir ${photo.caption}`);
    button.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" loading="lazy">`;
    grid.appendChild(button);
  });

  config.letters.forEach((letter, index) => {
    const button = document.createElement('button');
    button.className = 'envelope-card'; button.type = 'button';
    button.innerHTML = `<span class="envelope-art" aria-hidden="true"><span>✉</span></span><span class="envelope-number">CARTA 0${index + 1}</span><strong>${letter.title}</strong><span class="envelope-hint">TOQUE PARA ABRIR ↗</span>`;
    button.addEventListener('click', () => {
      $('letterTitle').textContent = letter.title;
      $('letterBody').textContent = letter.body;
      $('letterDialog').showModal();
    });
    $('lettersGrid').appendChild(button);
  });

  function showPhoto(index) {
    activePhoto = (index + photos.length) % photos.length;
    $('lightboxImage').src = photos[activePhoto].src;
    $('lightboxImage').alt = photos[activePhoto].caption;
    $('lightboxCaption').textContent = `${photos[activePhoto].caption} · ${activePhoto + 1} / ${photos.length}`;
    if (!$('lightbox').open) $('lightbox').showModal();
  }
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-photo]');
    if (button) showPhoto(Number(button.dataset.photo));
  });
  $('closeLightbox').addEventListener('click', () => $('lightbox').close());
  $('prevPhoto').addEventListener('click', () => showPhoto(activePhoto - 1));
  $('nextPhoto').addEventListener('click', () => showPhoto(activePhoto + 1));
  $('closeLetter').addEventListener('click', () => $('letterDialog').close());
  document.addEventListener('keydown', (event) => {
    if (!$('lightbox').open) return;
    if (event.key === 'ArrowRight') showPhoto(activePhoto + 1);
    if (event.key === 'ArrowLeft') showPhoto(activePhoto - 1);
  });
  [$('lightbox'), $('letterDialog')].forEach(dialog => dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  }));

  const progress = $('progress');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  };
  addEventListener('scroll', updateProgress, { passive: true }); updateProgress();

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.timeline-item, .gallery-photo, .envelope-card').forEach(el => observer.observe(el));
})();
