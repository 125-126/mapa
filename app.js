
/* ==========================================================
   NAVEGACIÓN SANTA LUCÍA 2 · CAM / AFT
   Datos originales conservados.
   Orden: 2 AFT + 66 CAM + registros adicionales.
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

/* CONFIGURACIÓN */

const OSRM_URL = 'https://router.project-osrm.org';

const $ = id => document.getElementById(id);

const dinero = n => '$' + Number(n || 0).toFixed(2);

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

/* ==========================================================
   ORDEN DE VISITA
========================================================== */

const ORDEN_TARJETAS = [
  '15696', '24534',

  '1172214', '1173123', '1209282', '1194076',
  '1166255', '1196302', '1205182', '1160159',
  '1203953', '1143386', '1156064', '1157250',
  '1209635', '1209601', '1168928', '1168923',
  '1209628', '1194884', '1168922', '1200572',
  '1178511', '1136342', '1209602', '1209637',
  '1209603', '1135795', '1205703', '1157237',
  '1193712', '1209634', '1209636', '1209604',
  '1209605', '1185939', '1194533', '1162207',
  '1181629', '1194537', '1185934', '1185937',
  '1208496', '1204750', '1198400', '1194886',
  '1198106', '1194532', '1208185', '1195525',
  '1185930', '1198401', '1194885', '1201325',
  '1194883', '1195203', '1209633', '1207791',
  '1209281', '1186735', '1206475', '1209606',
  '1194872', '1157663', '1178532', '1182241',
  '1178539', '1182240'
];

const posicionTarjeta = new Map(
  ORDEN_TARJETAS.map((tarjeta, i) => [tarjeta, i])
);

clientes.sort((a, b) => {
  const pa = posicionTarjeta.get(String(a.tarjeta));
  const pb = posicionTarjeta.get(String(b.tarjeta));

  if (pa !== undefined && pb !== undefined) return pa - pb;
  if (pa !== undefined) return -1;
  if (pb !== undefined) return 1;

  return 0;
});

clientes.forEach((c, i) => {
  c.correlativo = i + 1;
});

const ubicados = clientes.filter(c =>
  Number.isFinite(c.lat) && Number.isFinite(c.lon)
);

/* ==========================================================
   ESTADO GENERAL
========================================================== */

let filtroEmpresa = 'TODOS';
let clienteSeleccionado = ubicados[0] || null;
let indiceDestino = clienteSeleccionado
  ? ubicados.indexOf(clienteSeleccionado)
  : -1;

let capaActual = 'sat';

let navegando = false;
let vozActiva = true;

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
let ultimoErrorRuta = '';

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
   CONSULTA DE TARJETA CAM / AFT
========================================================== */

function abrirConsultaTarjeta(c) {
  let direccion = '';

  if (c.empresa === 'CAM') {
    direccion = 'https://amayafuturo.com:4433/CONSULTARTARJETA.asp';
  } else if (c.empresa === 'AFT') {
    direccion = 'https://amayafuturo.com/CONSULTARTARJETA.asp';
  } else {
    alert('No se reconoce la empresa de esta tarjeta.');
    return;
  }

  const url = direccion + '?tarjeta=' + encodeURIComponent(c.tarjeta);

  // Se abre directamente desde el clic del usuario.
  window.open(url, '_blank');
}

/* ==========================================================
   ICONO GOTITA NARANJA CON CORRELATIVO
========================================================== */

function crearIconoGotita(numero) {
  const html = `
    <div style="
      width:38px;
      height:48px;
      position:relative;
      display:flex;
      align-items:flex-start;
      justify-content:center;
      filter:drop-shadow(0 2px 3px rgba(0,0,0,.45));
    ">
      <svg width="38" height="48" viewBox="0 0 38 48"
           xmlns="http://www.w3.org/2000/svg"
           style="position:absolute;top:0;left:0">
        <path
          d="M19 1 C13 10 3 21 3 29 C3 39 10 46 19 46 C28 46 35 39 35 29 C35 21 25 10 19 1Z"
          fill="#ed850c"
          stroke="#ffffff"
          stroke-width="2.5"
        />
      </svg>

      <span style="
        position:absolute;
        top:13px;
        left:0;
        width:38px;
        text-align:center;
        color:white;
        font-size:12px;
        font-weight:900;
        line-height:16px;
        z-index:2;
      ">${numero}</span>
    </div>
  `;

  return L.divIcon({
    className: 'marcador-gotita',
    html,
    iconSize: [38, 48],
    iconAnchor: [19, 46],
    popupAnchor: [0, -43]
  });
}

/* ==========================================================
   MARCADORES
========================================================== */

const marcadores = new Map();

clientes.forEach((c, indice) => {
  if (!Number.isFinite(c.lat) || !Number.isFinite(c.lon)) return;

  const icono = crearIconoGotita(c.correlativo);

  const marker = L.marker([c.lat, c.lon], {
    icon: icono,
    title: `${c.correlativo}. ${c.nombre}`
  }).addTo(map);

  marker.bindPopup(`
    <div style="min-width:190px">
      <strong style="font-size:15px">
        ${c.correlativo}. ${esc(c.nombre)}
      </strong>
      <br>
      Tarjeta: ${esc(c.tarjeta)}
      <br>
      Empresa: ${esc(c.empresa)}
      <br>
      Saldo: ${dinero(c.saldo)}
      <br>
      Último pago: ${esc(c.fecha)}
      <br>
      Teléfono: ${esc(c.telefono || 'No registrado')}
      <br>
      <button
        type="button"
        onclick="window.abrirConsultaDesdePopup('${esc(c.tarjeta)}','${esc(c.empresa)}')"
        style="
          margin-top:9px;
          padding:8px 12px;
          border:0;
          border-radius:6px;
          background:#ed850c;
          color:white;
          font-weight:bold;
          width:100%;
        ">
        Consultar tarjeta
      </button>
    </div>
  `);

  marker.on('click', () => {
    // Abrir la consulta al tocar el marcador.
    abrirConsultaTarjeta(c);

    seleccionarCliente(c);

    hablar(`Nos dirigimos donde la clienta ${c.nombre}.`);
  });

  marcadores.set(indice, marker);
});

// Permite que el botón del popup también consulte la tarjeta.
window.abrirConsultaDesdePopup = function(tarjeta, empresa) {
  abrirConsultaTarjeta({
    tarjeta,
    empresa
  });
};

/* ==========================================================
   LISTADO DE CLIENTES
========================================================== */

function renderClientes() {
  const texto = ($('searchClient')?.value || '')
    .trim()
    .toLocaleLowerCase('es');

  const filtrados = clientes
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => {
      const coincideEmpresa =
        filtroEmpresa === 'TODOS' || c.empresa === filtroEmpresa;

      const coincideTexto = !texto ||
        [c.nombre, c.tarjeta, c.telefono, c.empresa]
          .some(v => String(v || '').toLocaleLowerCase('es').includes(texto));

      return coincideEmpresa && coincideTexto;
    });

  if ($('clientCount')) {
    $('clientCount').textContent =
      `${filtrados.length} de ${clientes.length} clientes`;
  }

  if (!$('clientItems')) return;

  $('clientItems').innerHTML = filtrados.map(({ c, i }) => {
    const tieneCoordenadas =
      Number.isFinite(c.lat) && Number.isFinite(c.lon);

    const seleccionado = c === clienteSeleccionado
      ? ' style="border-color:#1769aa;background:#edf5fb"'
      : '';

    return `
      <article class="client-item" data-index="${i}"${seleccionado}>
        <h4>${c.correlativo}. ${esc(c.nombre)}</h4>
        <p>Tarjeta: ${esc(c.tarjeta)} · Último pago: ${esc(c.fecha)}</p>
        <p>Teléfono: ${esc(c.telefono || 'No registrado')}</p>
        <p class="saldo">Saldo: ${dinero(c.saldo)}</p>
        <span class="empresa ${c.empresa.toLowerCase()}">
          ${esc(c.empresa)}
        </span>
        ${tieneCoordenadas ? '' : '<p class="sin-coordenadas">⚠ Sin coordenadas GPS</p>'}
      </article>
    `;
  }).join('') ||
    '<p style="padding:12px;color:#586775">No hay clientes que coincidan con la búsqueda.</p>';
}

/* ==========================================================
   SELECCIONAR CLIENTE
========================================================== */

function seleccionarCliente(c) {
  clienteSeleccionado = c;

  if (!Number.isFinite(c.lat) || !Number.isFinite(c.lon)) {
    indiceDestino = -1;
    renderClientes();

    if ($('destName')) $('destName').textContent = c.nombre;

    if ($('instruction')) {
      $('instruction').textContent =
        `Visita ${c.correlativo}: tarjeta ${c.tarjeta}. Este cliente no tiene coordenadas GPS registradas.`;
    }

    if ($('next')) $('next').disabled = true;

    setEstado('Cliente sin coordenadas');
    return;
  }

  indiceDestino = ubicados.indexOf(c);

  renderClientes();

  if ($('destName')) {
    $('destName').textContent = `${c.correlativo}. ${c.nombre}`;
  }

  if ($('instruction')) {
    $('instruction').textContent =
      `Visita ${c.correlativo}. Tarjeta ${c.tarjeta} · ${c.empresa} · Saldo ${dinero(c.saldo)}.`;
  }

  if ($('next')) {
    $('next').disabled = indiceDestino >= ubicados.length - 1;
  }

  map.setView([c.lat, c.lon], 17);

  marcadores.get(clientes.indexOf(c))?.openPopup();

  if (navegando && posicionActual) {
    calcularRuta(posicionActual, true);
  }
}

/* ==========================================================
   EVENTOS DEL LISTADO Y FILTROS
========================================================== */

$('clientItems')?.addEventListener('click', event => {
  const item = event.target.closest('.client-item');
  if (!item) return;

  const c = clientes[Number(item.dataset.index)];
  if (c) seleccionarCliente(c);
});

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
   UTILIDADES DE DISTANCIA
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
  if ($('status')) $('status').textContent = texto;
}

/* ==========================================================
   VOZ
========================================================== */

function hablar(texto) {
  if (!vozActiva || !('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();

  const voz = new SpeechSynthesisUtterance(texto);
  voz.lang = 'es-SV';
  voz.rate = 1;

  window.speechSynthesis.speak(voz);
}

/* ==========================================================
   INDICACIONES DE GIRO
========================================================== */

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

  } else if (type === 'end of road') {
    accion = mod.includes('left')
      ? 'Al final, gira a la izquierda'
      : 'Al final, gira a la derecha';

  } else if (type === 'arrive') {
    accion = 'Has llegado a tu destino';

  } else if (type === 'depart') {
    accion = 'Comienza a avanzar';
  }

  return accion + (step.name ? ` hacia ${step.name}` : '') + '.';
}

function actualizarIndicacion(pos) {
  if (!pasosRuta.length) return;

  let indice = pasosRuta.findIndex((step, i) => {
    const loc = step.maneuver?.location;

    return i > 0 &&
      loc &&
      distanciaMetros(pos, [loc[1], loc[0]]) > 18;
  });

  if (indice < 0) indice = pasosRuta.length - 1;

  const paso = pasosRuta[indice];
  const loc = paso.maneuver?.location;

  const metros = loc
    ? distanciaMetros(pos, [loc[1], loc[0]])
    : 0;

  const frase =
    (metros > 0 ? `En ${formatoDistancia(metros)}: ` : '') +
    textoPaso(paso);

  if ($('instruction')) $('instruction').textContent = frase;

  if (indice !== ultimoPasoHablado && metros < 220) {
    ultimoPasoHablado = indice;
    hablar(frase);
  }
}

/* ==========================================================
   CÁLCULO DE RUTA OSRM
========================================================== */

async function calcularRuta(posicion, forzar = false) {
  if (
    !clienteSeleccionado ||
    !Number.isFinite(clienteSeleccionado.lat) ||
    !Number.isFinite(clienteSeleccionado.lon)
  ) return;

  if (solicitudEnCurso) return;

  if (!forzar && Date.now() - ultimaSolicitudRuta < 20000) return;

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
      `?overview=full&geometries=geojson&steps=true`;

    const respuesta = await fetch(url, {
      cache: 'no-store'
    });

    if (!respuesta.ok) {
      throw new Error(`OSRM respondió HTTP ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (datos.code !== 'Ok' || !datos.routes?.length) {
      throw new Error(datos.message || 'No se encontró una ruta.');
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

    setEstado(
      `Navegando a visita ${destino.correlativo}: ${destino.nombre}`
    );

    actualizarIndicacion(origen);

    if ($('start')) $('start').disabled = true;
    if ($('stop')) $('stop').disabled = false;

    if ($('next')) {
      $('next').disabled = indiceDestino >= ubicados.length - 1;
    }

    navegando = true;
    ultimoErrorRuta = '';

  } catch (error) {
    ultimoErrorRuta = error.message;

    setEstado('No se pudo calcular la ruta');

    if ($('instruction')) {
      $('instruction').textContent =
        `${error.message}. Verificá tu conexión a Internet y que el servicio de rutas esté disponible.`;
    }

  } finally {
    solicitudEnCurso = false;
  }
}

/* ==========================================================
   GPS Y RECÁLCULO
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
    $('speed').textContent = p.coords.speed != null
      ? `Velocidad: ${Math.round(p.coords.speed * 3.6)} km/h`
      : 'Velocidad: —';
  }

  if (!marcadorUsuario) {
    const iconoUsuario = L.divIcon({
      className: '',
      html: `
        <div style="
          width:20px;
          height:20px;
          border:4px solid white;
          border-radius:50%;
          background:#087cff;
          box-shadow:0 1px 8px #0009
        "></div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    marcadorUsuario = L.marker(pos, {
      icon: iconoUsuario,
      title: 'Tu ubicación'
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

    if (desvio > 65 && Date.now() - ultimaSolicitudRuta > 25000) {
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
    $('instruction').textContent =
      error.message ||
      'No se pudo obtener la ubicación. Revisá los permisos del navegador.';
  }
}

/* ==========================================================
   INICIAR NAVEGACIÓN
========================================================== */

function iniciarNavegacion() {
  if (!navigator.geolocation) {
    alert('Este navegador no permite obtener ubicación GPS.');
    return;
  }

  if (
    !clienteSeleccionado ||
    !Number.isFinite(clienteSeleccionado.lat) ||
    !Number.isFinite(clienteSeleccionado.lon)
  ) {
    alert('Seleccioná un cliente que tenga coordenadas GPS.');
    return;
  }

  setEstado('Solicitando GPS…');

  if ($('instruction')) {
    $('instruction').textContent =
      'Permití el acceso a tu ubicación y esperá la señal GPS.';
  }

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

/* ==========================================================
   DETENER NAVEGACIÓN
========================================================== */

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

  if ($('start')) $('start').disabled = false;
  if ($('stop')) $('stop').disabled = true;

  setEstado('Navegación detenida');

  if ($('instruction')) {
    $('instruction').textContent =
      'Presioná Iniciar navegación cuando estés listo.';
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/* ==========================================================
   BOTONES
========================================================== */

$('start')?.addEventListener('click', iniciarNavegacion);

$('stop')?.addEventListener('click', detenerNavegacion);

$('next')?.addEventListener('click', () => {
  if (indiceDestino < 0 || indiceDestino >= ubicados.length - 1) return;

  const siguiente = ubicados[indiceDestino + 1];

  seleccionarCliente(siguiente);

  hablar(`Nos dirigimos donde la clienta ${siguiente.nombre}.`);

  if (navegando && posicionActual) {
    calcularRuta(posicionActual, true);
  }
});

$('center')?.addEventListener('click', () => {
  if (posicionActual) {
    map.setView([
      posicionActual.coords.latitude,
      posicionActual.coords.longitude
    ], 18);

  } else {
    navigator.geolocation?.getCurrentPosition(
      p => {
        actualizarPosicion(p);

        map.setView([
          p.coords.latitude,
          p.coords.longitude
        ], 18);
      },
      errorGPS,
      {
        enableHighAccuracy: true
      }
    );
  }
});

$('sat')?.addEventListener('click', activarSatelite);

$('streets')?.addEventListener('click', activarCalles);

$('sound')?.addEventListener('click', () => {
  vozActiva = !vozActiva;

  $('sound').textContent = vozActiva
    ? '🔊 Voz activada'
    : '🔇 Voz desactivada';

  if (!vozActiva && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  if (vozActiva && clienteSeleccionado) {
    hablar(`Nos dirigimos donde la clienta ${clienteSeleccionado.nombre}.`);
  }
});

/* ==========================================================
   INICIO
========================================================== */

renderClientes();

if (clienteSeleccionado) {
  if ($('destName')) {
    $('destName').textContent =
      `${clienteSeleccionado.correlativo}. ${clienteSeleccionado.nombre}`;
  }

  if ($('next')) {
    $('next').disabled = indiceDestino >= ubicados.length - 1;
  }

  const bounds = L.latLngBounds(
    ubicados.map(c => [c.lat, c.lon])
  );

  if (bounds.isValid()) {
    map.fitBounds(bounds, {
      padding: [35, 35]
    });
  }

} else {
  if ($('destName')) {
    $('destName').textContent = 'No hay clientes con coordenadas';
  }

  if ($('start')) $('start').disabled = true;

  setEstado('Sin destinos GPS');
}

if ($('clientCount')) {
  $('clientCount').textContent = `${clientes.length} clientes`;
}

// GPS requiere HTTPS o localhost.
// En el celular, abrí la página por HTTPS y permití el acceso a ubicación.
