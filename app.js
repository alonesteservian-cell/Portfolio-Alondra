const track     = document.getElementById('track');
const btnPrev   = document.getElementById('btnPrev');
const btnNext   = document.getElementById('btnNext');
const dotsCnt   = document.getElementById('navDots');
const cAct      = document.getElementById('cAct');
const cTot      = document.getElementById('cTot');
const hint      = document.getElementById('hint');

const slides    = document.querySelectorAll('.slide');
const total     = slides.length;

let actual   = 0;
let animando = false;

/* Detecta si estamos en modo mobile (vertical scroll) */
function esMobile() {
  return window.innerWidth <= 640;
}

function crearPuntos() {
  dotsCnt.innerHTML = '';
  cTot.textContent  = String(total).padStart(2, '0');

  for (let i = 0; i < total; i++) {
    const b = document.createElement('button');
    b.className = 'dot-nav';
    b.setAttribute('aria-label', `Ir a sección ${i + 1}`);
    b.addEventListener('click', () => irA(i));
    dotsCnt.appendChild(b);
  }
  actualizarUI();
}

function irA(i) {
  if (animando || i < 0 || i >= total) return;

  /* En mobile: scroll suave a la sección */
  if (esMobile()) {
    slides[i].scrollIntoView({ behavior: 'smooth' });
    actual = i;
    actualizarUI();
    return;
  }

  animando = true;
  actual   = i;
  track.style.transform = `translateX(-${actual * 100}vw)`;
  actualizarUI();
  setTimeout(() => { animando = false; }, 900);
}

function sig() { if (actual < total - 1) irA(actual + 1); }
function ant() { if (actual > 0)         irA(actual - 1); }

/* El logo AP vuelve al inicio aunque haya una animación en curso */
function irAlInicio() {
  animando = false;
  irA(0);
}

/* Botón "ver proyectos" del hero: busca el slide por ID para no depender del índice */
const btnProyectos = document.getElementById('btnProyectos');
if (btnProyectos) {
  btnProyectos.addEventListener('click', () => {
    const idx = [...slides].indexOf(document.getElementById('slide-proyectos'));
    if (idx >= 0) irA(idx);
  });
}

function actualizarUI() {
  dotsCnt.querySelectorAll('.dot-nav').forEach((d, i) => {
    d.classList.toggle('activo', i === actual);
  });
  cAct.textContent = String(actual + 1).padStart(2, '0');
  btnPrev.disabled = actual === 0;
  btnNext.disabled = actual === total - 1;

  activarSlide(actual);
}

/* ====================================================
   1b. REVEAL — animar contenido al entrar a un slide
   ==================================================== */
function activarSlide(i) {
  slides.forEach((s, idx) => {
    if (idx === i) {
      // Forzamos un reflow para poder re-disparar la animación
      // cada vez que se vuelve a esta sección (aunque ya se haya visto antes)
      s.classList.remove('slide-on');
      void s.offsetWidth;
      s.classList.add('slide-on');
    } else {
      s.classList.remove('slide-on');
    }
  });

  // Si es el slide de Skills, animamos las barras
  if (slides[i].id === 'slide-skills') animarBarrasSkills();
}

function animarBarrasSkills() {
  const barras = document.querySelectorAll('.sk-bar');
  barras.forEach(b => {
    b.style.width = '0%';
    const valor = b.getAttribute('data-valor') || '0';
    // pequeño delay para que la transición CSS se note
    setTimeout(() => { b.style.width = valor + '%'; }, 200);
  });
}

/* Las flechas laterales cambian de sección.
   El carrusel interno de proyectos tiene sus propios controles. */
btnPrev.addEventListener('click', () => ant());
btnNext.addEventListener('click', () => sig());


/* ====================================================
   2. CARRUSEL DE PROYECTOS
   Una tarjeta por vez con flechas, puntos y contador.
   ==================================================== */
const proyTrack = document.getElementById('proyTrack');
const proyPrev = document.getElementById('proyPrev');
const proyNext = document.getElementById('proyNext');
const proyDots = document.getElementById('proyDots');
const proyCounter = document.getElementById('proyCounter');
const proyCards = proyTrack ? [...proyTrack.querySelectorAll('.pcard')] : [];
const totalProy = proyCards.length;
let proyAct = 0;
let proyAnim = false;

function actualizarProy() {
  proyCards.forEach((card, i) => {
    const visible = i === proyAct;
    card.classList.toggle('proy-activa', visible);
    card.setAttribute('aria-hidden', String(!visible));
  });
  proyDots.querySelectorAll('.pdot').forEach((dot, i) => {
    dot.classList.toggle('activo', i === proyAct);
  });
  proyCounter.textContent = `Proyecto ${proyAct + 1} de ${totalProy}`;
}

function irAProy(index) {
  if (proyAnim || index < 0 || index >= totalProy) return;
  proyAnim = true;
  proyAct = index;
  actualizarProy();
  setTimeout(() => { proyAnim = false; }, 600);
}

function sigProy() { irAProy(proyAct < totalProy - 1 ? proyAct + 1 : 0); }
function antProy() { irAProy(proyAct > 0 ? proyAct - 1 : totalProy - 1); }

if (proyTrack && proyPrev && proyNext && proyDots && proyCounter && totalProy > 0) {
  proyCards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'pdot';
    dot.setAttribute('aria-label', `Ver proyecto ${i + 1} de ${totalProy}`);
    dot.addEventListener('click', () => irAProy(i));
    proyDots.appendChild(dot);
  });
  proyPrev.addEventListener('click', antProy);
  proyNext.addEventListener('click', sigProy);
  actualizarProy();
  if (totalProy <= 1) {
    proyPrev.disabled = true;
    proyNext.disabled = true;
    proyDots.hidden = true;
  }
}

/* ====================================================
   3. HINT — desaparece a los 4 segundos
   ==================================================== */
setTimeout(() => hint.classList.add('oculto'), 4000);


/* ====================================================
   3b. DATO RANDOM — rota mientras no hay video subido
   ✏️ Editá esta lista con lo que quieras contar de vos
   ==================================================== */
const datosRandom = [
  'aprendí PHP, MySQL y JS haciendo proyectos reales de la escuela',
  'curso 7° año del Técnico en Programación en la E.E.S.T. N°5',
  'armamos SAT, un sistema de alertas para los talleres con ESP32',
  'programé un robot con Arduino Nano y C++ que mueve los ojos de una esquina a otra',
  'hice una plataforma de cursos con Laravel y seguimiento del avance',
  'armé LexPanel, un sistema para gestionar casos, turnos y pagos de un estudio jurídico',
  'desarrollé un sistema de seguimiento de pedidos por estado',
];

const datoTxt = document.getElementById('datoTxt');
let datoIdx = 0;

function rotarDato() {
  if (!datoTxt) return;
  datoTxt.classList.add('fade-out');
  setTimeout(() => {
    datoIdx = (datoIdx + 1) % datosRandom.length;
    datoTxt.textContent = datosRandom[datoIdx];
    datoTxt.classList.remove('fade-out');
  }, 400);
}

if (datoTxt) {
  datoTxt.textContent = datosRandom[0];
  setInterval(rotarDato, 4500);
}


/* ====================================================
   4. TECLADO
   ← → cambian de sección.
   ==================================================== */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') sig();
  if (e.key === 'ArrowLeft')  ant();
  if (e.key === 'Home') irAlInicio();
});


/* ====================================================
   5. SWIPE TÁCTIL
   ==================================================== */
let tX = 0, tY = 0;

document.addEventListener('touchstart', e => {
  tX = e.touches[0].clientX;
  tY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', e => {
  const dx = tX - e.changedTouches[0].clientX;
  const dy = tY - e.changedTouches[0].clientY;

  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 45) {
    if (e.target.closest('#slide-proyectos .pcard')) return;
    if (dx > 0) sig(); else ant();
  }
}, { passive: true });


/* ====================================================
   5b. PARALLAX SUAVE DEL HERO
   El fondo se mueve apenas con el mouse para dar profundidad.
   ==================================================== */
const heroSlide = document.querySelector('.s1');
const heroBg = document.querySelector('.hero-bg');
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

if (heroSlide && heroBg && !sinMovimiento.matches) {
  heroSlide.addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - 0.5) * 2;
    const y = (e.clientY / innerHeight - 0.5) * 2;
    heroBg.style.setProperty('--px', x.toFixed(3));
    heroBg.style.setProperty('--py', y.toFixed(3));
  });

  heroSlide.addEventListener('mouseleave', () => {
    heroBg.style.setProperty('--px', 0);
    heroBg.style.setProperty('--py', 0);
  });
}


/* ====================================================
   5c. IMÁGENES AMPLIABLES
   Clic en cualquier captura abre la imagen completa.
   ==================================================== */
document.querySelectorAll('.pimg').forEach(caja => {
  const img = caja.querySelector('img');
  if (!img) return;

  const badge = document.createElement('span');
  badge.className = 'pimg-zoom';
  badge.textContent = 'ampliar ↗';
  caja.appendChild(badge);

  caja.addEventListener('click', () => {
    window.open(img.currentSrc || img.src, '_blank', 'noopener');
  });
});


/* ====================================================
   INICIO
   ==================================================== */
crearPuntos();
crearPuntosProyectos();

/* Permite abrir una sección directo con #slide-4 */
const hashSlide = location.hash.match(/^#slide-(\d+)$/);
if (hashSlide) {
  const idx = Number(hashSlide[1]);
  if (idx >= 0 && idx < total) {
    if (esMobile()) {
      actual = idx;
      actualizarUI();
      slides[idx].scrollIntoView();
    } else {
      track.style.transition = 'none';
      actual = idx;
      track.style.transform = `translateX(-${idx * 100}vw)`;
      actualizarUI();
      requestAnimationFrame(() => { track.style.transition = ''; });
    }
  }
} else {
  activarSlide(0);
}
