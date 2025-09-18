import { API } from './api.js';

const ytThumb = (url) => {
  if (!url) return '';
  const last = url.split('/').pop();
  const id = last.split('?')[0];
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
};

async function load(q='') {
  const items = await API.get(`/api/items${q ? `?q=${encodeURIComponent(q)}` : ''}`);
  document.getElementById('grid').innerHTML = items.map(it => `
    <div class="card">
      <img src="${ytThumb(it.videoUrl)}" alt="${it.title}" loading="lazy"/>
      <h3>${it.title}</h3>
      <p>${it.artist || ''} ${it.year ? `(${it.year})` : ''}</p>
      <p><a href="./detail.html?id=${it.id}">Ver detalle</a></p>
    </div>
  `).join('');
}

document.getElementById('search').onclick = () => load(document.getElementById('q').value);
load();
