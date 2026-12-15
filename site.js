// A GitHub Pages-ready media loader. Missing assets leave designed placeholders.
async function assetExists(path) {
  try {
    const response = await fetch(path, { method: 'HEAD' });
    return response.ok;
  } catch (_) {
    return false; // File-system preview: leave the placeholder visible.
  }
}

async function loadReservedMedia() {
  for (const slot of document.querySelectorAll('.media-slot[data-asset]')) {
    const path = slot.dataset.asset;
    if (!(await assetExists(path))) continue;
    const isVideo = /\.mp4$/i.test(path);
    const media = document.createElement(isVideo ? 'video' : 'img');
    media.className = 'filled-media';
    if (isVideo) {
      media.src = path;
      media.playsInline = true;
      media.preload = 'metadata';
      media.muted = true;
      if (slot.classList.contains('hero-media')) {
        media.autoplay = true;
        media.loop = true;
      } else {
        media.controls = true;
      }
    } else {
      media.src = path;
      media.alt = slot.getAttribute('aria-label')?.replace(' placeholder', '') || '';
      media.loading = 'lazy';
    }
    slot.prepend(media);
    slot.classList.add('has-media');
  }

  for (const label of document.querySelectorAll('.additional-media [data-asset]')) {
    const path = label.dataset.asset;
    if (!(await assetExists(path))) continue;
    const link = document.createElement('a');
    link.href = path;
    link.className = 'media-pill';
    link.textContent = label.textContent;
    label.replaceWith(link);
  }

  const paperPath = 'assets/ifia-paper.pdf';
  if (await assetExists(paperPath)) {
    const status = document.getElementById('paper-file-status');
    const link = document.createElement('a');
    link.href = paperPath;
    link.textContent = 'Download PDF ↗';
    link.setAttribute('aria-label', 'Download IFIA manuscript PDF');
    status.replaceWith(link);
  }
}

loadReservedMedia();
