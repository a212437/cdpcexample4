const root = document.documentElement;
const navSubs = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]'));
const mobileMenu = document.querySelector<HTMLDetailsElement>('[data-nav-menu]');

function isVisible(element: HTMLElement): boolean {
  return element.getClientRects().length > 0;
}

function setExpanded(details: HTMLDetailsElement) {
  details
    .querySelector<HTMLElement>(':scope > summary')
    ?.setAttribute('aria-expanded', String(details.open));
}

// Native <details> already communicates open/closed without scripting, so the
// explicit attribute is only added once this script can keep it in sync.
navSubs.forEach(setExpanded);
if (mobileMenu) setExpanded(mobileMenu);

// Dim the page behind any open navigation panel.
function syncNavigationState() {
  const anyOpen =
    Boolean(mobileMenu?.open && isVisible(mobileMenu)) ||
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
  const shouldLock = Boolean(mobileMenu?.open && isVisible(mobileMenu));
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

function closeMenu(restoreFocus = false) {
  if (!mobileMenu?.open) return;
  mobileMenu.open = false;
  setExpanded(mobileMenu);
  if (restoreFocus) mobileMenu.querySelector<HTMLElement>(':scope > summary')?.focus();
}

// Clicking anywhere outside an open panel closes it.
document.addEventListener('click', (event) => {
  const target = event.target as Node;
  if (mobileMenu?.open && !mobileMenu.contains(target)) closeMenu();
  navSubs.forEach((sub) => {
    if (sub.open && !sub.contains(target)) closeSub(sub);
  });
});

function trapFocus(event: KeyboardEvent) {
  if (!mobileMenu?.open || !isVisible(mobileMenu)) return;
  const focusables = Array.from(
    mobileMenu.querySelectorAll<HTMLElement>(
      ':scope > summary, a[href], button:not([disabled])',
    ),
  ).filter((element) => isVisible(element));
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;
  const inside = active ? mobileMenu.contains(active) : false;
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

function moveWithinSub(event: KeyboardEvent, sub: HTMLDetailsElement) {
  const links = Array.from(sub.querySelectorAll<HTMLAnchorElement>('.submenu-link')).filter(
    (link) => isVisible(link),
  );
  if (!links.length) return;
  const active = document.activeElement as HTMLElement | null;

  if (!sub.open) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    sub.open = true;
    setExpanded(sub);
    (event.key === 'ArrowDown' ? links[0] : links[links.length - 1]).focus();
    return;
  }

  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  event.preventDefault();
  const index = active ? links.indexOf(active as HTMLAnchorElement) : -1;
  if (index === -1) {
    (event.key === 'ArrowDown' ? links[0] : links[links.length - 1]).focus();
    return;
  }
  const nextIndex =
    event.key === 'ArrowDown'
      ? (index + 1) % links.length
      : (index - 1 + links.length) % links.length;
  links[nextIndex].focus();
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    trapFocus(event);
    return;
  }

  const target = event.target as Element | null;
  const sub = target?.closest<HTMLDetailsElement>('[data-nav-sub]');
  if (sub && isVisible(sub) && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
    moveWithinSub(event, sub);
    return;
  }

  if (event.key !== 'Escape') return;

  // Escape leaves the full-screen mobile menu completely; on desktop it closes
  // the Gather panel and returns focus to its trigger.
  if (mobileMenu?.open && isVisible(mobileMenu)) {
    event.preventDefault();
    closeMenu(true);
    return;
  }
  const openSub = navSubs.find((item) => item.open && isVisible(item));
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
      if (mobileMenu?.open) closeMenu();
    }
    syncNavigationState();
  });

  // Close the panel when keyboard focus leaves the primary navigation, but not
  // while focus moves between controls inside it.
  const nav = sub.closest<HTMLElement>('.primary-nav--desktop');
  nav?.addEventListener('focusout', (event) => {
    const next = (event as FocusEvent).relatedTarget as Node | null;
    if (next && nav.contains(next)) return;
    if (sub.open) closeSub(sub);
  });
});

if (mobileMenu) {
  mobileMenu.addEventListener('toggle', () => {
    setExpanded(mobileMenu);
    if (mobileMenu.open) {
      navSubs.forEach((sub) => {
        if (sub.open) closeSub(sub);
      });
    }
    syncMenuScrollLock();
    syncNavigationState();
  });

  // Close the mobile menu after following a link.
  mobileMenu.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });
}

window.addEventListener('resize', () => {
  const desktop = window.innerWidth >= 1180;
  if (desktop && mobileMenu?.open) closeMenu();
  if (!desktop) {
    navSubs.forEach((sub) => {
      if (sub.open) closeSub(sub);
    });
  }
  syncMenuScrollLock();
  syncNavigationState();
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
