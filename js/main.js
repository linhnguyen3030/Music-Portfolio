  // Stop the page behind an open overlay (band page, About page, lightbox) from scrolling
  function syncScrollLock() {
    const overlayOpen =
      document.querySelector('.band-page.active') ||
      document.getElementById('lightbox').classList.contains('open');
    document.documentElement.classList.toggle('overlay-open', !!overlayOpen);
  }

  function showAboutPage() {
    document.querySelectorAll('.band-page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-about').classList.add('active');
    syncScrollLock();
  }
  function hideAboutPage() {
    document.getElementById('page-about').classList.remove('active');
    syncScrollLock();
  }
  function showPage(id) {
    document.querySelectorAll('.band-page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + id);
    if (page) page.classList.add('active');
    syncScrollLock();
  }
  function hidePage() {
    document.querySelectorAll('.band-page').forEach(p => p.classList.remove('active'));
    syncScrollLock();
  }

  // Populated from Sanity (js/sanity.js) or static fallback below
  window.mediaRegistry = window.mediaRegistry || {
    "tigers-eye": [null, null, null],
    whisk: [null, null, null],
    "cloud-companion": [null, null, null],
    "soul-sipper": [null, null, null],
    "savoy-big-band": [null, null, null],
    souveniir: [null, null, null],
  };

  function openLightbox(band, index) {
    const lb = document.getElementById('lightbox');
    const content = document.getElementById('lightbox-content');
    const src = window.mediaRegistry[band] && window.mediaRegistry[band][index];
    const isVideo = index < 3;

    if (src) {
      if (isVideo) {
        // playsinline keeps iPhones from jumping to their own full-screen player
        content.innerHTML = `<video src="${src}" controls autoplay playsinline style="max-width:90vw;max-height:90vh;border-radius:6px;"></video>`;
        // If the viewer still goes full screen (iOS) and exits it, close the lightbox too
        content.querySelector('video').addEventListener('webkitendfullscreen', () => closeLightbox());
      } else {
        content.innerHTML = `<img src="${src}" alt="media" style="max-width:90vw;max-height:90vh;border-radius:6px;object-fit:contain;">`;
      }
    } else {
      const label = isVideo ? 'Video' : 'Photo';
      content.innerHTML = `<div class="lightbox-placeholder"><div class="big-icon">${isVideo ? '▶' : '◻'}</div><p>${label} coming soon</p></div>`;
    }
    lb.classList.add('open');
    syncScrollLock();
  }

  function closeLightbox(e) {
    if (!e || e.target === document.getElementById('lightbox') || e.target.classList.contains('lightbox-close')) {
      const lb = document.getElementById('lightbox');
      const content = document.getElementById('lightbox-content');
      const video = content.querySelector('video');
      if (video) {
        // Fully stop and unload the video so it can't keep playing or stay on screen
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
      lb.classList.remove('open');
      content.innerHTML = '';
      syncScrollLock();
    }
  }

  // Fade in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
  window.__fadeObserver = observer;

  // Stagger children of fade-in parents
  document.querySelectorAll('.playing-grid, .session-cols, .gear-inner, .about-inner, .contact-inner').forEach(parent => {
    parent.querySelectorAll('.fade-in').forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.12}s`;
    });
  });
