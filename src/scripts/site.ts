const navMenus = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-menu]'));
const navSubs = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]'));

function closeMenu(menu: HTMLDetailsElement, restoreFocus = false) {
  if (!menu.open) return;
  menu.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]').forEach((sub) => {
    sub.open = false;
  });
  menu.open = false;
  if (restoreFocus) {
    menu.querySelector<HTMLElement>('summary')?.focus();
  }
}

document.addEventListener('click', (event) => {
  const target = event.target as Node;
  navMenus.forEach((menu) => {
    if (menu.open && !menu.contains(target)) closeMenu(menu);
  });
  navSubs.forEach((sub) => {
    if (sub.open && !sub.contains(target)) sub.open = false;
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  // Close an open submenu first, whether it sits in the desktop nav or inside the mobile menu.
  const openSub = navSubs.find((sub) => sub.open && sub.getClientRects().length > 0);
  if (openSub) {
    event.preventDefault();
    openSub.open = false;
    openSub.querySelector<HTMLElement>('summary')?.focus();
    return;
  }
  const openMenu = navMenus.find((menu) => menu.open);
  if (openMenu) {
    event.preventDefault();
    closeMenu(openMenu, true);
  }
});

navMenus.forEach((menu) => {
  menu.addEventListener('toggle', () => {
    if (!menu.open) return;
    navSubs.forEach((sub) => {
      if (!menu.contains(sub)) sub.open = false;
    });
  });
});

// Close the mobile menu after following a same-page link.
navMenus.forEach((menu) => {
  menu.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    link.addEventListener('click', () => closeMenu(menu));
  });
});

// Click-to-load Google Maps and Google Calendar.
document.querySelectorAll<HTMLElement>('[data-embed]').forEach((embed) => {
  const button = embed.querySelector<HTMLButtonElement>('[data-embed-load]');
  const frameHost = embed.querySelector<HTMLElement>('[data-embed-frame]');
  const src = embed.dataset.src;
  const title = embed.dataset.title;
  if (!button || !frameHost || !src) return;

  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = title ?? 'Embedded content';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    iframe.className = 'embed__frame';
    frameHost.replaceChildren(iframe);
    frameHost.classList.add('is-loaded');
    button.hidden = true;
    embed.querySelector<HTMLElement>('[data-embed-placeholder]')?.setAttribute('hidden', '');
    iframe.focus({ preventScroll: true });
  });
});

// Print controls are a progressive enhancement.
document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((button) => {
  button.hidden = false;
  button.addEventListener('click', () => window.print());
});

// Printed pages cannot open a closed FAQ, so open them for the print job.
const printDetails = Array.from(document.querySelectorAll<HTMLDetailsElement>('.faq-item'));

window.addEventListener('beforeprint', () => {
  printDetails.forEach((details) => {
    if (!details.open) {
      details.dataset.openedForPrint = '';
      details.open = true;
    }
  });
});

window.addEventListener('afterprint', () => {
  printDetails.forEach((details) => {
    if (details.dataset.openedForPrint !== undefined) {
      details.open = false;
      delete details.dataset.openedForPrint;
    }
  });
});
