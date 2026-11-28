const CLAVE = "consentimiento-medicion";
function cargarMedicion() {
  // acá iría el script de estadísticas de visitas, por ejemplo:
  // const s = document.createElement("script"); s.src = "https://..."; document.head.append(s);
  console.log("Medición de visitas activada");
}
function mostrarBanner() {
  const banner = document.createElement("div");
  banner.className = "banner-cookies";
  banner.setAttribute("role", "dialog");
  banner.innerHTML = `
    <p>Usamos almacenamiento local para que la app funcione. Con tu permiso, también medimos visitas
    de forma anónima para mejorarla. <a href="privacidad.html">Más info</a></p>
    <button data-r="no">Solo lo necesario</button>
    <button data-r="si">Aceptar medición</button>`;
  banner.addEventListener("click", (e) => {
    const r = e.target.dataset.r;
    if (!r) return;
    localStorage.setItem(CLAVE, r);
    banner.remove();
    if (r === "si") cargarMedicion();
  });
  document.body.append(banner);
}
const elegido = localStorage.getItem(CLAVE);
if (elegido === "si") cargarMedicion();
else if (!elegido) mostrarBanner();
