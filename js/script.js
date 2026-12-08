import { config, contactLink, formatPrice } from './config.js';
import { initQuiz } from './quiz.js';

const dialog = document.querySelector('#contact-dialog');

function openContact(message) {
  const url = contactLink(message);
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return;
  }
  dialog.querySelector('textarea').value = message;
  dialog.showModal();
}

document.querySelectorAll('[data-contact]').forEach(button =>
  button.addEventListener('click', () => openContact(config.greeting)));

document.querySelectorAll('[data-config]').forEach(field => {
  field.textContent = config[field.dataset.config];
});

document.querySelectorAll('[data-channel]').forEach(field => {
  const channel = field.dataset.channel;
  if (!config[channel]) return;
  const link = document.createElement('a');
  link.href = channel === 'email' ? 'mailto:' + config.email : config.instagram;
  link.textContent = channel === 'email' ? config.email : 'Instagram';
  field.replaceChildren(link);
});

document.querySelector('#plan-cards').innerHTML = config.plans.map(plan => {
  const equivalent = plan.months > 1
    ? 'Aprox. ' + formatPrice(plan.price / plan.months, 2) + ' por mês'
    : 'Acompanhamento por ' + plan.days + ' dias';
  return '<article class="plan' + (plan.featured ? ' featured' : '') +
    '"><p class="plan-tag">' + (plan.featured ? 'RECOMENDADO' : plan.days + ' DIAS') +
    '</p><h3>' + plan.name + '</h3><p class="price">' + formatPrice(plan.price) +
    '</p><p class="equiv">' + equivalent + '</p><ul>' +
    plan.features.map(feature => '<li>' + feature + '</li>').join('') +
    '</ul><button type="button" class="button' + (plan.featured ? '' : ' outline') +
    '" data-plan="' + plan.id + '">Escolher ' + plan.name.toLowerCase() + '</button></article>';
}).join('');

document.querySelectorAll('[data-plan]').forEach(button => {
  const plan = config.plans.find(item => item.id === button.dataset.plan);
  const message = config.greeting + '\nTenho interesse no plano ' + plan.name + ' (' +
    plan.days + ' dias, ' + formatPrice(plan.price) + ' demonstrativos).';
  const url = contactLink(message);
  if (url) {
    const link = document.createElement('a');
    link.className = button.className;
    link.textContent = button.textContent;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    button.replaceWith(link);
  } else {
    button.addEventListener('click', () => openContact(message));
  }
});

const chooseGoal = initQuiz(document.querySelector('#quiz-app'), openContact);
document.querySelectorAll('[data-goal]').forEach(link =>
  link.addEventListener('click', () => chooseGoal(link.dataset.goal)));

const nav = document.querySelector('.nav');
const menu = nav.querySelector('.menu');
const links = nav.querySelector('nav');
const mobile = matchMedia('(max-width: 820px)');


function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setMenu(false);
}
syncMenu();
mobile.addEventListener('change', syncMenu);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
links.addEventListener('click', event => {
  if (!event.target.closest('a') || !mobile.matches) return;
  const target = document.querySelector(event.target.closest('a').hash);
  setMenu(false);
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
});
nav.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !links.classList.contains('open')) return;
  setMenu(false);
  menu.focus();
});

document.querySelector('a[href="#privacidade"]').addEventListener('click', () => {
  document.querySelector('#privacidade').open = true;
});

const manifesto = document.querySelector('.manifesto');
const motionToggle = document.createElement('button');
motionToggle.className = 'motion-toggle';
motionToggle.type = 'button';
motionToggle.textContent = 'Pausar';
motionToggle.setAttribute('aria-label', 'Pausar faixa animada');
motionToggle.setAttribute('aria-pressed', 'false');
motionToggle.addEventListener('click', () => {
  const paused = manifesto.classList.toggle('paused');
  motionToggle.setAttribute('aria-pressed', String(paused));
});
manifesto.append(motionToggle);

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('main section:not(.hero) h2').forEach(title => observer.observe(title));
}


