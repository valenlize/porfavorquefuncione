const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('#mainNav a');

if (menuToggle && mainNav) {
  function toggleMenu() {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mainNav.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open')) {
        toggleMenu();
      }
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const section = document.querySelector(targetId);
        if (section) {
          section.focus({ preventScroll: true });
        }
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      mainNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('click', (e) => {
    if (mainNav.classList.contains('open')) {
      const inside = e.composedPath().includes(mainNav) || e.composedPath().includes(menuToggle);
      if (!inside) toggleMenu();
    }
  });

}

// --- HEADER SCROLL BG ---
(function() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });
})();

// --- MODAL SPOT ---
const modal = document.getElementById('modalSpot');
const video = document.getElementById('videoSpot');
const portada = document.getElementById('spotPortada');
const cerrar = modal ? modal.querySelector('.cerrar') : null;

if (modal && video && portada && cerrar) {
  function abrirModal() {
    video.src = "videos/videospot.mp4";
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
    video.play().catch(()=>{ });
  }

  function cerrarModal() {
    video.pause();
    try { video.currentTime = 0; } catch(e) {}
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';
    video.src = "videospot.mp4";
  }

  portada.addEventListener('click', abrirModal);
  cerrar.addEventListener('click', cerrarModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) cerrarModal(); });
  video.addEventListener('ended', cerrarModal);
  // ESC key to close
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.style.display === 'flex') cerrarModal(); });
}

// --- MODAL LIBRO ---
// JS robusto para abrir/cerrar modal del libro con PDF
document.addEventListener('DOMContentLoaded', () => {
  const modalLibro = document.getElementById('modalLibro');
  const visorLibro = document.getElementById('visorLibro');
  const libroPortada = document.getElementById('libroPortada'); // tu div botón
  // buscamos botón por clase o por id para mayor compatibilidad
  const cerrarLibroBtn = document.querySelector('.cerrar-libro') || document.getElementById('cerrarLibro');

  // Helper: abrir modal con una url de pdf
  function abrirLibro(pdfUrl) {
    if (!modalLibro || !visorLibro) return console.warn('Modal o visor no encontrados');
    // valida ruta basica
    if (!pdfUrl || typeof pdfUrl !== 'string') return console.error('PDF inválido:', pdfUrl);
    visorLibro.src = pdfUrl;
    modalLibro.classList.add('open');        // coincide con CSS
    document.body.style.overflow = 'hidden';
    // foco accesible
    if (cerrarLibroBtn) cerrarLibroBtn.focus();
  }

  function cerrarLibroFn() {
    if (!modalLibro || !visorLibro) return;
    modalLibro.classList.remove('open');
    // limpiar src para liberar memoria
    try { visorLibro.src = ''; } catch(e){ console.warn(e); }
    document.body.style.overflow = '';
  }

  // Click en portada
  if (libroPortada) {
    libroPortada.addEventListener('click', (e) => {
      e.preventDefault();
      // pon aquí la ruta correcta de tu pdf. Ej: 'pdf/Libro.pdf'
      abrirLibro('pdf/Libro.pdf');
    });
    libroPortada.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirLibro('pdf/Libro.pdf');
      }
    });
  } else {
    console.warn('No se encontró elemento con id libroPortada');
  }

  if (cerrarLibroBtn) {
    cerrarLibroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      cerrarLibroFn();
    });
  } else {
    console.warn('No se encontró .cerrar-libro ni #cerrarLibro');
  }

  if (modalLibro) {
    modalLibro.addEventListener('click', (e) => {
      if (e.target === modalLibro) {
        cerrarLibroFn();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalLibro && modalLibro.classList.contains('open')) {
      cerrarLibroFn();
    }
  });
});



// --- SLIDER EQUIPO (flechas) ---
const scrollEquipo = document.getElementById('scrollEquipo');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');

if (scrollEquipo) {
  const getScrollAmount = () => {
    const card = scrollEquipo.querySelector('.eq-card');
    return card ? card.clientWidth + 24 : 320;
  };

  if (btnNext) btnNext.addEventListener('click', () => scrollEquipo.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }));
  if (btnPrev) btnPrev.addEventListener('click', () => scrollEquipo.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }));

  scrollEquipo.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') scrollEquipo.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') scrollEquipo.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
  });
}

const eqCards = document.querySelectorAll('.eq-card .eq-inner');
if (eqCards && eqCards.length) {
  eqCards.forEach(inner => {
    inner.parentElement.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;
      inner.classList.toggle('flipped');
    });

    inner.parentElement.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        inner.classList.toggle('flipped');
      }
    });
  });
}

(function() {
  function handleFirstTab(e) {
    if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
    window.removeEventListener('keydown', handleFirstTab);
  }
  window.addEventListener('keydown', handleFirstTab);
})();

document.addEventListener('DOMContentLoaded', () => {
  console.log('Página "Desde la Memoria" cargada correctamente (versión responsive corregida).');
});


const webAppUrl = "https://script.google.com/macros/s/AKfycby1QZfzzOvOHnlj0Y-5ab2NTcY8aPyza9AdC-t7V78lTtep3UcknB4sgOnZoBaZVlYDSQ/exec";

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

document.querySelector(".send-btn").addEventListener("click", () => {
  const msg = document.getElementById("msg").value.trim();

  if (!msg) return alert("Escribe un mensaje antes de enviar.");

  fetch(webAppUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ msg })
  });

  screen1.classList.remove("active");
  screen1.classList.add("exit-left");

  setTimeout(() => {
    screen3.classList.add("active");
  }, 300);
});