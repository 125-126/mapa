
/* ==========================================================
   NAVEGACIÓN SANTA LUCÍA 2 · CAM / AFT
   Datos originales conservados.
   2 AFT + clientes CAM + 3 tarjetas adicionales al final.
========================================================== */

const clientes = [
  {"fecha":"26/10/2026","tarjeta":"1135795","nombre":"SILVIA MARICELA SANCHEZ","telefono":"","saldo":2.0,"lat":13.8351029,"lon":-89.4310823,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1136342","nombre":"JULIA GOMEZ","telefono":"7805-6391","saldo":19.0,"lat":13.8345719,"lon":-89.4322591,"empresa":"CAM"},
  {"fecha":"13/3/2023","tarjeta":"1143386","nombre":"CECILIA GUADALUPE","telefono":"60425111","saldo":22.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"09/1/2023","tarjeta":"1156064","nombre":"MARIA DE LOS ANGELES COLINDRES","telefono":"7787-0949","saldo":27.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1157237","nombre":"HIVET HERLINDA VARTO","telefono":"7815-9106","saldo":14.0,"lat":13.8312454,"lon":-89.427142,"empresa":"CAM"},
  {"fecha":"18/3/2024","tarjeta":"1157250","nombre":"MARIA MANZANARES","telefono":"7623-1175","saldo":48.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"27/2/2023","tarjeta":"1157663","nombre":"EDWIN ROMERO","telefono":"61298850","saldo":43.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"11/9/2023","tarjeta":"1160159","nombre":"PAOLA HERNANDEZ PINEDA","telefono":"7503-6134","saldo":71.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"02/9/2024","tarjeta":"1162207","nombre":"ANTONIO LEAL FLORES","telefono":"6020-4941","saldo":18.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"31/12/2023","tarjeta":"1166255","nombre":"MARITZA BARRERA VASQUEZ","telefono":"6066-3667","saldo":50.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"25/3/2024","tarjeta":"1168922","nombre":"ASTRID MENDEZ","telefono":"6442-3312","saldo":82.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"30/6/2025","tarjeta":"1168923","nombre":"TATIANA MARTINEZ","telefono":"","saldo":22.0,"lat":13.8320729,"lon":-89.4326281,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1168928","nombre":"VERONICA FLORES","telefono":"7684-4994","saldo":147.0,"lat":13.8319505,"lon":-89.4325096,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1172214","nombre":"ALBERTO GARCIA","telefono":"","saldo":37.0,"lat":13.8354847,"lon":-89.4353035,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1173123","nombre":"ANGELICA MERCADO","telefono":"","saldo":24.0,"lat":13.8354227,"lon":-89.4353475,"empresa":"CAM"},
  {"fecha":"05/10/2026","tarjeta":"1178511","nombre":"CARINA GOMEZ","telefono":"","saldo":15.0,"lat":13.834529,"lon":-89.4323919,"empresa":"CAM"},
  {"fecha":"15/6/2026","tarjeta":"1178532","nombre":"IRSA SARAI FLORES","telefono":"7700-0017","saldo":26.0,"lat":13.8269999,"lon":-89.4232967,"empresa":"CAM"},
  {"fecha":"15/6/2026","tarjeta":"1178539","nombre":"FERNANDO JOSE HERNANDEZ","telefono":"","saldo":32.0,"lat":13.8270001,"lon":-89.4232986,"empresa":"CAM"},
  {"fecha":"05/10/2026","tarjeta":"1181629","nombre":"RAFAEL LOPEZ","telefono":"76358272","saldo":59.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"15/6/2026","tarjeta":"1182240","nombre":"ISABEL CASERES","telefono":"","saldo":53.0,"lat":13.8269966,"lon":-89.4232965,"empresa":"CAM"},
  {"fecha":"23/3/2026","tarjeta":"1182241","nombre":"ISAAC JACOBO FLORES","telefono":"75953161","saldo":35.0,"lat":13.8269635,"lon":-89.4233027,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1185930","nombre":"DOLORES BONILLA","telefono":"61574086","saldo":19.0,"lat":13.8333333,"lon":-89.4198134,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1185934","nombre":"ROSA DALILA LOPEZ","telefono":"72431075","saldo":43.0,"lat":13.8320661,"lon":-89.4251764,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1185937","nombre":"IRMA GUADALUPE AMAYA","telefono":"71976562","saldo":6.0,"lat":13.8315841,"lon":-89.4241724,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1185939","nombre":"CRUZ ROMERO","telefono":"","saldo":22.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1186735","nombre":"VICTOR ALEXANDER TRUJILLO","telefono":"7553-9796","saldo":33.0,"lat":13.8292279,"lon":-89.422018,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1193712","nombre":"MARIO GUSMAN","telefono":"76484819","saldo":38.0,"lat":13.8337674,"lon":-89.4272842,"empresa":"CAM"},
  {"fecha":"14/9/2026","tarjeta":"1194076","nombre":"MARIA HERNANDEZ","telefono":"75381016","saldo":44.0,"lat":13.8355085,"lon":-89.4353281,"empresa":"CAM"},
  {"fecha":"19/10/2026","tarjeta":"1194532","nombre":"ROXANA RAMIREZ","telefono":"7493-3355","saldo":15.0,"lat":13.8340078,"lon":-89.4207641,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1194533","nombre":"ANA CRUZ","telefono":"","saldo":5.0,"lat":13.8333912,"lon":-89.4266575,"empresa":"CAM"},
  {"fecha":"05/10/2026","tarjeta":"1194537","nombre":"RAFAEL LOPEZ","telefono":"76558272","saldo":165.0,"lat":13.837837837837839,"lon":-89.42422919923985,"empresa":"CAM"},
  {"fecha":"04/5/2026","tarjeta":"1195525","nombre":"CECILIA RAMIREZ","telefono":"","saldo":51.0,"lat":13.8340102,"lon":-89.4207662,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1194872","nombre":"CECILIA MORENO","telefono":"7917-4197","saldo":8.0,"lat":13.8291647,"lon":-89.4232862,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1194883","nombre":"MILEYDI ARTIAGA","telefono":"6454-4359","saldo":20.0,"lat":13.8284191,"lon":-89.4186614,"empresa":"CAM"},
  {"fecha":"06/4/2026","tarjeta":"1194884","nombre":"YESSENIA ELIZABETH VASQUEZ","telefono":"7273-6661","saldo":57.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1194885","nombre":"HUGO GONZALEZ","telefono":"6004-1029","saldo":10.0,"lat":13.837837837837839,"lon":-89.42422919923985,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1194886","nombre":"MAYERLI PEREDOMO","telefono":"6082-3740","saldo":25.0,"lat":13.8317328,"lon":-89.4211966,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1196302","nombre":"ESTER GALLARDO","telefono":"7665-2354","saldo":36.0,"lat":13.8347477,"lon":-89.4337962,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1195203","nombre":"SAILVIA MARTINEZ","telefono":"6921-0071","saldo":14.0,"lat":13.8293289,"lon":-89.4219861,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1198106","nombre":"ANDREA RAMIREZ","telefono":"","saldo":3.0,"lat":13.8340081,"lon":-89.4207627,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1198400","nombre":"KAREN QUIJADA","telefono":"7739-6329","saldo":14.0,"lat":13.837837837837839,"lon":-89.42422919923985,"empresa":"CAM"},
  {"fecha":"28/9/2026","tarjeta":"1198401","nombre":"MARIELOS SEGURA","telefono":"78177176","saldo":38.0,"lat":13.8340031,"lon":-89.419374,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1199456","nombre":"EVANGELINA HERNANDEZ","telefono":"7058-7626","saldo":27.0,"lat":13.8348314,"lon":-89.4310923,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1200572","nombre":"YOSELIN GOMEZ","telefono":"","saldo":4.0,"lat":13.8345238,"lon":-89.4323919,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1211452","nombre":"ESTER GALLARDO","telefono":"7661-2354","saldo":21.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1201325","nombre":"PEDRO ACEVEDO MENJIVAR","telefono":"70831374","saldo":7.0,"lat":13.8301283,"lon":-89.4198626,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1203953","nombre":"ELSI GUARDADO","telefono":"7916-2558","saldo":28.0,"lat":13.8350962,"lon":-89.434501,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1205182","nombre":"MARIA CRUZ","telefono":"76652359","saldo":14.0,"lat":13.8347522,"lon":-89.4338032,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1204750","nombre":"BEATRIZ QUIJADA","telefono":"60059837","saldo":11.0,"lat":13.8311103,"lon":-89.4218496,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1205703","nombre":"EVANGELINA HERNANDEZ","telefono":"7058-7626","saldo":123.0,"lat":13.8348314,"lon":-89.4310923,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1206475","nombre":"GONZALO GUTIERREZ","telefono":"7945-3609","saldo":27.0,"lat":13.8282532,"lon":-89.4220652,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1207791","nombre":"KARLA EUGENIA FLAMENCO","telefono":"7007-2790","saldo":55.0,"lat":13.8293781,"lon":-89.4220233,"empresa":"CAM"},
  {"fecha":"19/10/2026","tarjeta":"1208185","nombre":"VICTOR RAMIRES","telefono":"","saldo":31.0,"lat":13.8339943,"lon":-89.4207564,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1208496","nombre":"SANDRA GARCIA","telefono":"6036-4338","saldo":80.0,"lat":13.837837837837839,"lon":-89.42422919923985,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1209281","nombre":"ERMELINDA SAGETH","telefono":"68476161","saldo":2.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1209282","nombre":"SANDRA HERNANDEZ","telefono":"75371018","saldo":10.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1209601","nombre":"ARACELY SABELA","telefono":"61649907","saldo":95.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1209602","nombre":"GABRIELA CALDERON","telefono":"68206812","saldo":66.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1209603","nombre":"CLAUDIA GARCIA","telefono":"69909195","saldo":20.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1209604","nombre":"GABRIELA RAMIREZ","telefono":"76138884","saldo":59.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1209605","nombre":"MARLIN LIMA","telefono":"63127977","saldo":75.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1209606","nombre":"SANTOS MORENO","telefono":"79174197","saldo":55.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"09/11/2026","tarjeta":"1209628","nombre":"MARIA ERCILIA CABALLERO","telefono":"71516073","saldo":78.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1209633","nombre":"VERONICA VALLADARES","telefono":"6029-5000","saldo":50.0,"lat":13.837837837837839,"lon":-89.42422919923985,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1209634","nombre":"LUZ ALVARENGA","telefono":"","saldo":75.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1209635","nombre":"MARIA CERRITOS","telefono":"6002-2731","saldo":48.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"02/11/2026","tarjeta":"1209636","nombre":"BEATRIZ RAMIREZ","telefono":"7451-1022","saldo":58.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1209637","nombre":"CLAUDIA MARIBEL GARCIA","telefono":"6990-9195","saldo":50.0,"lat":13.837837837837839,"lon":-89.44278579380288,"empresa":"CAM"},
  {"fecha":"23/11/2026","tarjeta":"1210658","nombre":"MARIA CERRITOS","telefono":"61649907","saldo":55.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"16/11/2026","tarjeta":"1212554","nombre":"IRMA GUADALUPE BONILLA","telefono":"7197-6562","saldo":35.0,"lat":null,"lon":null,"empresa":"CAM"},
  {"fecha":"30/10/2023","tarjeta":"15696","nombre":"SILVIA ROXANA SANDOVAL","telefono":"77994918","saldo":39.0,"lat":null,"lon":null,"empresa":"AFT"},
  {"fecha":"23/11/2026","tarjeta":"24534","nombre":"MARTA MURCIA","telefono":"","saldo":59.0,"lat":13.8341197,"lon":-89.4273036,"empresa":"AFT"}
];

/* ==========================================================
   CONFIGURACIÓN Y ORDEN FIJO
========================================================== */

const OSRM_URL = 'https://router.project-osrm.org';
const STORAGE_KEY = 'santa-lucia-2-coordenadas-v1';

const $ = id => document.getElementById(id);
const dinero = n => '$' + Number(n || 0).toFixed(2);

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const ORDEN_TARJETAS = [
  '15696', '24534',
  '1172214', '1173123', '1209282', '1194076',
  '1166255', '1196302', '1205182', '1160159',
  '1203953', '1143386', '1156064', '1157250',
  '1209635', '1209601', '1168928', '1168923',
  '1209628', '1194884', '1168922', '1200572',
  '1178511', '1136342', '1209602', '1209637',
  '1209603', '1135795', '1205703', '1199456',
  '1157237', '1193712', '1209634', '1209636',
  '1209604', '1209605', '1185939', '1194533',
  '1162207', '1181629', '1194537', '1185934',
  '1185937', '1208496', '1204750', '1198400',
  '1194886', '1198106', '1194532', '1208185',
  '1195525', '1185930', '1198401', '1194885',
  '1201325', '1194883', '1195203', '1209633',
  '1207791', '1209281', '1186735', '1206475',
  '1209606', '1194872', '1157663', '1178532',
  '1182241', '1178539', '1182240',
  '1210658', '1212554', '1211452'
];

const mapaOrden = new Map(ORDEN_TARJETAS.map((t, i) => [t, i]));

// Validar que no existan tarjetas repetidas o ausentes del orden.
const tarjetasVistas = new Set();
const duplicadas = [];

clientes.forEach(c => {
  if (tarjetasVistas.has(c.tarjeta)) duplicadas.push(c.tarjeta);
  tarjetasVistas.add(c.tarjeta);
});

const faltantesEnDatos = ORDEN_TARJETAS.filter(t => !tarjetasVistas.has(t));
const extrasEnDatos = clientes
  .filter(c => !mapaOrden.has(c.tarjeta))
  .map(c => c.tarjeta);

if (duplicadas.length) {
  console.warn('Tarjetas duplicadas:', duplicadas);
}
if (faltantesEnDatos.length) {
  console.warn('Tarjetas del orden que no están en los datos:', faltantesEnDatos);
}
if (extrasEnDatos.length) {
  console.warn('Tarjetas fuera del orden fijo:', extrasEnDatos);
}

// Orden estable: primero el orden establecido y después cualquier extra.
clientes.sort((a, b) => {
  const ordenA = mapaOrden.has(a.tarjeta)
    ? mapaOrden.get(a.tarjeta)
    : Number.MAX_SAFE_INTEGER;

  const ordenB = mapaOrden.has(b.tarjeta)
    ? mapaOrden.get(b.tarjeta)
    : Number.MAX_SAFE_INTEGER;

  if (ordenA !== ordenB) return ordenA - ordenB;

  return 0;
});

// El correlativo depende exclusivamente del orden, nunca de las coordenadas.
clientes.forEach((c, i) => {
  c.correlativo = i + 1;
});

/* ==========================================================
   VALIDACIÓN DE COORDENADAS
========================================================== */

function coordenadaValida(lat, lon) {
  if (
    lat === null || lat === undefined || lat === '' ||
    lon === null || lon === undefined || lon === ''
  ) {
    return false;
  }

  const nLat = Number(lat);
  const nLon = Number(lon);

  return Number.isFinite(nLat) &&
    Number.isFinite(nLon) &&
    nLat >= -90 && nLat <= 90 &&
    nLon >= -180 && nLon <= 180;
}

function tieneCoordenadas(c) {
  return !!c && coordenadaValida(c.lat, c.lon);
}

/* ==========================================================
   COORDENADAS GUARDADAS
========================================================== */

function cargarCoordenadasGuardadas() {
  try {
    const guardadas = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '{}'
    );

    clientes.forEach(c => {
      const dato = guardadas[c.tarjeta];
      if (!dato || !coordenadaValida(dato.lat, dato.lon)) return;

      c.lat = Number(dato.lat);
      c.lon = Number(dato.lon);
    });
  } catch (error) {
    console.warn('No se pudieron cargar las coordenadas guardadas.', error);
  }
}

function guardarCoordenadas() {
  const datos = {};

  clientes.forEach(c => {
    if (tieneCoordenadas(c)) {
      datos[c.tarjeta] = {
        lat: Number(c.lat),
        lon: Number(c.lon)
      };
    }
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    return true;
  } catch (error) {
    console.error('No se pudieron guardar las coordenadas.', error);
    alert('Las coordenadas están en pantalla, pero el navegador no pudo guardarlas permanentemente.');
    return false;
  }
}

cargarCoordenadasGuardadas();

function obtenerUbicados() {
  return clientes.filter(tieneCoordenadas);
}

function obtenerPendientes() {
  return clientes.filter(c => !tieneCoordenadas(c));
}

/* ==========================================================
   ESTADO GENERAL
========================================================== */

let filtroEmpresa = 'TODOS';
let clienteSeleccionado = null;
let indiceDestino = -1;
let capaActual = 'sat';
let navegando = false;
let vozActiva = true;
let modoCaptura = false;

let posicionActual = null;
let marcadorUsuario = null;
let circuloPrecision = null;
let lineaRuta = null;
let watchId = null;

let pasosRuta = [];
let ultimoPasoHablado = -1;
let ultimoOrigenRuta = null;
let solicitudEnCurso = false;
let ultimaSolicitudRuta = 0;

const marcadores = new Map();

/* ==========================================================
   LISTA LATERAL: ABRIR Y CERRAR
========================================================== */

function mostrarListaClientes(mostrar = true) {
  const lista = $('clientList');
  const boton = $('toggleClients');

  if (!lista) return;

  lista.hidden = !mostrar;

  if (boton) {
    boton.setAttribute('aria-expanded', mostrar ? 'true' : 'false');
  }

  if (mostrar) {
    setTimeout(() => map.invalidateSize(), 250);
  } else {
    setTimeout(() => map.invalidateSize(), 250);
  }
}

$('toggleClients')?.addEventListener('click', () => {
  const lista = $('clientList');
  if (!lista) return;

  mostrarListaClientes(lista.hidden);
});

$('closeClientList')?.addEventListener('click', () => {
  mostrarListaClientes(false);
});

// La lista comienza cerrada si existe el botón para abrirla.
if ($('clientList')) {
  $('clientList').hidden = true;
}
$('toggleClients')?.setAttribute('aria-expanded', 'false');

/* ==========================================================
   MAPA Y CAPAS
========================================================== */

const map = L.map('map', {
  zoomControl: true
}).setView([13.8338, -89.4275], 16);

const satelite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  {
    maxZoom: 19,
    attribution: 'Imagery © Esri'
  }
).addTo(map);

const etiquetas = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
  {
    maxZoom: 19,
    attribution: 'Labels © Esri'
  }
).addTo(map);

const calles = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
  {
    maxZoom: 19,
    attribution: 'Tiles © Esri'
  }
);

function activarSatelite() {
  if (!map.hasLayer(satelite)) map.addLayer(satelite);
  if (!map.hasLayer(etiquetas)) map.addLayer(etiquetas);
  if (map.hasLayer(calles)) map.removeLayer(calles);

  capaActual = 'sat';
}

function activarCalles() {
  if (map.hasLayer(satelite)) map.removeLayer(satelite);
  if (map.hasLayer(etiquetas)) map.removeLayer(etiquetas);
  if (!map.hasLayer(calles)) map.addLayer(calles);

  capaActual = 'calles';
}

/* ==========================================================
   MARCADORES CON CORRELATIVO
========================================================== */

function crearIcono(numero, estado = 'pendiente') {
  const actual = estado === 'actual';
  const visitado = estado === 'visitado';

  const tamaño = actual ? 48 : 30;
  const color = actual ? '#ed850c' : visitado ? '#159447' : '#1677d2';

  const contenido = visitado
    ? `<path d="M9 15 L13 19 L21 10" fill="none"
         stroke="white" stroke-width="3"
         stroke-linecap="round" stroke-linejoin="round"/>`
    : actual
      ? `<text x="24" y="30" text-anchor="middle"
           font-size="16" font-weight="900" fill="white">${numero}</text>`
      : '';

  return L.divIcon({
    className: 'marcador-cliente',
    html: `
      <div style="
        width:${tamaño}px;
        height:${tamaño}px;
        border-radius:50%;
        background:${color};
        border:3px solid white;
        box-shadow:0 2px 7px rgba(0,0,0,.45);
        display:flex;
        align-items:center;
        justify-content:center;
        box-sizing:border-box;
      ">
        <svg width="${actual ? 40 : 24}" height="${actual ? 40 : 24}"
             viewBox="0 0 30 30">
          ${contenido}
        </svg>
      </div>`,
    iconSize: [tamaño, tamaño],
    iconAnchor: [tamaño / 2, tamaño / 2],
    popupAnchor: [0, -tamaño / 2]
  });
}

function crearMarcadores() {
  marcadores.forEach(marker => map.removeLayer(marker));
  marcadores.clear();

  clientes.forEach(c => {
    if (!tieneCoordenadas(c)) return;

    const marker = L.marker([c.lat, c.lon], {
      icon: crearIconoGotita(c.correlativo),
      title: `${c.correlativo}. ${c.nombre}`
    }).addTo(map);

    marker.bindPopup(`
      <div class="popup-cliente">
        <strong>${c.correlativo}. ${esc(c.nombre)}</strong>
        <p>Tarjeta: ${esc(c.tarjeta)}</p>
        <p>Empresa: ${esc(c.empresa)}</p>
        <p>Saldo: ${dinero(c.saldo)}</p>
        <p>Último pago: ${esc(c.fecha)}</p>
        <p>Teléfono: ${esc(c.telefono || 'No registrado')}</p>
        <button type="button" class="popup-consultar"
          onclick="window.consultarTarjeta('${esc(c.tarjeta)}')">
          Consultar tarjeta
        </button>
      </div>
    `);

    // Tocar el marcador selecciona al cliente, pero NO abre la consulta.
    marker.on('click', () => {
      seleccionarCliente(c, false);
      hablar(`Cliente ${c.correlativo}: ${c.nombre}.`);
    });

    marcadores.set(c.tarjeta, marker);
  });
}

window.consultarTarjeta = tarjeta => {
  const c = clientes.find(x => x.tarjeta === String(tarjeta));
  if (c) abrirConsultaTarjeta(c);
};

/* ==========================================================
   CONSULTA CAM / AFT
========================================================== */

function abrirConsultaTarjeta(c) {
  const base = c.empresa === 'CAM'
    ? 'https://amayafuturo.com:4433/CONSULTARTARJETA.asp'
    : 'https://amayafuturo.com/CONSULTARTARJETA.asp';

  if (!['CAM', 'AFT'].includes(c.empresa)) {
    alert('No se reconoce la empresa de esta tarjeta.');
    return;
  }

  window.open(
    base + '?tarjeta=' + encodeURIComponent(c.tarjeta),
    '_blank',
    'noopener'
  );
}

/* ==========================================================
   LISTA PRINCIPAL Y LISTA DE PENDIENTES
========================================================== */

function renderClientes() {
  const texto = ($('searchClient')?.value || '')
    .trim()
    .toLowerCase();

  const filtrados = clientes.filter(c => {
    const empresaOk =
      filtroEmpresa === 'TODOS' || c.empresa === filtroEmpresa;

    const textoOk = !texto ||
      [c.nombre, c.tarjeta, c.telefono, c.empresa]
        .some(v => String(v || '').toLowerCase().includes(texto));

    return empresaOk && textoOk;
  });

  const ubicados = filtrados.filter(tieneCoordenadas);
  const pendientes = filtrados.filter(c => !tieneCoordenadas(c));

  if ($('clientCount')) {
    $('clientCount').textContent = `${ubicados.length} ubicados`;
  }

  if ($('pendingCount')) {
    $('pendingCount').textContent =
      `${obtenerPendientes().length} pendientes`;
  }

  if ($('clientItems')) {
    $('clientItems').innerHTML =
      ubicados.map(c => plantillaCliente(c, true)).join('') ||
      '<p class="lista-vacia">No hay clientes ubicados.</p>';
  }

  if ($('pendingItems')) {
    $('pendingItems').innerHTML =
      pendientes.map(c => plantillaCliente(c, false)).join('') ||
      '<p class="lista-vacia">No hay clientes pendientes.</p>';
  }
}

function plantillaCliente(c, ubicado) {
  const seleccionado =
    clienteSeleccionado?.tarjeta === c.tarjeta
      ? ' seleccionado'
      : '';

  return `
    <article
      class="${ubicado ? 'client-item' : 'pending-item'}${seleccionado}"
      data-tarjeta="${esc(c.tarjeta)}">

      <div class="client-item-top">
        <strong>${c.correlativo}. ${esc(c.nombre)}</strong>
        <span class="empresa ${esc(c.empresa.toLowerCase())}">
          ${esc(c.empresa)}
        </span>
      </div>

      <p>Tarjeta: ${esc(c.tarjeta)}</p>
      <p>Teléfono: ${esc(c.telefono || 'No registrado')}</p>
      <p>Último pago: ${esc(c.fecha)}</p>
      <p class="saldo">Saldo: ${dinero(c.saldo)}</p>

      <span class="${ubicado ? 'estado-ubicado' : 'estado-pendiente'}">
        ${ubicado ? 'GPS registrado' : 'Sin coordenadas'}
      </span>

      ${ubicado ? '' : `
        <button
          type="button"
          class="btn-capturar"
          data-capturar="${esc(c.tarjeta)}">
          Registrar ubicación
        </button>
      `}
    </article>
  `;
}

function manejarClicLista(event) {
  const botonCapturar = event.target.closest('[data-capturar]');

  if (botonCapturar) {
    const c = clientes.find(
      x => x.tarjeta === botonCapturar.dataset.capturar
    );

    if (c) iniciarCaptura(c);
    return;
  }

  const item = event.target.closest('[data-tarjeta]');
  if (!item) return;

  const c = clientes.find(
    x => x.tarjeta === item.dataset.tarjeta
  );

  if (c) seleccionarCliente(c);
}

$('clientItems')?.addEventListener('click', manejarClicLista);
$('pendingItems')?.addEventListener('click', manejarClicLista);
$('searchClient')?.addEventListener('input', renderClientes);

function cambiarFiltro(filtro) {
  filtroEmpresa = filtro;

  $('filterAll')?.classList.toggle('active', filtro === 'TODOS');
  $('filterCAM')?.classList.toggle('active', filtro === 'CAM');
  $('filterAFT')?.classList.toggle('active', filtro === 'AFT');

  renderClientes();
}

$('filterAll')?.addEventListener('click', () => cambiarFiltro('TODOS'));
$('filterCAM')?.addEventListener('click', () => cambiarFiltro('CAM'));
$('filterAFT')?.addEventListener('click', () => cambiarFiltro('AFT'));

/* ==========================================================
   SELECCIÓN DE CLIENTE
========================================================== */

function seleccionarCliente(c, centrar = true) {
  if (!c) return;

  clienteSeleccionado = c;

  const ubicados = obtenerUbicados();

  indiceDestino = ubicados.findIndex(
    x => x.tarjeta === c.tarjeta
  );

  renderClientes();

  if ($('destName')) {
    $('destName').textContent =
      `${c.correlativo}. ${c.nombre}`;
  }

  if ($('instruction')) {
    $('instruction').textContent = tieneCoordenadas(c)
      ? `Visita ${c.correlativo}. Tarjeta ${c.tarjeta} · ${c.empresa} · Saldo ${dinero(c.saldo)}.`
      : 'Este cliente no tiene coordenadas. Registra su ubicación con GPS o seleccionando un punto del mapa.';
  }

  if ($('next')) {
    $('next').disabled =
      indiceDestino < 0 ||
      indiceDestino >= ubicados.length - 1;
  }

  if (!tieneCoordenadas(c)) {
    if ($('status')) {
      $('status').textContent = 'Cliente pendiente de ubicación';
    }
    return;
  }

  if (centrar) {
    map.setView([c.lat, c.lon], 18);
    marcadores.get(c.tarjeta)?.openPopup();
  }

  if (navegando && posicionActual) {
    calcularRuta(posicionActual, true);
  }
}

/* ==========================================================
   CAPTURA DE COORDENADAS
========================================================== */

function activarModoCaptura(c) {
  if (!c) {
    alert('Selecciona un cliente antes de registrar su ubicación.');
    return;
  }

  clienteSeleccionado = c;
  modoCaptura = true;

  seleccionarCliente(c, false);

  document.body.classList.add('capturing-coordinates');

  mostrarListaClientes(false);

  if ($('instruction')) {
    $('instruction').textContent =
      `CAPTURA DE UBICACIÓN: ${c.correlativo}. ${c.nombre}. Pulsa GPS o toca su domicilio en el mapa.`;
  }

  if ($('status')) {
    $('status').textContent = 'Modo de captura activado';
  }

  if ($('gpsBadge')) {
    $('gpsBadge').textContent = 'Selecciona GPS o mapa';
  }

  if ($('cancelCapture')) {
    $('cancelCapture').hidden = false;
  }
}

function iniciarCaptura(c) {
  activarModoCaptura(c);
}

function cancelarCaptura() {
  modoCaptura = false;

  document.body.classList.remove('capturing-coordinates');

  if ($('cancelCapture')) {
    $('cancelCapture').hidden = true;
  }

  if ($('status')) {
    $('status').textContent = 'Captura cancelada';
  }

  if ($('instruction')) {
    $('instruction').textContent = clienteSeleccionado
      ? `${clienteSeleccionado.correlativo}. ${clienteSeleccionado.nombre} seleccionado.`
      : 'Selecciona un cliente para continuar.';
  }

  if ($('gpsBadge')) {
    $('gpsBadge').textContent =
      posicionActual ? 'GPS: activo' : 'GPS: sin activar';
  }
}

function guardarUbicacionCliente(c, lat, lon) {
  if (!c || !coordenadaValida(lat, lon)) {
    alert('Las coordenadas no son válidas.');
    return;
  }

  c.lat = Number(lat);
  c.lon = Number(lon);

  guardarCoordenadas();

  modoCaptura = false;
  document.body.classList.remove('capturing-coordinates');

  if ($('cancelCapture')) {
    $('cancelCapture').hidden = true;
  }

  crearMarcadores();
  renderClientes();

  seleccionarCliente(c, true);

  if ($('status')) {
    $('status').textContent = 'Coordenadas guardadas correctamente';
  }

  if ($('instruction')) {
    $('instruction').textContent =
      `Ubicación guardada para ${c.correlativo}. ${c.nombre}.`;
  }

  hablar(`Ubicación guardada para ${c.nombre}.`);
}

// Captura manual: tocar el punto exacto del domicilio en el mapa.
map.on('click', event => {
  if (!modoCaptura || !clienteSeleccionado) return;

  const lat = event.latlng.lat;
  const lon = event.latlng.lng;

  const confirmar = confirm(
    `¿Guardar esta ubicación para ${clienteSeleccionado.nombre}?\n\n` +
    `Latitud: ${lat.toFixed(7)}\n` +
    `Longitud: ${lon.toFixed(7)}`
  );

  if (confirmar) {
    guardarUbicacionCliente(clienteSeleccionado, lat, lon);
  }
});

function capturarConGPS() {
  if (!modoCaptura || !clienteSeleccionado) {
    alert('Primero selecciona un cliente y pulsa Registrar ubicación.');
    return;
  }

  if (!navigator.geolocation) {
    alert('El navegador no permite utilizar GPS.');
    return;
  }

  if ($('status')) {
    $('status').textContent = 'Obteniendo ubicación GPS…';
  }

  navigator.geolocation.getCurrentPosition(
    p => {
      const precision = p.coords.accuracy;

      if (precision && precision > 100) {
        const continuar = confirm(
          `La precisión del GPS es de aproximadamente ${Math.round(precision)} metros.\n\n¿Deseas guardar esta ubicación de todas formas?`
        );

        if (!continuar) return;
      }

      guardarUbicacionCliente(
        clienteSeleccionado,
        p.coords.latitude,
        p.coords.longitude
      );
    },
    errorGPS,
    {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 0
    }
  );
}

$('captureGPS')?.addEventListener('click', capturarConGPS);

$('captureMap')?.addEventListener('click', () => {
  if (!clienteSeleccionado) {
    const pendiente = obtenerPendientes()[0];

    if (!pendiente) {
      alert('No hay clientes pendientes de ubicación.');
      return;
    }

    activarModoCaptura(pendiente);
  } else {
    activarModoCaptura(clienteSeleccionado);
  }

  if ($('instruction')) {
    $('instruction').textContent =
      `Toca en el mapa el domicilio de ${clienteSeleccionado.nombre} para guardar su ubicación.`;
  }

  if ($('status')) {
    $('status').textContent = 'Toca el punto del domicilio en el mapa';
  }
});

$('cancelCapture')?.addEventListener('click', cancelarCaptura);

/* ==========================================================
   EXPORTAR COORDENADAS
========================================================== */

function exportarCoordenadas() {
  const datos = {
    aplicacion: 'Navegación Santa Lucía 2',
    version: 1,
    fechaExportacion: new Date().toISOString(),
    coordenadas: {}
  };

  clientes.forEach(c => {
    if (tieneCoordenadas(c)) {
      datos.coordenadas[c.tarjeta] = {
        lat: Number(c.lat),
        lon: Number(c.lon)
      };
    }
  });

  const archivo = new Blob(
    [JSON.stringify(datos, null, 2)],
    { type: 'application/json' }
  );

  const url = URL.createObjectURL(archivo);
  const enlace = document.createElement('a');

  enlace.href = url;
  enlace.download = 'coordenadas-santa-lucia-2.json';

  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ==========================================================
   IMPORTAR COORDENADAS
========================================================== */

function importarCoordenadas(archivo) {
  if (!archivo) return;

  const lector = new FileReader();

  lector.onload = () => {
    try {
      const datos = JSON.parse(lector.result);
      const coordenadas = datos.coordenadas || datos;

      if (
        !coordenadas ||
        typeof coordenadas !== 'object' ||
        Array.isArray(coordenadas)
      ) {
        throw new Error('Estructura de coordenadas incorrecta.');
      }

      let importadas = 0;
      let rechazadas = 0;

      clientes.forEach(c => {
        const dato = coordenadas[c.tarjeta];

        if (!dato) return;

        if (!coordenadaValida(dato.lat, dato.lon)) {
          rechazadas++;
          return;
        }

        c.lat = Number(dato.lat);
        c.lon = Number(dato.lon);
        importadas++;
      });

      guardarCoordenadas();
      crearMarcadores();
      renderClientes();

      if (clienteSeleccionado) {
        seleccionarCliente(clienteSeleccionado, false);
      }

      alert(
        `Importación completada.\n\n` +
        `Coordenadas actualizadas: ${importadas}\n` +
        `Registros rechazados: ${rechazadas}\n` +
        `Pendientes actuales: ${obtenerPendientes().length}`
      );

    } catch (error) {
      console.error(error);
      alert('El archivo no tiene un formato JSON válido de coordenadas.');
    }
  };

  lector.onerror = () => {
    alert('No se pudo leer el archivo seleccionado.');
  };

  lector.readAsText(archivo);
}

$('exportCoordinates')?.addEventListener(
  'click',
  exportarCoordenadas
);

$('importCoordinates')?.addEventListener('click', () => {
  $('coordinateFile')?.click();
});

$('coordinateFile')?.addEventListener('change', event => {
  const archivo = event.target.files?.[0];

  if (archivo) {
    importarCoordenadas(archivo);
  }

  event.target.value = '';
});

/* ==========================================================
   DISTANCIA Y TIEMPO
========================================================== */

function distanciaMetros(a, b) {
  const R = 6371000;
  const rad = x => x * Math.PI / 180;

  const dLat = rad(b[0] - a[0]);
  const dLon = rad(b[1] - a[1]);

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a[0])) *
    Math.cos(rad(b[0])) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(Math.sqrt(x));
}

function formatoDistancia(m) {
  return m < 1000
    ? `${Math.round(m)} m`
    : `${(m / 1000).toFixed(1)} km`;
}

function formatoTiempo(segundos) {
  const min = Math.max(1, Math.round(segundos / 60));

  return min >= 60
    ? `${Math.floor(min / 60)} h ${min % 60} min`
    : `${min} min`;
}

function setEstado(texto) {
  if ($('status')) {
    $('status').textContent = texto;
  }
}

/* ==========================================================
   VOZ E INDICACIONES
========================================================== */

function hablar(texto) {
  if (!vozActiva || !('speechSynthesis' in window)) return;

  speechSynthesis.cancel();

  const voz = new SpeechSynthesisUtterance(texto);
  voz.lang = 'es-SV';
  voz.rate = 1;

  speechSynthesis.speak(voz);
}

function textoPaso(step) {
  const m = step.maneuver || {};
  const type = m.type || '';
  const mod = m.modifier || '';

  let accion = 'Continúa';

  if (type === 'turn') {
    accion = ({
      left: 'Gira a la izquierda',
      right: 'Gira a la derecha',
      'slight left': 'Gira ligeramente a la izquierda',
      'slight right': 'Gira ligeramente a la derecha',
      'sharp left': 'Gira pronunciadamente a la izquierda',
      'sharp right': 'Gira pronunciadamente a la derecha',
      uturn: 'Haz un retorno'
    })[mod] || 'Gira';
  } else if (type === 'roundabout' || type === 'rotary') {
    accion = 'En la rotonda, toma la salida';
  } else if (type === 'merge') {
    accion = 'Incorpórate';
  } else if (type === 'fork') {
    accion = mod.includes('left')
      ? 'Mantente a la izquierda'
      : 'Mantente a la derecha';
  } else if (type === 'arrive') {
    accion = 'Has llegado a tu destino';
  } else if (type === 'depart') {
    accion = 'Comienza a avanzar';
  }

  return accion +
    (step.name ? ` hacia ${step.name}` : '') +
    '.';
}

function actualizarIndicacion(pos) {
  if (!pasosRuta.length) return;

  // Busca el siguiente paso que todavía está delante del usuario.
  let indice = -1;
  let menorDistancia = Infinity;

  for (let i = 0; i < pasosRuta.length; i++) {
    const loc = pasosRuta[i].maneuver?.location;
    if (!loc) continue;

    const metros = distanciaMetros(pos, [loc[1], loc[0]]);

    if (metros < menorDistancia && metros > 18) {
      menorDistancia = metros;
      indice = i;
    }
  }

  if (indice < 0) {
    indice = pasosRuta.length - 1;
    menorDistancia = 0;
  }

  const paso = pasosRuta[indice];

  const frase =
    (menorDistancia > 0
      ? `En ${formatoDistancia(menorDistancia)}: `
      : '') +
    textoPaso(paso);

  if ($('instruction')) {
    $('instruction').textContent = frase;
  }

  if (indice !== ultimoPasoHablado && menorDistancia < 220) {
    ultimoPasoHablado = indice;
    hablar(frase);
  }
}

/* ==========================================================
   RUTA OSRM
========================================================== */

async function calcularRuta(posicion, forzar = false) {
  if (
    !clienteSeleccionado ||
    !tieneCoordenadas(clienteSeleccionado)
  ) {
    return;
  }

  if (solicitudEnCurso) return;

  if (!forzar && Date.now() - ultimaSolicitudRuta < 20000) {
    return;
  }

  const origen = [
    posicion.coords.latitude,
    posicion.coords.longitude
  ];

  const destino = clienteSeleccionado;

  solicitudEnCurso = true;
  ultimaSolicitudRuta = Date.now();

  setEstado('Calculando ruta…');

  try {
    const url =
      `${OSRM_URL}/route/v1/driving/` +
      `${origen[1]},${origen[0]};${destino.lon},${destino.lat}` +
      '?overview=full&geometries=geojson&steps=true';

    const respuesta = await fetch(url, {
      cache: 'no-store'
    });

    if (!respuesta.ok) {
      throw new Error(`Error de ruta HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (datos.code !== 'Ok' || !datos.routes?.length) {
      throw new Error('No se encontró una ruta disponible.');
    }

    const ruta = datos.routes[0];

    pasosRuta = ruta.legs.flatMap(leg => leg.steps || []);
    ultimoPasoHablado = -1;

    if (lineaRuta) {
      map.removeLayer(lineaRuta);
    }

    lineaRuta = L.geoJSON(ruta.geometry, {
      style: {
        color: '#087cff',
        weight: 7,
        opacity: 0.9
      }
    }).addTo(map);

    if ($('distance')) {
      $('distance').textContent =
        `Distancia: ${formatoDistancia(ruta.distance)}`;
    }

    if ($('duration')) {
      $('duration').textContent =
        `Tiempo: ${formatoTiempo(ruta.duration)}`;
    }

    map.fitBounds(lineaRuta.getBounds(), {
      padding: [55, 55]
    });

    ultimoOrigenRuta = origen;
    navegando = true;

    setEstado(
      `Navegando a visita ${destino.correlativo}: ${destino.nombre}`
    );

    actualizarIndicacion(origen);

    if ($('start')) $('start').disabled = true;
    if ($('stop')) $('stop').disabled = false;

    const ubicados = obtenerUbicados();

    if ($('next')) {
      $('next').disabled =
        indiceDestino < 0 ||
        indiceDestino >= ubicados.length - 1;
    }

  } catch (error) {
    console.error('Error calculando ruta:', error);

    setEstado('No se pudo calcular la ruta');

    if ($('instruction')) {
      $('instruction').textContent = error.message;
    }
  } finally {
    solicitudEnCurso = false;
  }
}

/* ==========================================================
   GPS DEL USUARIO
========================================================== */

function actualizarPosicion(p) {
  posicionActual = p;

  const pos = [
    p.coords.latitude,
    p.coords.longitude
  ];

  if ($('gpsBadge')) {
    $('gpsBadge').textContent = 'GPS: activo';
  }

  if ($('speed')) {
    $('speed').textContent =
      p.coords.speed != null
        ? `Velocidad: ${Math.round(p.coords.speed * 3.6)} km/h`
        : 'Velocidad: —';
  }

  if (!marcadorUsuario) {
    marcadorUsuario = L.circleMarker(pos, {
      radius: 9,
      color: '#fff',
      weight: 3,
      fillColor: '#087cff',
      fillOpacity: 1
    }).addTo(map);
  } else {
    marcadorUsuario.setLatLng(pos);
  }

  if (circuloPrecision) {
    map.removeLayer(circuloPrecision);
  }

  circuloPrecision = L.circle(pos, {
    radius: Math.min(p.coords.accuracy || 20, 80),
    color: '#1685ed',
    weight: 1,
    fillOpacity: 0.07
  }).addTo(map);

  if (navegando) {
    actualizarIndicacion(pos);

    const desvio = ultimoOrigenRuta
      ? distanciaMetros(ultimoOrigenRuta, pos)
      : Infinity;

    if (
      desvio > 65 &&
      Date.now() - ultimaSolicitudRuta > 25000
    ) {
      calcularRuta(p, true);
    }
  }
}

function errorGPS(error) {
  if ($('gpsBadge')) {
    $('gpsBadge').textContent = 'GPS: error';
  }

  setEstado('Problema con GPS');

  if ($('instruction')) {
    const mensajes = {
      1: 'Permiso de ubicación denegado. Autoriza el GPS en el navegador.',
      2: 'No se pudo determinar tu ubicación.',
      3: 'El GPS tardó demasiado. Inténtalo nuevamente.'
    };

    $('instruction').textContent =
      mensajes[error.code] ||
      error.message ||
      'Revisa los permisos de ubicación del navegador.';
  }
}

/* ==========================================================
   INICIAR / DETENER NAVEGACIÓN
========================================================== */

function iniciarNavegacion() {
  if (!navigator.geolocation) {
    alert('Este navegador no permite obtener ubicación GPS.');
    return;
  }

  if (
    !clienteSeleccionado ||
    !tieneCoordenadas(clienteSeleccionado)
  ) {
    alert('Selecciona un cliente ubicado para iniciar la navegación.');
    return;
  }

  setEstado('Solicitando GPS…');

  navigator.geolocation.getCurrentPosition(
    p => {
      actualizarPosicion(p);
      navegando = true;

      calcularRuta(p, true);

      if (watchId === null) {
        watchId = navigator.geolocation.watchPosition(
          actualizarPosicion,
          errorGPS,
          {
            enableHighAccuracy: true,
            maximumAge: 2000,
            timeout: 20000
          }
        );
      }
    },
    errorGPS,
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 20000
    }
  );
}

function detenerNavegacion() {
  navegando = false;

  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  if (lineaRuta) {
    map.removeLayer(lineaRuta);
    lineaRuta = null;
  }

  pasosRuta = [];
  ultimoOrigenRuta = null;
  solicitudEnCurso = false;

  if ($('start')) $('start').disabled = false;
  if ($('stop')) $('stop').disabled = true;

  setEstado('Navegación detenida');

  if ($('instruction')) {
    $('instruction').textContent =
      'Presiona Iniciar navegación cuando estés listo.';
  }

  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
}

/* ==========================================================
   SIGUIENTE CLIENTE
   SOLO RECORRE CLIENTES CON COORDENADAS
========================================================== */

function siguienteCliente() {
  const ubicados = obtenerUbicados();

  if (!ubicados.length) {
    alert('No hay clientes con coordenadas registradas.');
    return;
  }

  if (indiceDestino < 0) {
    seleccionarCliente(ubicados[0]);
    return;
  }

  if (indiceDestino >= ubicados.length - 1) {
    alert('Llegaste al último cliente ubicado de la ruta.');
    return;
  }

  const siguiente = ubicados[indiceDestino + 1];

  seleccionarCliente(siguiente);

  hablar(`Siguiente cliente: ${siguiente.nombre}.`);

  if (navegando && posicionActual) {
    calcularRuta(posicionActual, true);
  }
}

/* ==========================================================
   BOTONES PRINCIPALES
========================================================== */

$('start')?.addEventListener('click', iniciarNavegacion);
$('stop')?.addEventListener('click', detenerNavegacion);
$('next')?.addEventListener('click', siguienteCliente);

$('center')?.addEventListener('click', () => {
  if (posicionActual) {
    map.setView([
      posicionActual.coords.latitude,
      posicionActual.coords.longitude
    ], 18);

    return;
  }

  if (!navigator.geolocation) {
    alert('El navegador no permite utilizar GPS.');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    p => {
      actualizarPosicion(p);

      map.setView([
        p.coords.latitude,
        p.coords.longitude
      ], 18);
    },
    errorGPS,
    {
      enableHighAccuracy: true,
      timeout: 20000
    }
  );
});

$('sat')?.addEventListener('click', activarSatelite);
$('streets')?.addEventListener('click', activarCalles);

$('sound')?.addEventListener('click', () => {
  vozActiva = !vozActiva;

  $('sound').textContent = vozActiva
    ? '🔊 Voz activada'
    : '🔇 Voz desactivada';

  if (!vozActiva && 'speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
});

/* ==========================================================
   INICIO
========================================================== */

crearMarcadores();
renderClientes();

const ubicadosIniciales = obtenerUbicados();

if (ubicadosIniciales.length) {
  clienteSeleccionado = ubicadosIniciales[0];
  indiceDestino = 0;

  seleccionarCliente(clienteSeleccionado, false);

  const bounds = L.latLngBounds(
    ubicadosIniciales.map(c => [c.lat, c.lon])
  );

  if (bounds.isValid()) {
    map.fitBounds(bounds, {
      padding: [35, 35]
    });
  }
} else {
  setEstado('Sin destinos GPS');
}

if ($('clientCount')) {
  $('clientCount').textContent =
    `${obtenerUbicados().length} ubicados`;
}

if ($('pendingCount')) {
  $('pendingCount').textContent =
    `${obtenerPendientes().length} pendientes`;
}

if ($('next')) {
  $('next').disabled = ubicadosIniciales.length < 2;
}

if ($('stop')) {
  $('stop').disabled = true;
}

if ($('cancelCapture')) {
  $('cancelCapture').hidden = true;
}

console.log('Santa Lucía 2 cargado.');
console.log('Total de clientes:', clientes.length);
console.log('Clientes ubicados:', obtenerUbicados().length);
console.log('Clientes pendientes:', obtenerPendientes().length);
console.log('Orden de tarjetas:', ORDEN_TARJETAS);
