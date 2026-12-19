const navMenus = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-menu]'));
const navSubs = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]'));

// Lock page scroll while the mobile menu is open; the panel scrolls on its own.
// Compensate for a classic scrollbar so the page behind does not shift sideways.
function syncMenuScrollLock() {
  const root = document.documentElement;
  const shouldLock = navMenus.some((menu) => menu.open && menu.getClientRects().length > 0);
  if (shouldLock === root.classList.contains('menu-open')) return;
  if (shouldLock) {
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.setProperty('--menu-scrollbar', scrollbar > 0 ? `${scrollbar}px` : '0px');
  }
  root.classList.toggle('menu-open', shouldLock);
  if (!shouldLock) root.style.removeProperty('--menu-scrollbar');
}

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
    const menuNav = menu.querySelector('nav');
    navSubs.forEach((sub) => {
      if (!menu.open) {
        if (sub.closest('nav') === menuNav) sub.open = false;
      } else if (!menu.contains(sub)) {
        sub.open = false;
      }
    });
    syncMenuScrollLock();
  });
});

window.addEventListener('resize', syncMenuScrollLock);

// Close the mobile menu after following a same-page link.
navMenus.forEach((menu) => {
  menu.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    link.addEventListener('click', () => closeMenu(menu));
  });
});

// One submenu open per nav. Close one when keyboard focus leaves the whole nav,
// but not while focus moves between controls inside it: closing earlier would
// shift the next summary under the pointer before the click lands.
document.querySelectorAll<HTMLElement>('.primary-nav').forEach((nav) => {
  nav.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]').forEach((sub) => {
    sub.addEventListener('toggle', () => {
      if (!sub.open) return;
      nav.querySelectorAll<HTMLDetailsElement>('[data-nav-sub][open]').forEach((other) => {
        if (other !== sub) other.open = false;
      });
    });
  });

  nav.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (next && nav.contains(next)) return;
    nav.querySelectorAll<HTMLDetailsElement>('[data-nav-sub][open]').forEach((sub) => {
      sub.open = false;
    });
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
