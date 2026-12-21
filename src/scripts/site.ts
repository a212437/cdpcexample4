const header = document.querySelector<HTMLElement>('[data-site-header]');
const navMenus = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-menu]'));
const navSubs = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]'));
const root = document.documentElement;

function isVisible(element: HTMLElement): boolean {
  return element.getClientRects().length > 0;
}

// Compact sticky header after the page starts scrolling.
let headerFrame = 0;
function syncHeader() {
  headerFrame = 0;
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 16);
}
if (header) {
  syncHeader();
  window.addEventListener(
    'scroll',
    () => {
      if (!headerFrame) headerFrame = window.requestAnimationFrame(syncHeader);
    },
    { passive: true },
  );
}

// Progressive disclosure state on top of native <details>.
function setExpanded(details: HTMLDetailsElement) {
  details
    .querySelector<HTMLElement>(':scope > summary')
    ?.setAttribute('aria-expanded', String(details.open));
}

// Dim the page behind any open navigation panel.
function syncNavigationState() {
  const anyOpen =
    navMenus.some((menu) => menu.open && isVisible(menu)) ||
    navSubs.some((sub) => sub.open && isVisible(sub));
  root.classList.toggle('nav-open', anyOpen);
}

const backgroundRegions = Array.from(
  document.querySelectorAll<HTMLElement>('.skip-link, main, footer'),
);

// Lock page scroll while the mobile menu is open; the panel scrolls on its own.
// Compensate for a classic scrollbar so the page behind does not shift sideways.
// While the panel covers the page, its background leaves the accessibility tree too.
function syncMenuScrollLock() {
  const shouldLock = navMenus.some((menu) => menu.open && isVisible(menu));
  if (shouldLock !== root.classList.contains('menu-open')) {
    if (shouldLock) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.setProperty('--menu-scrollbar', scrollbar > 0 ? `${scrollbar}px` : '0px');
    }
    root.classList.toggle('menu-open', shouldLock);
    if (!shouldLock) root.style.removeProperty('--menu-scrollbar');
  }
  backgroundRegions.forEach((region) => region.toggleAttribute('inert', shouldLock));
  syncNavigationState();
}

function closeSub(sub: HTMLDetailsElement, restoreFocus = false) {
  if (sub.open) {
    sub.open = false;
    setExpanded(sub);
  }
  if (restoreFocus) sub.querySelector<HTMLElement>(':scope > summary')?.focus();
}

function closeMenu(menu: HTMLDetailsElement, restoreFocus = false) {
  if (!menu.open) return;
  menu.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]').forEach((sub) => {
    sub.open = false;
    setExpanded(sub);
  });
  menu.open = false;
  setExpanded(menu);
  if (restoreFocus) menu.querySelector<HTMLElement>(':scope > summary')?.focus();
}

document.addEventListener('click', (event) => {
  const target = event.target as Node;
  navMenus.forEach((menu) => {
    if (menu.open && !menu.contains(target)) closeMenu(menu);
  });
  navSubs.forEach((sub) => {
    if (sub.open && !sub.contains(target)) closeSub(sub);
  });
});

function trapFocus(event: KeyboardEvent, menu: HTMLDetailsElement) {
  const focusables = Array.from(
    menu.querySelectorAll<HTMLElement>(':scope > summary, a[href], button:not([disabled])'),
  ).filter((element) => isVisible(element));
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;
  const inside = active ? menu.contains(active) : false;
  if (event.shiftKey) {
    if (active === first || !inside) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !inside) {
    event.preventDefault();
    first.focus();
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    const openMenu = navMenus.find((menu) => menu.open && isVisible(menu));
    if (openMenu) trapFocus(event, openMenu);
    return;
  }
  if (event.key !== 'Escape') return;

  // Escape leaves the full-screen mobile menu completely; on desktop it closes
  // the open group and returns focus to its trigger.
  const openMenu = navMenus.find((menu) => menu.open && isVisible(menu));
  if (openMenu) {
    event.preventDefault();
    closeMenu(openMenu, true);
    return;
  }
  const openSub = navSubs.find((sub) => sub.open && isVisible(sub));
  if (openSub) {
    event.preventDefault();
    closeSub(openSub, true);
  }
});

navSubs.forEach((sub) => {
  sub.addEventListener('toggle', () => {
    setExpanded(sub);
    if (sub.open) {
      navSubs.forEach((other) => {
        if (other !== sub && other.open) {
          other.open = false;
          setExpanded(other);
        }
      });
      navMenus.forEach((menu) => {
        if (menu.open && !menu.contains(sub)) closeMenu(menu);
      });
    }
    syncNavigationState();
  });
});

navMenus.forEach((menu) => {
  menu.addEventListener('toggle', () => {
    setExpanded(menu);
    if (menu.open) {
      navSubs.forEach((sub) => {
        if (!menu.contains(sub) && sub.open) {
          sub.open = false;
          setExpanded(sub);
        }
      });
    } else {
      menu.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]').forEach((sub) => {
        sub.open = false;
        setExpanded(sub);
      });
    }
    syncMenuScrollLock();
    syncNavigationState();
  });
});

window.addEventListener('resize', () => {
  syncMenuScrollLock();
  syncNavigationState();
});

// Close the mobile menu after following a same-page link.
navMenus.forEach((menu) => {
  menu.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    link.addEventListener('click', () => closeMenu(menu));
  });
});

// Close a desktop submenu when keyboard focus leaves the nav, but not while
// focus moves between controls inside it: closing earlier would shift the next
// summary under the pointer before the click lands.
document.querySelectorAll<HTMLElement>('.primary-nav--desktop').forEach((nav) => {
  nav.addEventListener('focusout', (event) => {
    const next = event.relatedTarget as Node | null;
    if (next && nav.contains(next)) return;
    nav.querySelectorAll<HTMLDetailsElement>('[data-nav-sub][open]').forEach((sub) => {
      closeSub(sub);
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
