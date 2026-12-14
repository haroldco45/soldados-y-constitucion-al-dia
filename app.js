// Soldados y Constitución al Día — Vibras Positivas HM
// App ciudadana (PWA). Lee los datos del robot directo de GitHub (raw), con respaldo a la copia local.
const URL_APP = 'https://soldados-y-constitucion-al-dia.netlify.app/';
const RAW = 'https://raw.githubusercontent.com/haroldco45/soldados-y-constitucion-al-dia/main/';
const TZ = 'America/Bogota';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Idiomas ---------- */
const T = {
  es: {
    nav_hoy:'Hoy', nav_ley:'La ley', nav_posturas:'Dos posturas', nav_encuesta:'Encuesta', nav_peticion:'Petición', actualizar:'Actualizar',
    hero_pildora:'Seguimiento ciudadano · Fuerza pública y Constitución',
    hero_titulo:'El llamado a los soldados: ¿qué dice la Constitución?',
    hero_sub:'El expresidente Gustavo Petro invitó a los soldados a reunirse con obreros y campesinos. El Gobierno lo ve como un llamado ilegal a la tropa; él dice que defiende la vida de los soldados. Aquí están la ley, las dos posturas, las cifras y cómo exigir respuestas.',
    hero_pie:'Fotos reales del Ejército de Colombia, la Plaza de Bolívar y el campo colombiano.',
    hoy_t:'Hoy', hoy_i:'Lo último sobre el llamado a los soldados, la respuesta del Gobierno, los antidrones y las denuncias. Se actualiza cada vez que usted entra y el robot trae noticias nuevas cada 30 minutos.',
    buscar_ph:'Buscar en vivo: Petro soldados, ministro Mora, antidrones…', buscar:'Buscar',
    ley_t:'Lo que dice la ley', ley_i:'Los artículos que se están citando en este debate, en palabras sencillas y con su fuente. Que haya o no delito solo lo decide un juez.',
    po_t:'Las dos posturas', po_i:'Lo que dice cada lado, con sus propias razones. Usted saca sus conclusiones.',
    lado_a:'Gobierno y críticos', lado_b:'Petro y sus defensores',
    en_t:'Encuesta: ¿usted qué dice?', en_i:'Vote y vea al instante cómo va. Un voto por celular; puede cambiarlo cuando quiera.',
    en_nota:'Encuesta ciudadana informal, no es una medición estadística. La app no guarda su nombre ni sus datos.',
    p1:'El llamado de Petro a los soldados a reunirse con obreros y campesinos es…',
    p1_ops:['Una invitación a que la tropa delibere, contraria a la Constitución','Una crítica política amparada en la libertad de expresión','No lo tengo claro todavía'],
    p2:'¿Qué debería pasar ahora?',
    p2_ops:['Que la Fiscalía lo investigue','Que el Gobierno aclare las cifras de antidrones y de soldados caídos','Las dos cosas','Nada: es debate político'],
    votos:'{n} votos', voto1:'1 voto', sin_votos:'Sea el primero en votar', enc_local:'Su voto quedó en este celular; el conteo general se ve en la app publicada.',
    enc_comp:'Compartir mi voto', enc_txt:'Yo voté: «{o}». ¿Y usted? Vote aquí:',
    di_t:'Las cifras en disputa', di_i:'Detrás del llamado hay una pelea por los antidrones y por los soldados caídos. Esto dice cada parte.',
    disputa:'En disputa',
    ha_t:'¿Y el ciudadano de a pie qué puede hacer?', ha_i:'Caminos legales y concretos, sirven para cualquier ciudadano piense lo que piense del caso.',
    li_t:'Cómo llegamos hasta aquí',
    qu_t:'¿Quién responde?', qu_i:'Las autoridades que deben investigar o dar las cifras. A todas les llega la petición de abajo.',
    vi_t:'Videos reales', vi_i:'Reportajes y debates sobre el caso. El robot busca videos nuevos cada 30 minutos.',
    pg_t:'Lo que queremos saber',
    pe_t:'Derecho de petición: que nos digan qué pasó',
    pe_i:'Llene sus datos y envíe una sola petición a todas las entidades a la vez. Deben responder en 15 días hábiles, o 10 si se pide información (artículo 23 de la Constitución y Ley 1755 de 2015). Si una entidad no es la competente, debe pasarla a la que sí.',
    pe_nombre:'Nombre completo', pe_cc:'Cédula', pe_ciudad:'Ciudad', pe_correo:'Su correo para la respuesta', pe_tel:'Celular (opcional)', pe_soy:'Usted es',
    soy_ciud:'Ciudadano(a)', soy_vee:'Veedor(a) ciudadano(a)', soy_res:'Reservista o familiar de un uniformado', soy_est:'Estudiante', soy_per:'Periodista o comunicador(a)',
    pe_dest:'Se envía a', pe_enviar:'Enviar a todas las entidades', pe_gmail:'Abrir en Gmail', pe_copiar:'Copiar texto',
    pe_nota:'La app no guarda sus datos: el correo sale desde su propia cuenta. El Ministerio de Defensa y la Cámara reciben peticiones en sus formularios web: copie el texto y péguelo allí. Revise los correos antes de enviar; pueden cambiar.',
    web:'formulario web',
    fu_t:'Todas las noticias', ver_mas:'Ver más', fuente:'Fuente',
    pie_txt:'App ciudadana independiente. No es del Gobierno, de las Fuerzas Militares, de Petro ni de ningún partido. Presenta las dos posturas y los datos vienen de medios y entidades públicas, siempre con su fuente.',
    creditos:'Fotos: Wikimedia Commons — {c}. Fotos de noticias: de cada medio citado.',
    compartir:'Compartir por WhatsApp',
    hoy_ultimas:'Hoy no hay notas nuevas todavía. Estas son las últimas:', robot:'Robot: última búsqueda {h} (hora Colombia)',
    busc_cargando:'Buscando en vivo en los medios…', busc_ok:'{n} noticias en vivo encontradas', busc_nada:'La búsqueda en vivo no respondió. Mostramos lo que trajo el robot.',
    sin_noticias:'El robot está trayendo las primeras noticias. Toque «Actualizar» en un momento.',
    nueva:'NUEVA', hace_min:'hace {n} min', hace_h:'hace {n} h', hace_d:'hace {n} d',
    sin_videos:'El robot todavía no trae videos. Se llenan solos en la próxima búsqueda.', buscar_yt:'Ver videos en YouTube',
    copiado:'Texto copiado',
    compartir_txt:'El llamado de Petro a los soldados: ¿qué dice la Constitución? Las dos posturas, las cifras, la encuesta y el derecho de petición:'
  },
  en: {
    nav_hoy:'Today', nav_ley:'The law', nav_posturas:'Both sides', nav_encuesta:'Poll', nav_peticion:'Petition', actualizar:'Refresh',
    hero_pildora:'Citizen watch · Armed forces and the Constitution',
    hero_titulo:'The call to soldiers: what does the Constitution say?',
    hero_sub:'Former president Gustavo Petro invited soldiers to meet with workers and farmers. The Government sees it as an illegal call to the troops; he says he is defending soldiers\' lives. Here are the law, both sides, the figures and how to demand answers.',
    hero_pie:'Real photos of the Colombian Army, Plaza de Bolívar and the Colombian countryside.',
    hoy_t:'Today', hoy_i:'The latest on the call to soldiers, the Government\'s response, anti-drone systems and the complaints. It refreshes every time you open it and the robot brings new stories every 30 minutes.',
    buscar_ph:'Live search: Petro soldiers, minister Mora, anti-drones…', buscar:'Search',
    ley_t:'What the law says', ley_i:'The articles being cited in this debate, in plain words and with their source. Only a judge decides whether there was a crime.',
    po_t:'Both sides', po_i:'What each side says, in its own terms. You draw your own conclusions.',
    lado_a:'Government and critics', lado_b:'Petro and his supporters',
    en_t:'Poll: what do you think?', en_i:'Vote and see the results instantly. One vote per phone; you can change it anytime.',
    en_nota:'Informal citizen poll, not a statistical survey. The app does not store your name or data.',
    p1:'Petro\'s call for soldiers to meet with workers and farmers is…',
    p1_ops:['An invitation for the troops to deliberate, against the Constitution','Political criticism protected by freedom of expression','I\'m not sure yet'],
    p2:'What should happen now?',
    p2_ops:['The Attorney General should investigate','The Government should clarify the anti-drone and casualty figures','Both','Nothing: it\'s political debate'],
    votos:'{n} votes', voto1:'1 vote', sin_votos:'Be the first to vote', enc_local:'Your vote was saved on this phone; the overall count shows in the published app.',
    enc_comp:'Share my vote', enc_txt:'I voted: "{o}". What about you? Vote here:',
    di_t:'The disputed figures', di_i:'Behind the call there is a fight over anti-drone systems and fallen soldiers. This is what each side says.',
    disputa:'Disputed',
    ha_t:'What can an ordinary citizen do?', ha_i:'Legal, concrete paths that work for any citizen, whatever they think of the case.',
    li_t:'How we got here',
    qu_t:'Who answers?', qu_i:'The authorities that must investigate or provide the figures. The petition below goes to all of them.',
    vi_t:'Real videos', vi_i:'Reports and debates on the case. The robot looks for new videos every 30 minutes.',
    pg_t:'What we want to know',
    pe_t:'Petition: tell us what happened',
    pe_i:'Fill in your details and send one petition to all the entities at once. They must answer within 15 business days, or 10 for information requests (Article 23 of the Constitution and Law 1755 of 2015). If an entity is not competent, it must forward it.',
    pe_nombre:'Full name', pe_cc:'ID number (cédula)', pe_ciudad:'City', pe_correo:'Your email for the reply', pe_tel:'Mobile (optional)', pe_soy:'You are',
    soy_ciud:'Citizen', soy_vee:'Citizen oversight volunteer', soy_res:'Reservist or relative of a service member', soy_est:'Student', soy_per:'Journalist or communicator',
    pe_dest:'Sent to', pe_enviar:'Send to all entities', pe_gmail:'Open in Gmail', pe_copiar:'Copy text',
    pe_nota:'The app does not store your data: the email goes from your own account. The Defense Ministry and the House take petitions through web forms: copy the text and paste it there. The petition text stays in Spanish, as required by Colombian authorities.',
    web:'web form',
    fu_t:'All news', ver_mas:'See more', fuente:'Source',
    pie_txt:'Independent citizen app. It does not belong to the Government, the Armed Forces, Petro or any party. It presents both sides and the data comes from media and public entities, always with the source.',
    creditos:'Photos: Wikimedia Commons — {c}. News photos: from each cited outlet.',
    compartir:'Share on WhatsApp',
    hoy_ultimas:'No new stories yet today. Here are the latest:', robot:'Robot: last search {h} (Colombia time)',
    busc_cargando:'Searching the media live…', busc_ok:'{n} live stories found', busc_nada:'Live search did not respond. Showing what the robot brought.',
    sin_noticias:'The robot is bringing the first stories. Tap "Refresh" in a moment.',
    nueva:'NEW', hace_min:'{n} min ago', hace_h:'{n} h ago', hace_d:'{n} d ago',
    sin_videos:'The robot has no videos yet. They fill in on the next search.', buscar_yt:'Watch videos on YouTube',
    copiado:'Text copied',
    compartir_txt:'Petro\'s call to soldiers: what does the Constitution say? Both sides, the figures, the poll and the petition:'
  }
};
let LANG = 'es';
try { LANG = localStorage.getItem('sc_lang') || 'es'; } catch {}
const t = (k, v = {}) => String(T[LANG][k] ?? T.es[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const Tx = (o, es = 'es', en = 'en') => (LANG === 'en' && o[en]) ? o[en] : o[es];
const num = (n, dec = 0) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
function aplicarIdioma() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- Fechas en hora de Colombia ---------- */
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const diaCO = d => fmtDia.format(new Date(d));
const hoyCO = () => diaCO(Date.now());
const loc = () => LANG === 'es' ? 'es-CO' : 'en-US';
function fechaLarga(d, conHora) {
  return new Intl.DateTimeFormat(loc(), { timeZone: TZ, day: 'numeric', month: 'short', year: conHora ? undefined : 'numeric', hour: conHora ? 'numeric' : undefined, minute: conHora ? '2-digit' : undefined }).format(new Date(d));
}
const fechaCorta = f => new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(f + 'T12:00:00Z'));
function hace(d) {
  const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000));
  if (m < 60) return t('hace_min', { n: m });
  if (m < 1440) return t('hace_h', { n: Math.round(m / 60) });
  return t('hace_d', { n: Math.round(m / 1440) });
}

/* ---------- Datos (robot en GitHub raw, con respaldo local) ---------- */
let D = { c: null, noticias: { items: [] }, videos: { items: [] }, creditos: [] };
let FOTOS = {};
let enVivo = [];
async function cargarJSON(ruta) {
  for (const base of [RAW, '']) {
    try {
      const r = await fetch(`${base}${ruta}?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) return { j: await r.json(), base };
    } catch {}
  }
  throw new Error(ruta);
}
async function cargarTodo() {
  const [a, n, v, c] = await Promise.allSettled(['data/caso.json', 'data/noticias.json', 'data/videos.json', 'img/creditos.json'].map(cargarJSON));
  if (a.status === 'fulfilled') D.c = a.value.j;
  if (n.status === 'fulfilled') D.noticias = n.value.j;
  if (v.status === 'fulfilled') D.videos = v.value.j;
  if (c.status === 'fulfilled' && Array.isArray(c.value.j)) {
    D.creditos = c.value.j;
    FOTOS = Object.fromEntries(D.creditos.map(x => [x.slot, c.value.base + x.archivo]));
  }
}
const fotosBase = () => ['soldados', 'desfile', 'plaza', 'narino', 'campesinos', 'obreros', 'pereira'].map(s => FOTOS[s]).filter(Boolean);

/* ---------- Búsqueda en vivo (Google News + Bing por proxies) ---------- */
const ACTOR = /petro|mora\b|ministro de defensa|mindefensa|espriella|ej[eé]rcito|fuerzas? militar|fuerza p[uú]blica/i;
const TEMA = /soldad|militar|ej[eé]rcito|fuerza p[uú]blica|tropa|uniformad|antidron|drones?\b|instigaci|sedici|delibera|219|golpe|obreros|campesinos/i;
const FUERA = /m[eé]xic|per[uú]\b|chile|argentin|espa[ñn]a|venezuel|bolivia|guatemala|honduras|estados unidos|ee\.? ?uu|ucrania|rusia|israel|gaza|sexual|48 mujeres|delcy|deicy/i;
const PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
];
async function traerProxy(u) {
  for (const p of PROXIES) {
    try {
      const r = await fetch(p(u), { signal: AbortSignal.timeout(9000) });
      if (r.ok) { const txt = await r.text(); if (txt.includes('<item')) return txt; }
    } catch {}
  }
  throw new Error('proxies');
}
function parsearRSS(xml, bing) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map(it => {
    let titulo = it.querySelector('title')?.textContent?.trim() || '';
    let url = it.querySelector('link')?.textContent?.trim() || '';
    let fuente = it.querySelector('source')?.textContent?.trim() || '';
    if (bing) { try { url = new URL(url).searchParams.get('url') || url; } catch {} }
    else if (titulo.includes(' - ')) { const i = titulo.lastIndexOf(' - '); fuente = fuente || titulo.slice(i + 3); titulo = titulo.slice(0, i); }
    const f = new Date(it.querySelector('pubDate')?.textContent || Date.now());
    let foto = '';
    const media = [...it.getElementsByTagName('*')].find(e => /content|thumbnail|Image/i.test(e.localName) && (e.getAttribute('url') || /^https?:/.test(e.textContent)));
    if (media) foto = media.getAttribute('url') || media.textContent;
    if (/bing\.com\/th/.test(foto)) foto = '';
    if (!fuente) { try { fuente = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
    return { titulo, url, fuente, fecha: isNaN(f) ? new Date().toISOString() : f.toISOString(), imagen: foto, vivo: true };
  }).filter(x => x.titulo && x.url);
}
async function buscarEnVivo(q) {
  const qq = q ? `${q} Colombia` : 'Petro soldados OR "ministro de Defensa" OR antidrones OR "fuerza pública"';
  const g = `https://news.google.com/rss/search?q=${encodeURIComponent(qq + ' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  const b = `https://www.bing.com/news/search?q=${encodeURIComponent(qq)}&format=rss&setlang=es-CO&cc=CO&qft=sortbydate%3d%221%22`;
  const res = await Promise.allSettled([traerProxy(g).then(x => parsearRSS(x, false)), traerProxy(b).then(x => parsearRSS(x, true))]);
  const out = res.flatMap(r => r.status === 'fulfilled' ? r.value : []).filter(x => !FUERA.test(x.titulo));
  return q ? out : out.filter(x => ACTOR.test(x.titulo) && TEMA.test(x.titulo));
}
const claveT = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').slice(0, 80);
function mezclar(...listas) {
  const m = new Map();
  for (const l of listas) for (const it of l) {
    const k = claveT(it.titulo);
    const prev = m.get(k);
    if (!prev) m.set(k, it); else if (!prev.imagen && it.imagen) prev.imagen = it.imagen;
  }
  return [...m.values()].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
const todas = () => mezclar(enVivo, D.noticias.items || []);

/* ---------- Tarjetas ---------- */
let fotoRelleno = 0;
function tarjeta(n, grandeT) {
  const nueva = Date.now() - new Date(n.fecha) < 6 * 3600e3;
  const sello = `<span class="tj-hace ${nueva ? 'nueva' : ''}">${nueva ? t('nueva') + ' · ' : ''}${hace(n.fecha)}</span>`;
  const fb = fotosBase();
  const img = n.imagen || (fb.length ? fb[(fotoRelleno++) % fb.length] : '');
  const foto = `<div class="tj-foto ${n.imagen ? '' : 'relleno'}" ${img ? `style="background-image:url('${esc(img)}')"` : ''}>${sello}</div>`;
  return `<a class="tj rv ${grandeT ? 'grande' : ''}" href="${esc(n.url)}" target="_blank" rel="noopener">${foto}<div class="tj-cuerpo"><span class="tj-fuente">${esc(n.fuente)}</span><h3>${esc(n.titulo)}</h3></div></a>`;
}

/* ---------- Hero ---------- */
function pintarHero() {
  const deNoticias = todas().filter(n => /^https?:/.test(n.imagen || '')).slice(0, 4).map(n => n.imagen);
  const fotos = [FOTOS.soldados, FOTOS.desfile, ...deNoticias, ...fotosBase()].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 7);
  const cont = $('#heroFotos');
  const firma = fotos.join('|');
  if (cont.dataset.f !== firma) {
    cont.dataset.f = firma;
    cont.innerHTML = fotos.map((f, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url('${esc(f)}')"></div>`).join('');
  }
  if (!D.c) return;
  const ll = D.c.llamado;
  $('#cita').innerHTML = `${esc(Tx(ll))}<footer>— ${esc(Tx(ll, 'quien', 'quien_en'))} · <a href="${esc(ll.url)}" target="_blank" rel="noopener">${t('fuente')}</a></footer>`;
  $('#marcador').innerHTML = D.c.cifras.map(c => `<div>
      <span class="m-num">${esc(c.pre || '')}<b class="cuenta" data-fin="${c.num}" data-dec="${c.dec || 0}">0</b><small>${esc(c.suf || '')}</small></span>
      <span class="m-etq">${esc(Tx(c))}</span>
      <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.fuente)}</a></div>`).join('');
}
function animarCuentas() {
  document.querySelectorAll('.cuenta').forEach(el => {
    const fin = +el.dataset.fin || 0, dec = +el.dataset.dec || 0, ini = performance.now(), dur = 1800;
    const sinPuntos = fin < 10000 && fin > 1000; // un artículo (219) no lleva separador
    const paso = ahora => {
      const p = Math.min(1, (ahora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      const v = dec ? fin * e : Math.round(fin * e);
      el.textContent = sinPuntos ? String(v) : num(v, dec);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
let rotador;
function rotarHero() {
  clearInterval(rotador);
  rotador = setInterval(() => {
    const fs = [...document.querySelectorAll('#heroFotos div')];
    if (fs.length < 2) return;
    const i = Math.max(0, fs.findIndex(f => f.classList.contains('on')));
    fs[i].classList.remove('on'); fs[(i + 1) % fs.length].classList.add('on');
  }, 6000);
}
function pintarCinta() {
  const items = todas().slice(0, 14);
  if (!items.length) { $('#cinta').innerHTML = ''; return; }
  const html = items.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.fuente)}</b>${esc(n.titulo)}</a>`).join('');
  $('#cinta').innerHTML = html + html;
}

/* ---------- Hoy ---------- */
const RAPIDAS = ['Petro soldados', 'ministro Mora', 'antidrones', 'Fiscalía Petro', 'artículo 219', 'Comisión de Acusación', 'soldados drones', 'De la Espriella Fuerzas Militares'];
function pintarRapidas() { $('#rapidas').innerHTML = RAPIDAS.map(r => `<button data-q="${esc(r)}">${esc(r)}</button>`).join(''); }
function pintarHoy() {
  const lista0 = todas();
  let lista = lista0.filter(n => diaCO(n.fecha) === hoyCO());
  let pre = '';
  if (lista.length < 3) { pre = `<p class="intro" style="grid-column:1/-1;margin:0">${lista0.length ? t('hoy_ultimas') : t('sin_noticias')}</p>`; lista = lista0.slice(0, 7); }
  $('#hoyFecha').textContent = fechaLarga(Date.now(), true);
  fotoRelleno = 0;
  $('#hoyLista').innerHTML = pre + lista.slice(0, 9).map((n, i) => tarjeta(n, i === 0)).join('');
  revelar();
}

/* ---------- Encuesta (conteo general en Netlify; si no hay servidor, queda en el celular) ---------- */
const PREG = ['p1', 'p2'];
let CONTEO = null, encEnLinea = false, ID = '';
try { ID = localStorage.getItem('sc_id') || ''; if (!ID) { ID = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem('sc_id', ID); } } catch { ID = String(Math.random()).slice(2) + Date.now(); }
const miVoto = p => { try { const v = localStorage.getItem('sc_' + p); return v === null ? null : +v; } catch { return null; } };
async function cargarConteo() {
  try {
    const r = await fetch('/api/encuesta', { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw 0;
    CONTEO = await r.json(); encEnLinea = true;
  } catch { encEnLinea = false; }
}
async function votar(p, i) {
  const antes = miVoto(p);
  try { localStorage.setItem('sc_' + p, i); } catch {}
  if (CONTEO && encEnLinea) {
    if (antes !== null && CONTEO[p][antes] > 0) CONTEO[p][antes]--;
    CONTEO[p][i]++;
  }
  pintarEncuesta();
  try {
    const r = await fetch('/api/encuesta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p, o: i, id: ID }), signal: AbortSignal.timeout(8000) });
    if (r.ok) { CONTEO = await r.json(); encEnLinea = true; pintarEncuesta(); }
  } catch {}
}
function pintarEncuesta() {
  $('#encuestas').innerHTML = PREG.map(p => {
    const ops = T[LANG][p + '_ops'], mio = miVoto(p);
    let cs = ops.map((_, i) => (encEnLinea && CONTEO?.[p]?.[i]) || 0);
    if (!encEnLinea && mio !== null) cs = ops.map((_, i) => i === mio ? 1 : 0);
    const tot = cs.reduce((a, b) => a + b, 0);
    const verRes = mio !== null || tot > 0;
    const botones = ops.map((o, i) => {
      const pc = tot ? Math.round(cs[i] / tot * 100) : 0;
      return `<button class="enc-op ${mio === i ? 'on' : ''}" data-p="${p}" data-i="${i}"><i data-w="${verRes ? pc : 0}"></i><span>${esc(o)}</span>${verRes ? `<em>${pc} %</em>` : ''}</button>`;
    }).join('');
    const pie = !encEnLinea && mio !== null ? t('enc_local') : tot ? (tot === 1 ? t('voto1') : t('votos', { n: num(tot) })) : t('sin_votos');
    const comp = mio !== null ? `<a class="btn-prim" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t('enc_txt', { o: ops[mio] }) + ' ' + URL_APP + '#encuesta')}">${t('enc_comp')}</a>` : '';
    return `<div class="enc"><h3>${esc(t(p))}</h3>${botones}<p class="enc-tot">${pie}</p>${comp}</div>`;
  }).join('');
  requestAnimationFrame(() => document.querySelectorAll('.enc-op i').forEach(i => i.style.width = i.dataset.w + '%'));
  if (FOTOS.plaza) $('#encuesta').style.backgroundImage = `linear-gradient(135deg,rgba(11,20,36,.94),rgba(26,44,77,.86)),url('${FOTOS.plaza}')`;
}

/* ---------- Ley, posturas, disputa ---------- */
function pintarLey() {
  if (!D.c) return;
  $('#listaLey').innerHTML = D.c.ley.map(x => `<article class="vm-c rv v-${esc(x.v)}"><span class="vm-v">${esc(Tx(x, 'tag', 'tag_en'))}</span><h3>${esc(Tx(x, 't', 't_en'))}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.fuente)}</a></article>`).join('');
  if (FOTOS.soldados) $('#ley').style.backgroundImage = `linear-gradient(180deg,rgba(11,20,36,.93),rgba(11,20,36,.97)),url('${FOTOS.soldados}')`;
}
function pintarPosturas() {
  if (!D.c) return;
  const c = (x, cls, lado) => `<div class="vs-c ${cls} rv"><span class="vs-lado">${t(lado)}</span><h3>${esc(Tx(x, 't', 't_en'))}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.fuente)}</a></div>`;
  $('#vs').innerHTML = c(D.c.posturas.a, 'a', 'lado_a') + '<div class="vs-x">VS</div>' + c(D.c.posturas.b, 'b', 'lado_b');
}
function pintarDisputa() {
  if (!D.c) return;
  $('#listaDisputa').innerHTML = D.c.disputa.map(x => `<article class="vm-c rv v-cifra"><span class="vm-v">${t('disputa')}</span><h3>${esc(Tx(x, 't', 't_en'))}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.fuente)}</a></article>`).join('');
}

/* ---------- Acciones, línea, autoridades, preguntas ---------- */
function pintarAcciones() {
  if (!D.c) return;
  $('#listaAcciones').innerHTML = D.c.acciones.map(a => {
    const interno = a.link.startsWith('#');
    return `<article class="acc rv"><h3>${esc(Tx(a, 't', 't_en'))}</h3><p>${esc(Tx(a))}</p><a href="${esc(a.link)}" ${interno ? '' : 'target="_blank" rel="noopener"'}>${esc(Tx(a, 'link_es', 'link_en'))}</a></article>`;
  }).join('');
}
function pintarLinea() {
  if (!D.c) return;
  $('#lineaT').innerHTML = [...D.c.linea].sort((a, b) => a.f.localeCompare(b.f)).map(x => `<li class="rv"><time>${fechaCorta(x.f)}</time><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}</a></li>`).join('');
}
function pintarAutoridades() {
  if (!D.c) return;
  $('#autoridades').innerHTML = D.c.autoridades.map(a => `<div class="reg rv"><h3>${esc(a.q)}</h3><div class="who">${esc(a.who)}</div><p>${esc(Tx(a))}</p></div>`).join('');
  $('#listaPreguntas').innerHTML = D.c.preguntas.map(p => `<div class="pg rv"><h3>${esc(Tx(p))}</h3></div>`).join('');
  if (FOTOS.narino) $('#quienresponde').style.backgroundImage = `linear-gradient(135deg,rgba(11,20,36,.95),rgba(11,20,36,.86)),url('${FOTOS.narino}')`;
}

/* ---------- Videos ---------- */
function pintarVideos() {
  const vs = D.videos.items || [];
  if (!vs.length) {
    $('#reproductor').innerHTML = `<a class="btn-prim" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Petro soldados obreros campesinos ministro Mora')}" target="_blank" rel="noopener">${t('buscar_yt')}</a>`;
    $('#listaVideos').innerHTML = `<p class="intro">${t('sin_videos')}</p>`;
    return;
  }
  const poner = id => {
    $('#reproductor').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    document.querySelectorAll('.vd').forEach(v => v.classList.toggle('on', v.dataset.id === id));
  };
  $('#listaVideos').innerHTML = vs.slice(0, 12).map(v => `<button class="vd" data-id="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><div>${esc(v.titulo)}<small>${esc(v.canal)}${v.hace ? ' · ' + esc(v.hace) : ''}</small></div></button>`).join('');
  $('#listaVideos').onclick = e => { const b = e.target.closest('.vd'); if (b) poner(b.dataset.id); };
  if (!$('#reproductor iframe')) poner(vs[0].id);
}

/* ---------- Derecho de petición (una sola vez a todas las entidades) ---------- */
const ENTIDADES = [
  ['Fiscalía General de la Nación — PQRS', 'ges.documentalpqrs@fiscalia.gov.co'],
  ['Fiscalía General de la Nación — Correspondencia', 'gestiondocumental@fiscalia.gov.co'],
  ['Comando General de las Fuerzas Militares — Atención al Ciudadano', 'atencionalciudadano@cgfm.mil.co']
];
const WEBS = [
  ['Ministerio de Defensa Nacional', 'https://www.pqr.mil.co/'],
  ['Cámara de Representantes — Comisión de Investigación y Acusación', 'https://www.camara.gov.co/pqrs']
];
const ASUNTO = 'Derecho de petición — Llamado público a los soldados (13-14 dic. 2026), denuncias y cifras de antidrones y bajas por drones';
const SOY = { soy_ciud: 'ciudadano(a)', soy_vee: 'veedor(a) ciudadano(a)', soy_res: 'reservista o familiar de un miembro de la fuerza pública', soy_est: 'estudiante', soy_per: 'periodista o comunicador(a)' };
const datosForm = () => Object.fromEntries(new FormData($('#formPet')));
function pintarSelSoy() {
  const sel = $('#selSoy'), v = sel.value;
  sel.innerHTML = Object.keys(SOY).map(k => `<option value="${k}">${esc(t(k))}</option>`).join('');
  sel.value = v || 'soy_ciud';
}
function textoPeticion() {
  const f = datosForm();
  const soy = SOY[f.soy] || SOY.soy_ciud;
  const hoy = new Intl.DateTimeFormat('es-CO', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  return `${f.ciudad || '[Ciudad]'}, ${hoy}

Señores
Fiscalía General de la Nación; Comisión de Investigación y Acusación de la Cámara de Representantes; Ministerio de Defensa Nacional; Comando General de las Fuerzas Militares.

Asunto: Derecho de petición de información sobre el llamado público a los soldados del 13 y 14 de diciembre de 2026, las denuncias relacionadas y las cifras oficiales de sistemas antidrones y de uniformados afectados por drones.

Yo, ${f.nombre || '[Nombre completo]'}, identificado(a) con cédula de ciudadanía ${f.cc || '[Cédula]'}, ${soy}, en ejercicio del derecho fundamental de petición del artículo 23 de la Constitución Política y de la Ley 1755 de 2015, respetuosamente solicito la siguiente información, cada entidad dentro de su competencia:

HECHOS
Entre el 13 y el 14 de diciembre de 2026, el expresidente Gustavo Petro Urrego invitó públicamente, en su cuenta de X y en un evento en Pereira, a los soldados a reunirse con obreros y campesinos para «plantear la defensa del ejército de Colombia». El Gobierno nacional y el Ministerio de Defensa rechazaron el mensaje, y el debate público gira en torno al artículo 219 de la Constitución y a cifras en disputa sobre sistemas antidrones y uniformados muertos y heridos por drones.

A la Fiscalía General de la Nación:
1. Si se han recibido denuncias o se ha iniciado de oficio alguna noticia criminal por las declaraciones del 13 y 14 de diciembre de 2026, y si serán incorporadas a la indagación abierta, según informaron los medios, a raíz de la denuncia presentada el 30 de noviembre de 2026.
2. En caso afirmativo, el número de radicado, la fecha y el despacho asignado, y la etapa en que se encuentran, en lo que no esté sometido a reserva legal.

A la Comisión de Investigación y Acusación de la Cámara de Representantes:
3. El número y el estado de las denuncias en curso contra el expresidente por hechos de su periodo presidencial relacionados con llamados a la fuerza pública o a la población, en lo que no esté sometido a reserva.

Al Ministerio de Defensa Nacional y al Comando General de las Fuerzas Militares:
4. Las cifras oficiales de miembros de la fuerza pública muertos y heridos por ataques con drones entre el 1 de enero de 2025 y la fecha de esta petición, discriminadas por mes.
5. Si en 2026 se asignaron o no recursos (incluidos los $800.000 millones mencionados públicamente) para la primera fase del Escudo Nacional Antidrones; si se firmaron contratos; y cuántos equipos antidrones o inhibidores están hoy en servicio.
6. El cronograma y el valor del plan de choque antidrones anunciado por el Ministerio de Defensa.
7. Las medidas que se han adoptado para garantizar el cumplimiento del artículo 219 de la Constitución dentro de las filas frente a llamados públicos dirigidos a los soldados.

No solicito información reservada ni datos que pongan en riesgo la seguridad de nadie; bastan cifras consolidadas y datos generales. Si alguna entidad no es competente para responder algún punto, le solicito darle traslado a la entidad competente e informarme, según el artículo 21 de la Ley 1755 de 2015.

Recibiré respuesta en el correo electrónico ${f.correo || '[correo]'}${f.tel ? ' y en el celular ' + f.tel : ''}.

Atentamente,

${f.nombre || '[Nombre completo]'}
C.C. ${f.cc || '[Cédula]'}
${f.ciudad || '[Ciudad]'}`;
}
function pintarPeticion() {
  pintarSelSoy();
  $('#destinos').innerHTML = ENTIDADES.map(([n, c]) => `<li>${esc(n)} — <span>${esc(c)}</span></li>`).join('') +
    WEBS.map(([n, u]) => `<li>${esc(n)} — <a href="${u}" target="_blank" rel="noopener">${t('web')}</a></li>`).join('');
  $('#petTexto').textContent = textoPeticion();
}

/* ---------- Todas las noticias y créditos ---------- */
let cuantas = 20;
function pintarTodas() {
  const ts = todas();
  $('#todas').innerHTML = ts.slice(0, cuantas).map(n => `<a class="lf" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${fechaLarga(n.fecha)}</time><div><span>${esc(n.fuente)}</span><b>${esc(n.titulo)}</b></div></a>`).join('');
  $('#btnMas').style.display = ts.length > cuantas ? '' : 'none';
  const h = D.noticias.actualizado;
  $('#robotHora').textContent = h ? t('robot', { h: fechaLarga(h, true) }) : '';
  const cr = D.creditos.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}${c.licencia ? ' (' + esc(c.licencia) + ')' : ''}</a>`).join(', ');
  $('#creditosFotos').innerHTML = cr ? t('creditos', { c: cr }) : '';
  if (FOTOS.campesinos) $('#disputa').classList.add('foto-banda'), $('#disputa').style.backgroundImage = `linear-gradient(180deg,rgba(11,20,36,.94),rgba(11,20,36,.97)),url('${FOTOS.campesinos}')`;
}

/* ---------- Animaciones al bajar ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('ya');
  io.unobserve(e.target);
}), { threshold: .12 }) : null;
function revelar() {
  document.querySelectorAll('.rv:not(.ya)').forEach(el => { if (io) io.observe(el); else el.classList.add('ya'); });
}

function pintarTodo() {
  aplicarIdioma(); pintarHero(); pintarCinta(); pintarRapidas(); pintarHoy(); pintarLey(); pintarPosturas(); pintarEncuesta(); pintarDisputa();
  pintarAcciones(); pintarLinea(); pintarAutoridades(); pintarVideos(); pintarPeticion(); pintarTodas(); revelar();
}

async function vivo(q) {
  const est = $('#estadoBusq');
  est.textContent = t('busc_cargando');
  try {
    const r = await buscarEnVivo(q);
    if (!r.length) throw new Error('vacio');
    est.textContent = t('busc_ok', { n: r.length });
    if (q) {
      fotoRelleno = 0;
      $('#hoyLista').innerHTML = mezclar(r).slice(0, 12).map((n, i) => tarjeta(n, i === 0)).join('');
      revelar();
    } else { enVivo = mezclar(enVivo, r); pintarHoy(); pintarCinta(); pintarHero(); pintarTodas(); revelar(); }
  } catch { est.textContent = t('busc_nada'); }
}
function buscarDesde(q) { $('#q').value = q; $('#hoy').scrollIntoView({ behavior: 'smooth' }); vivo(q); }
async function actualizar() {
  const b = $('#btnActualizar');
  b.classList.add('cargando');
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas();
  await vivo($('#q').value.trim());
  b.classList.remove('cargando');
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  aplicarIdioma();
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas(); rotarHero();
  vivo('');  // búsqueda en vivo al abrir
  $('#btnActualizar').onclick = actualizar;
  $('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('sc_lang', LANG); } catch {} pintarTodo(); animarCuentas(); };
  $('#btnBuscar').onclick = () => vivo($('#q').value.trim());
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') vivo($('#q').value.trim()); });
  $('#rapidas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) buscarDesde(b.dataset.q); });
  $('#encuestas').addEventListener('click', e => { const b = e.target.closest('.enc-op'); if (b) votar(b.dataset.p, +b.dataset.i); });
  $('#btnMas').onclick = () => { cuantas += 20; pintarTodas(); };
  $('#formPet').addEventListener('input', () => $('#petTexto').textContent = textoPeticion());
  $('#formPet').addEventListener('change', () => $('#petTexto').textContent = textoPeticion());
  const para = () => ENTIDADES.map(x => x[1]).join(',');
  $('#formPet').addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:${para()}?subject=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`;
  });
  $('#btnGmail').onclick = () => {
    if (!$('#formPet').reportValidity()) return;
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(para())}&su=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`, '_blank');
  };
  $('#btnCopiar').onclick = async () => {
    try { await navigator.clipboard.writeText(textoPeticion()); $('#btnCopiar').textContent = t('copiado'); setTimeout(() => $('#btnCopiar').textContent = t('pe_copiar'), 2000); } catch {}
  };
  $('#btnCompartir').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(t('compartir_txt') + ' ' + URL_APP)}`, '_blank');
  setInterval(actualizar, 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') actualizar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
});
