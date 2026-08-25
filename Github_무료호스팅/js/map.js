// Leaflet.js map of all attractions (CDN, no API key required)

let leafletMap = null;
let markers = [];

function initMap() {
  leafletMap = L.map("map").setView([37.14, 126.85], 10);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(leafletMap);

  ATTRACTIONS.forEach((a) => {
    const marker = L.marker([a.lat, a.lng]).addTo(leafletMap);
    marker.bindPopup(buildPopupHtml(a));
    marker.attractionId = a.id;
    markers.push(marker);
  });
}

function buildPopupHtml(a) {
  return `<strong>${t(a.name)}</strong><br/>${t(a.tagline)}<br/><a href="#" onclick="openModal('${a.id}');return false;">${t(UI_STRINGS.viewOnMap)}</a>`;
}

function refreshMapLanguage() {
  markers.forEach((marker) => {
    const a = findAttraction(marker.attractionId);
    if (a) marker.setPopupContent(buildPopupHtml(a));
  });
}
