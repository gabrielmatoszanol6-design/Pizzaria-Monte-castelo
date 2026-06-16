// ==========================================
//  PIZZARIA MONTE CASTELO — script.js
// ==========================================

// ------------------------------------------
// FILTRO DE CATEGORIAS
// ------------------------------------------

const allSections = [
  'pizza-grande',
  'pizza-broto',
  'pizza-doce',
  'pastel',
  'salgado',
  'bebida'
];

function filterCat(cat, btn) {
  // Atualiza botão ativo
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Mostra/esconde seções
  allSections.forEach(s => {
    const el = document.getElementById('sec-' + s);

    if (cat === 'all' || s === cat) {
      el.style.display = 'block';
      el.classList.add('active');
    } else {
      el.style.display = 'none';
      el.classList.remove('active');
    }
  });

  // Re-dispara animações nos elementos visíveis
  setTimeout(() => initObserver(), 50);
}

// ------------------------------------------
// ANIMAÇÕES DE SCROLL (Intersection Observer)
// ------------------------------------------

function initObserver() {
  const elements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(el => observer.observe(el));
}

// ------------------------------------------
// HOVER NOS CARDS (animação extra no emoji)
// ------------------------------------------

function initCardHovers() {
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      const img = this.querySelector('.menu-card-img');
      if (img) img.style.transform = 'scale(1.05)';
    });

    card.addEventListener('mouseleave', function () {
      const img = this.querySelector('.menu-card-img');
      if (img) img.style.transform = 'scale(1)';
    });
  });
}

// ------------------------------------------
// NAV: destaca link ativo ao rolar
// ------------------------------------------

function initNavHighlight() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      link.style.borderBottomColor = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = '#D4AC0D';
        link.style.borderBottomColor = '#D4AC0D';
      }
    });
  });
}

// ------------------------------------------
// NAV: scroll suave nos links
// ------------------------------------------

function initSmoothScroll() {
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
}

// ------------------------------------------
// INICIALIZA TUDO
// ------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initObserver();
  initCardHovers();
  initNavHighlight();
  initSmoothScroll();
});
