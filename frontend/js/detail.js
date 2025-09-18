import { API } from './api.js';
const id = new URLSearchParams(location.search).get('id');

const ytThumb = (url) => {
  if (!url) return '';
  const last = url.split('/').pop();
  const vid = last.split('?')[0];
  return `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
};

(async () => {
  const it = await API.get(`/api/items/${id}`);
  document.getElementById('detail').innerHTML = `
    <div class="card">
      <h1>${it.title}</h1>
      <img src="${ytThumb(it.videoUrl)}" alt="${it.title}" style="max-width:380px" loading="lazy"/>
      <p><strong>Artista:</strong> ${it.artist || 'N/D'}</p>
      <p><strong>Año:</strong> ${it.year || 'N/D'}</p>
      <p><strong>Álbum:</strong> ${it.album || 'N/D'}</p>
      <p><strong>Género:</strong> ${it.genre || 'N/D'}</p>
      <p>${it.description || ''}</p>
      ${it.videoUrl ? `
        <div style="aspect-ratio:16/9; max-width:720px;">
          <iframe width="100%" height="100%" src="${it.videoUrl}" title="Video" frameborder="0" allowfullscreen></iframe>
        </div>` : ''}
    </div>`;
})();
