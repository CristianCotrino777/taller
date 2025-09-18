import { API } from './api.js';
document.getElementById('go').onclick = async () => {
  const q = document.getElementById('q').value.trim();
  if (!q) return;
  const recs = await API.get(`/api/items/ai/recommendations?q=${encodeURIComponent(q)}`);
  document.getElementById('out').innerHTML = recs.map(it => `
    <div class="card">
      <img src="${it.imageUrl || ''}" alt="${it.title}"/>
      <h3>${it.title}</h3>
      <p>${it.author || ''}</p>
      <a href="./detail.html?id=${it.id}">Ver detalle</a>
    </div>
  `).join('');
};