// Leaflet mapa centrado en Universidad Manuela Beltrán, Bogotá
const lat = 4.64222, lng = -74.05444, zoom = 16;     // coords UMB
const map = L.map('map').setView([lat, lng], zoom);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '&copy; OpenStreetMap'
}).addTo(map);

const popup = '<strong>Universidad Manuela Beltrán (UMB)</strong><br/>Avenida Circunvalar # 60-00, Bogotá';
L.marker([lat, lng]).addTo(map).bindPopup(popup).openPopup();
