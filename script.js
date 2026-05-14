/* ─ ─ ─ PRODUCTOS DEFAULT ─ ─ ─ */
const defaultProductos = [
  { id:1, nombre:"Huesos de Cuero Natural",      descripcion:"Masticable de larga duración. Ideal para higiene dental y ansiedad. Sin blanqueadores ni pegamentos.", detalle:"Cuero vacuno 100% argentino, sin tratamientos químicos ni blanqueantes. Tamaño grande (15 cm). Ideal para razas medianas y grandes. Duran entre 2 y 5 horas. Pack x 3 unidades.", badges:[["DENTAL","yellow"],["LARGA DURACIÓN","dark"]], categoria:"masticables", precio:3500, stock:true, destacado:true  },
  { id:2, nombre:"Deshidratado de Hígado",        descripcion:"De res o pollo. Alto en proteínas, hierro y vitamina A. Ideal para entrenamiento.",                          detalle:"Hígado 100% natural deshidratado a baja temperatura. Sin aditivos ni conservantes. Alta palatabilidad. Bolsa x 100g. Refrigerar una vez abierto.",                          badges:[["PROTEÍNA","yellow"],["SIN CONSERVANTES","red"]],   categoria:"deshidratados", precio:2800, stock:true, destacado:true  },
  { id:3, nombre:"Garras de Pollo Deshidratadas", descripcion:"Fuente natural de colágeno y glucosamina. Ayuda a las articulaciones en perros adultos y senior.",            detalle:"Garras de pollo limpias y deshidratadas. Ricas en glucosamina, condroitina y colágeno. Recomendadas para perros mayores de 6 años. Bolsa x 150g.",                         badges:[["ARTICULAR","yellow"],["COLÁGENO","dark"]],          categoria:"deshidratados", precio:2500, stock:true, destacado:true  },
  { id:4, nombre:"Suprema de Pollo Deshidratada", descripcion:"Pechuga magra deshidratada. Snack limpio para entrenamiento. Sin piel, sin hueso.",                           detalle:"Pechuga argentina sin piel, sin hueso, deshidratada a temperatura controlada. Muy bajo en grasa. Fácil de trozar para entrenamiento. Bolsa x 100g.",                     badges:[["MAGRO","yellow"],["ENTRENAMIENTO","red"]],          categoria:"deshidratados", precio:3200, stock:true, destacado:false },
  { id:5, nombre:"Palitos Extrusados",             descripcion:"Premio clásico en varios sabores. Blandos, apetecibles, ideales para premiar. Fabricados en Argentina.",      detalle:"Palitos suaves extrusados en nuestra fábrica. Sabores: pollo, carne y mix. Sin colorantes artificiales. Para perros de todas las edades. Bolsa x 200g.",                   badges:[["PREMIO","yellow"],["VARIOS SABORES","dark"]],       categoria:"premios",       precio:1800, stock:true, destacado:false },
  { id:6, nombre:"Combo Cachorro",                 descripcion:"Palitos + Deshidratado de hígado. El pack perfecto para premiar bien desde el principio.",                    detalle:"Palitos extrusados (200g) + Hígado deshidratado (100g). Ahorrás un 15% respecto al precio individual.",                                                                    badges:[["COMBO","yellow"],["AHORRÁS 15%","red"]],            categoria:"combos",        precio:5500, stock:true, destacado:false },
  { id:7, nombre:"Combo Senior",                   descripcion:"Garras de pollo + Huesos de cuero. Soporte articular y dental para perros mayores de 7 años.",               detalle:"Garras de pollo (150g) + pack de huesos de cuero x 3. Soporte articular y dental. Ahorrás un 12%.",                                                                         badges:[["COMBO","yellow"],["SENIOR","dark"]],                 categoria:"combos",        precio:5200, stock:true, destacado:false },
  { id:8, nombre:"Combo Entrenamiento",            descripcion:"Hígado + Suprema de pollo. Alta palatabilidad para refuerzo positivo intensivo.",                             detalle:"Hígado (100g) + Suprema de pollo (100g). Dos proteínas distintas para variar el estímulo. Ahorrás un 13%.",                                                                 badges:[["COMBO","yellow"],["PROTEÍNA ALTA","red"]],          categoria:"combos",        precio:5800, stock:true, destacado:false }
];

/* ─ ─ ─ PERSISTENCIA ─ ─ ─ */
function getProductos() {
  try {
    const s = localStorage.getItem('bp_products');
    return s ? JSON.parse(s) : defaultProductos;
  } catch { return defaultProductos; }
}
function saveProductos(arr) {
  try {
    localStorage.setItem('bp_products', JSON.stringify(arr));
  } catch(e) {
    alert('No se pudo guardar: la imagen es demasiado pesada. Usá una imagen más pequeña o comprimilá antes de subirla.');
  }
}
function seedProductos() {
  if (!localStorage.getItem('bp_products')) saveProductos(defaultProductos);
}

/* ─ ─ ─ SVG ICONS POR CATEGORÍA ─ ─ ─ */
function getCategoryIcon(categoria) {
  const icons = {
    masticables: `<svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-12,50,40)">
        <circle cx="25" cy="28" r="14" fill="#CCBA00"/>
        <circle cx="25" cy="52" r="14" fill="#CCBA00"/>
        <circle cx="75" cy="28" r="14" fill="#CCBA00"/>
        <circle cx="75" cy="52" r="14" fill="#CCBA00"/>
        <rect x="25" y="26" width="50" height="28" rx="4" fill="#FFE737"/>
        <ellipse cx="50" cy="40" rx="12" ry="6" fill="#E8D400" opacity="0.5"/>
      </g>
    </svg>`,
    deshidratados: `<svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="18" width="22" height="44" rx="6" fill="#8B2E2E" transform="rotate(-8,25,40)"/>
      <rect x="36" y="14" width="22" height="44" rx="6" fill="#A83232" transform="rotate(4,47,36)"/>
      <rect x="58" y="20" width="20" height="40" rx="6" fill="#8B2E2E" transform="rotate(-4,68,40)"/>
      <line x1="16" y1="30" x2="34" y2="30" stroke="#C84040" stroke-width="2" transform="rotate(-8,25,40)" stroke-linecap="round"/>
      <line x1="16" y1="40" x2="34" y2="40" stroke="#C84040" stroke-width="2" transform="rotate(-8,25,40)" stroke-linecap="round"/>
    </svg>`,
    premios: `<svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,8 58,32 84,32 63,48 71,72 50,57 29,72 37,48 16,32 42,32" fill="#FFE737" stroke="#CCBA00" stroke-width="2"/>
      <polygon points="50,18 56,34 74,34 60,44 66,62 50,52 34,62 40,44 26,34 44,34" fill="#FFE066"/>
    </svg>`,
    combos: `<svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="42" width="70" height="30" rx="4" fill="#2C1A0E"/>
      <rect x="10" y="33" width="80" height="14" rx="4" fill="#FFE737"/>
      <rect x="44" y="33" width="12" height="39" fill="#E8D400"/>
      <path d="M32 33 Q32 18 50 18 Q68 18 68 33" fill="none" stroke="#CCBA00" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="18" y="50" width="16" height="10" rx="2" fill="#FFE737" opacity="0.25"/>
      <rect x="66" y="50" width="16" height="10" rx="2" fill="#FFE737" opacity="0.25"/>
    </svg>`
  };
  return icons[categoria] || icons.premios;
}

/* ─ ─ ─ UTILIDADES ─ ─ ─ */
function waLink(nombre) {
  return 'https://wa.me/5491159589063?text=' + encodeURIComponent('Hola, soy revendedor y quiero consultar precio mayorista de: ' + nombre);
}
function formatPrecio(n) {
  return '$' + Number(n).toLocaleString('es-AR');
}
function badgesHTML(badges) {
  return (badges||[]).map(([label,type]) => `<span class="badge badge-${type}">${label}</span>`).join('');
}

/* ─ ─ ─ RENDER CARD ─ ─ ─ */
function renderCard(p, withDetail) {
  const detailBlock = withDetail ? `
    <button class="detail-toggle" onclick="toggleDetail(this)" aria-expanded="false">+ Ver más detalles</button>
    <div class="product-detail"><p>${p.detalle||''}</p></div>` : '';

  const posStyle = p.objectPosition ? ` style="object-position:${p.objectPosition}"` : '';
  const thumb = p.imagen
    ? `<img src="${p.imagen}" alt="${p.nombre}"${posStyle}>`
    : getCategoryIcon(p.categoria);

  return `
    <article class="product-card fade-in" data-id="${p.id}" data-cat="${p.categoria}" data-price="${p.precio}">
      <a href="producto.html?id=${p.id}" class="product-thumb-link" aria-label="Ver ${p.nombre}" tabindex="-1">
        <div class="product-thumb">
          <div class="product-badges">${badgesHTML(p.badges)}</div>
          ${thumb}
        </div>
      </a>
      <div class="product-body">
        <a href="producto.html?id=${p.id}" class="product-name-link"><p class="product-name">${p.nombre}</p></a>
        <p class="product-desc">${p.descripcion}</p>
        ${detailBlock}
      </div>
      <div class="product-foot" style="justify-content:center;">
        <a href="${waLink(p.nombre)}" target="_blank" rel="noopener" class="btn btn-primary" style="font-size:0.82rem;padding:0.45rem 1.1rem;width:100%;justify-content:center;">Consultar precio →</a>
      </div>
    </article>`;
}

function toggleDetail(btn) {
  const detail = btn.nextElementSibling;
  const open = detail.classList.toggle('is-open');
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? '− Ocultar detalles' : '+ Ver más detalles';
}

/* ─ ─ ─ HOME FEATURED ─ ─ ─ */
function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  const featured = getProductos().filter(p => p.destacado).slice(0,3);
  const list = featured.length >= 3 ? featured : getProductos().slice(0,3);
  grid.innerHTML = list.map(p => renderCard(p, false)).join('');
  observeFadeIn();
}

/* ─ ─ ─ PRODUCTS PAGE ─ ─ ─ */
let currentCat  = 'all';
let currentSort = 'default';

function renderProductsPage() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  let list = [...getProductos()];
  if (currentCat !== 'all') list = list.filter(p => p.categoria === currentCat);
  if      (currentSort === 'price-asc')  list.sort((a,b) => a.precio - b.precio);
  else if (currentSort === 'price-desc') list.sort((a,b) => b.precio - a.precio);
  else if (currentSort === 'new')        list.sort((a,b) => b.id - a.id);
  grid.innerHTML = list.length
    ? list.map(p => renderCard(p, true)).join('')
    : '<p class="empty-state">No hay productos en esta categoría.</p>';
  observeFadeIn();
  injectProductSchema(list);
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCat = btn.dataset.cat;
      renderProductsPage();
    });
  });
  const sel = document.getElementById('sort-select');
  if (sel) sel.addEventListener('change', () => { currentSort = sel.value; renderProductsPage(); });
}

/* ─ ─ ─ SCHEMA PRODUCTOS ─ ─ ─ */
function injectProductSchema(list) {
  const ex = document.getElementById('product-schema');
  if (ex) ex.remove();
  const el = document.createElement('script');
  el.id = 'product-schema';
  el.type = 'application/ld+json';
  el.textContent = JSON.stringify({ '@context':'https://schema.org', '@graph': list.map(p => ({
    '@type':'Product', name:p.nombre, description:p.descripcion,
    offers:{ '@type':'Offer', price:p.precio, priceCurrency:'ARS',
      availability: 'https://schema.org/InStock',
      seller:{'@type':'Organization', name:'BonePets SRL'} }
  }))});
  document.head.appendChild(el);
}

/* ─ ─ ─ HAMBURGER ─ ─ ─ */
function initHamburger() {
  const btn  = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('is-active');
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    btn.classList.remove('is-active');
    menu.classList.remove('is-open');
  }));
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      btn.classList.remove('is-active');
      menu.classList.remove('is-open');
    }
  });
}

/* ─ ─ ─ SCROLL TOP ─ ─ ─ */
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('is-visible', window.scrollY > 300), { passive:true });
  btn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
}

/* ─ ─ ─ FADE-IN OBSERVER ─ ─ ─ */
let fadeObserver = null;
function observeFadeIn() {
  if (!fadeObserver) {
    fadeObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); fadeObserver.unobserve(e.target); } });
    }, { threshold:0.08, rootMargin:'0px 0px -36px 0px' });
  }
  document.querySelectorAll('.fade-in:not(.is-visible)').forEach(el => fadeObserver.observe(el));
}

/* ─ ─ ─ CONTACTO FORM ─ ─ ─ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    // Save message to localStorage
    const msgs = JSON.parse(localStorage.getItem('bp_messages') || '[]');
    msgs.unshift({
      id:     Date.now(),
      fecha:  new Date().toLocaleDateString('es-AR', {day:'2-digit',month:'2-digit',year:'numeric'}),
      nombre: (document.getElementById('nombre')?.value || '').trim(),
      email:  (document.getElementById('email')?.value  || '').trim(),
      tel:    (document.getElementById('telefono')?.value|| '').trim(),
      tipo:   (document.getElementById('tipo')?.value   || ''),
      msg:    (document.getElementById('mensaje')?.value|| '').trim(),
      leido:  false
    });
    localStorage.setItem('bp_messages', JSON.stringify(msgs));
    // Show success
    const s = document.getElementById('form-success');
    if (s) { s.classList.add('is-visible'); form.reset(); setTimeout(() => s.classList.remove('is-visible'), 7000); }
  });
}

/* ─ ─ ─ ACTIVE NAV ─ ─ ─ */
function markActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === page));
}

/* ─ ─ ─ INIT ─ ─ ─ */
document.addEventListener('DOMContentLoaded', () => {
  seedProductos();
  markActiveNav();
  initHamburger();
  initScrollTop();
  observeFadeIn();
  renderFeatured();
  renderProductsPage();
  initFilters();
  initContactForm();
});
