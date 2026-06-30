'use strict';

const therapies = {
  fono: {
    title: 'Fonoaudiologia',
    icon: 'fa-comments',
    description: 'Atua no desenvolvimento da comunicação verbal e não verbal, linguagem oral e escrita, respiração, sucção, mastigação, deglutição e seletividade alimentar.'
  },
  to: {
    title: 'Terapia Ocupacional',
    icon: 'fa-hand-holding-heart',
    description: 'Auxilia a criança a realizar rotinas, tarefas e papéis sociais com independência e autonomia nos diferentes ambientes em que está inserida.'
  },
  psico: {
    title: 'Psicologia',
    icon: 'fa-brain',
    description: 'Apoia atenção compartilhada, regras, rotinas, limites, reciprocidade socioemocional e flexibilidade cognitiva por meio de estratégias adequadas à infância.'
  },
  psicopedagogia: {
    title: 'Psicopedagogia',
    icon: 'fa-book-open-reader',
    description: 'Estrutura o processo de aprendizagem a partir das habilidades da criança, com plano terapêutico individualizado, estímulos e mediação.'
  },
  sensorial: {
    title: 'Integração Sensorial',
    icon: 'fa-shapes',
    description: 'Organiza experiências sensoriais em contexto de brincadeiras, conduzidas por terapeutas ocupacionais com formação específica na área.'
  },
  nutri: {
    title: 'Nutrição',
    icon: 'fa-apple-whole',
    description: 'Apoia crianças com seletividade alimentar, especialmente em contextos de TEA, buscando ampliar repertório alimentar e melhorar a qualidade nutricional.'
  },
  psicomotricidade: {
    title: 'Psicomotricidade',
    icon: 'fa-child-reaching',
    description: 'Estimula corpo, movimento, interação, exploração corporal, objetos e texturas para apoiar desenvolvimento motor e emocional.'
  },
  aba: {
    title: 'Ciência ABA',
    icon: 'fa-microscope',
    description: 'A Análise do Comportamento Aplicada é uma ciência baseada em evidências usada para compreender comportamentos e favorecer novas habilidades.'
  },
  at: {
    title: 'AT Clínico e Escolar',
    icon: 'fa-school',
    description: 'O acompanhante terapêutico oferece suporte clínico e escolar, aplica estratégias supervisionadas e ajuda na generalização de habilidades.'
  },
  musicoterapia: {
    title: 'Musicoterapia',
    icon: 'fa-music',
    description: 'Utiliza a música para estimular desenvolvimento cognitivo, comunicação, habilidades sociais, habilidades motoras e expressão emocional.'
  }
};

const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mainMenu = document.getElementById('main-menu');
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.menu a');
const homeSections = document.querySelectorAll('#page-home section[id]');
const therapyBtns = document.querySelectorAll('.therapy-btn');
const therapyTitle = document.getElementById('therapy-title');
const therapyDesc = document.getElementById('therapy-description');
const therapyIcon = document.getElementById('therapy-icon');
const pageNames = ['home', 'convenios', 'cursos', 'profissionais'];

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observeRevealElements() {
  document.querySelectorAll('.reveal:not(.active)').forEach((element) => {
    revealObserver.observe(element);
  });
}

function closeMenu() {
  mainMenu.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

function setActiveLink(target) {
  navLinks.forEach((link) => {
    const isActive = link.dataset.pageLink === target || link.dataset.scrollLink === target;
    link.classList.toggle('active', isActive);
  });
}

function updateActiveMenu() {
  const activePage = document.querySelector('.page.active');

  if (activePage && activePage.id !== 'page-home') {
    setActiveLink(activePage.id.replace('page-', ''));
    return;
  }

  let current = 'home';
  homeSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 170) {
      current = section.id;
    }
  });
  setActiveLink(current);
}

function showPage(pageName, pushState = true) {
  const target = document.getElementById(`page-${pageName}`);
  if (!target) return;

  pages.forEach((page) => page.classList.remove('active'));
  target.classList.add('active');
  closeMenu();
  setActiveLink(pageName);

  if (pushState) {
    history.pushState({ page: pageName }, '', `#${pageName}`);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(observeRevealElements, 80);
}

function showHomeAndScroll(sectionId, pushState = true) {
  const home = document.getElementById('page-home');
  if (!home) return;

  pages.forEach((page) => page.classList.remove('active'));
  home.classList.add('active');
  closeMenu();
  setActiveLink(sectionId);

  setTimeout(() => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (pushState) {
      history.pushState({ section: sectionId }, '', `#${sectionId}`);
    }
    observeRevealElements();
  }, 80);
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
  updateActiveMenu();
}, { passive: true });

menuToggle.addEventListener('click', () => {
  const isOpen = mainMenu.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) {
    closeMenu();
  }

  const pageTarget = event.target.closest('[data-page-link]');
  if (pageTarget) {
    event.preventDefault();
    showPage(pageTarget.dataset.pageLink);
    return;
  }

  const scrollTarget = event.target.closest('[data-scroll-link]');
  if (scrollTarget) {
    event.preventDefault();
    showHomeAndScroll(scrollTarget.dataset.scrollLink);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

therapyBtns.forEach((button) => {
  button.addEventListener('click', () => {
    const therapy = therapies[button.dataset.therapy];
    if (!therapy) return;

    therapyBtns.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');

    therapyTitle.textContent = therapy.title;
    therapyDesc.textContent = therapy.description;
    therapyIcon.innerHTML = `<i class="fa-solid ${therapy.icon}" aria-hidden="true"></i>`;
  });
});

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach((faq) => {
      faq.classList.remove('active');
      faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

const newsletterForm = document.querySelector('.newsletter-row');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const button = newsletterForm.querySelector('button');
    const email = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      input.focus();
      input.setAttribute('aria-invalid', 'true');
      return;
    }

    input.removeAttribute('aria-invalid');
    input.value = '';
    const previousText = button.textContent;
    button.textContent = 'Enviado';
    setTimeout(() => {
      button.textContent = previousText;
    }, 2500);
  });
}

window.addEventListener('popstate', () => {
  const hash = location.hash.replace('#', '');
  if (pageNames.includes(hash)) {
    showPage(hash, false);
  } else if (hash && document.getElementById(hash)) {
    showHomeAndScroll(hash, false);
  } else {
    showPage('home', false);
  }
});

(function init() {
  const hash = location.hash.replace('#', '');

  if (pageNames.includes(hash)) {
    showPage(hash, false);
  } else if (hash && document.getElementById(hash)) {
    showHomeAndScroll(hash, false);
  } else {
    showPage('home', false);
  }

  observeRevealElements();
  updateActiveMenu();
})();
