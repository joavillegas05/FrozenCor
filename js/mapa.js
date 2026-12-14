/* =====================================================================
   FROZENCOR · MAPA REAL DE CÓRDOBA (OpenStreetMap + Leaflet)
   Dibuja Circunvalación y las zonas de envío sobre el mapa de calles.
   Si el mapa no puede cargar (sin internet, etc.), queda el mapa dibujado.
   ===================================================================== */
(function () {
  "use strict";
  const caja = document.getElementById("mapa-real");
  if (!caja || typeof L === "undefined" || typeof MAPA_ENVIOS === "undefined") return;

  const COLORES = { dentro: "#23a160", zona1: "#1456b8", zona2: "#5f8fd6", zona3: "#9bb9e6", consultar: "#8a94a6" };
  const ACTIVO = "#ff7a2f";
  // localidades muy juntas: su nombre aparece al tocarlas o pasar el mouse
  const CHICAS = ["Villa Rivera Indarte", "Villa Warcalde", "Saldán"];
  const IZQ = ["La Calera", "Malagueño", "Montecristo"];

  const mapa = L.map(caja, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
  const capa = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  }).addTo(mapa);

  const poli = {};
  const estilo = (id, activo) => ({
    color: activo ? ACTIVO : COLORES[id],
    weight: activo ? 2.5 : 1,
    fillColor: activo ? ACTIVO : COLORES[id],
    fillOpacity: activo ? 0.22 : id === "dentro" ? 0.18 : 0.1,
  });

  // de afuera hacia adentro, para que cada zona quede clickeable
  ["zona3", "zona2", "zona1"].forEach((id) => {
    poli[id] = L.polygon(MAPA_ENVIOS[id], estilo(id, false)).addTo(mapa);
  });
  poli.dentro = L.polygon(MAPA_ENVIOS.anillo, estilo("dentro", false)).addTo(mapa);
  L.polygon(MAPA_ENVIOS.anillo, { color: "#0b2a5b", weight: 3, dashArray: "8 6", fill: false, interactive: false }).addTo(mapa);

  Object.entries(poli).forEach(([id, p]) => p.on("click", () => window.elegirZonaEnvio && window.elegirZonaEnvio(id)));

  const marcas = MAPA_ENVIOS.localidades.map((l) => {
    const m = L.circleMarker(l.ll, { radius: 5, color: "#fff", weight: 2, fillColor: COLORES[l.z], fillOpacity: 1 })
      .bindTooltip(l.n, {
        permanent: !CHICAS.includes(l.n),
        direction: IZQ.includes(l.n) ? "left" : "right",
        className: "mapa-etiqueta",
        offset: IZQ.includes(l.n) ? [-6, 0] : [6, 0],
      })
      .addTo(mapa);
    m.on("click", () => window.elegirZonaEnvio && window.elegirZonaEnvio(l.z));
    m.zona = l.z;
    return m;
  });

  mapa.fitBounds(poli.zona3.getBounds(), { padding: [6, 6] });

  window.mapaZonas = {
    marcar(id) {
      Object.entries(poli).forEach(([k, p]) => p.setStyle(estilo(k, k === id)));
      marcas.forEach((m) => m.setStyle({ fillColor: m.zona === id ? ACTIVO : COLORES[m.zona], radius: m.zona === id ? 7 : 5 }));
    },
  };

  const elegida = document.querySelector('.zona-op[aria-checked="true"]');
  window.mapaZonas.marcar(elegida ? elegida.dataset.zona : "dentro");

  // Mostrar el mapa real recién cuando cargan las calles; si no, queda el dibujo.
  let listo = false;
  capa.once("tileload", () => {
    listo = true;
    document.querySelector(".mapa").classList.add("mapa-ok");
    mapa.invalidateSize();
  });
  setTimeout(() => { if (!listo) caja.remove(); }, 8000);
})();
