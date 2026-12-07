const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');

function closeMenu() {
  if (!menu || !nav) return;
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}

if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  matchMedia('(min-width: 961px)').addEventListener('change', closeMenu);
}

const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const contact = window.AVUNOR_CONTACT || {};
const holder = document.querySelector('#contact-links');
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email || '');
const phone = (contact.whatsapp || '').replace(/[\s+()-]/g, '');
const validPhone = /^[1-9]\d{6,14}$/.test(phone);

const contactActions = {
  gmail: validEmail
    ? {
        label: 'Email ' + contact.email,
        title: 'Email via Gmail',
        detail: contact.email,
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(contact.email),
        newTab: true,
      }
    : null,
  whatsapp: validPhone
    ? {
        label: 'WhatsApp ' + contact.whatsapp,
        title: 'WhatsApp',
        detail: contact.whatsapp,
        href: 'https://wa.me/' + phone,
      }
    : null,
  call: validPhone
    ? {
        label: 'Call ' + contact.whatsapp,
        title: 'Call us',
        detail: contact.whatsapp,
        href: 'tel:+' + phone,
      }
    : null,
};

function contactLink(action, className = 'button button-inverted') {
  const link = document.createElement('a');
  link.textContent = action.label;
  link.href = action.href;
  link.className = className;
  if (action.newTab) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Email ' + contact.email + ' via Gmail (opens in a new tab)');
  }
  return link;
}

if (holder && (validEmail || validPhone)) {
  holder.replaceChildren();
  if (validEmail) {
    const group = document.createElement('div');
    group.className = 'contact-email-group';
    group.append(contactLink(contactActions.gmail, 'button button-inverted'));
    holder.append(group);
  }
  if (validPhone) {
    holder.append(contactLink(contactActions.whatsapp, 'button button-inverted-outline'));
  }
}

const launcher = document.querySelector('#contact-launcher');
const panel = document.querySelector('#contact-panel');
const panelActions = document.querySelector('#contact-panel-actions');

if (launcher && panel && panelActions) {
  for (const action of [contactActions.call, contactActions.whatsapp, contactActions.gmail].filter(Boolean)) {
    const link = contactLink(action, 'panel-contact-action');
    const title = document.createElement('strong');
    title.textContent = action.title;
    const detail = document.createElement('span');
    detail.textContent = action.detail;
    link.replaceChildren(title, detail);
    panelActions.append(link);
  }

  if (validEmail || validPhone) {
    launcher.hidden = false;
    const contactBand = document.querySelector('#contact');
    function updateLauncherScroll() {
      const showThreshold = Math.min(320, window.innerHeight * 0.45);
      const nearContact =
        contactBand && contactBand.getBoundingClientRect().top < window.innerHeight - 100;
      const shouldShow = window.scrollY > showThreshold && (!nearContact || !panel.hidden);
      launcher.classList.toggle('is-scrolled', shouldShow);
    }
    window.addEventListener('scroll', updateLauncherScroll, { passive: true });
    updateLauncherScroll();
  }

  function closeContactPanel() {
    if (panel.hidden) return;
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus({ preventScroll: true });
  }

  launcher.addEventListener('click', () => {
    if (!panel.hidden) {
      closeContactPanel();
      return;
    }
    closeMenu();
    panel.hidden = false;
    panel.scrollTop = 0;
    launcher.setAttribute('aria-expanded', 'true');
    const firstLink = panel.querySelector('a');
    if (firstLink) firstLink.focus({ preventScroll: true });
  });

  const closeBtn = panel.querySelector('.contact-panel-close');
  if (closeBtn) closeBtn.addEventListener('click', closeContactPanel);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      closeContactPanel();
    }
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !panel.contains(event.target) && !launcher.contains(event.target)) {
      closeContactPanel();
    }
  });

  if (menu) {
    menu.addEventListener('click', () => {
      if (!panel.hidden) closeContactPanel();
    });
  }
}
