const root = document.documentElement;
const mobileMenu = document.querySelector<HTMLDetailsElement>('[data-nav-menu]');
const siteHeader = document.querySelector<HTMLElement>('[data-site-header]');
const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

// Hover only runs on devices that report real hover support and a fine pointer.
// Touch input opens Gather by tap alone.
const HOVER_OPEN_DELAY = 100;
const HOVER_CLOSE_DELAY = 250;

type MenuMode = 'closed' | 'hover' | 'pinned';

type SubMenu = {
  element: HTMLDetailsElement;
  summary: HTMLElement;
  mode: MenuMode;
  openTimer?: number;
  closeTimer?: number;
};

const subMenus: SubMenu[] = Array.from(
  document.querySelectorAll<HTMLDetailsElement>('[data-nav-sub]'),
).map((element) => ({
  element,
  summary: element.querySelector<HTMLElement>(':scope > summary')!,
  mode: 'closed',
}));

function isVisible(element: HTMLElement): boolean {
  return element.getClientRects().length > 0;
}

function setExpanded(details: HTMLDetailsElement) {
  details
    .querySelector<HTMLElement>(':scope > summary')
    ?.setAttribute('aria-expanded', String(details.open));
}

function clearTimers(menu: SubMenu) {
  window.clearTimeout(menu.openTimer);
  window.clearTimeout(menu.closeTimer);
  menu.openTimer = undefined;
  menu.closeTimer = undefined;
}

// Dim the page behind navigation only when a panel is pinned (click or keyboard)
// or the full-screen menu is open; a hover-open panel uses its own shadow only.
function syncNavigationState() {
  const pinnedGather = subMenus.some(
    (menu) => menu.mode === 'pinned' && isVisible(menu.element),
  );
  const mobileOpen = Boolean(mobileMenu?.open && isVisible(mobileMenu));
  root.classList.toggle('nav-open', pinnedGather || mobileOpen);
}

// Write one dropdown's state to the DOM in one place so <details open>,
// aria-expanded and the chevron (styled from [open]) can never disagree.
function syncSubMenu(menu: SubMenu) {
  const open = menu.mode !== 'closed';
  if (menu.element.open !== open) menu.element.open = open;
  menu.summary.setAttribute('aria-expanded', String(open));
  menu.element.classList.toggle('is-pinned', menu.mode === 'pinned');
  syncNavigationState();
}

function setSubMenuMode(menu: SubMenu, mode: MenuMode) {
  clearTimers(menu);
  menu.mode = mode;

  if (mode !== 'closed') {
    // Only one menu is open at a time.
    subMenus.forEach((other) => {
      if (other !== menu && other.mode !== 'closed') {
        other.mode = 'closed';
        syncSubMenu(other);
      }
    });
    if (mobileMenu?.open) closeMenu();
  }

  syncSubMenu(menu);
}

function visibleSubLinks(menu: SubMenu): HTMLAnchorElement[] {
  return Array.from(menu.element.querySelectorAll<HTMLAnchorElement>('.submenu-link')).filter(
    (link) => isVisible(link),
  );
}

function focusSubLink(menu: SubMenu, index: number) {
  const links = visibleSubLinks(menu);
  if (!links.length) return;
  const next = ((index % links.length) + links.length) % links.length;
  links[next].focus();
}

// The script takes over the Gather dropdown so it can open on hover with intent
// and pin on click or keyboard. Without scripting the <details> still works.
subMenus.forEach(syncSubMenu);
if (mobileMenu) setExpanded(mobileMenu);

const backgroundRegions = Array.from(
  document.querySelectorAll<HTMLElement>('.skip-link, .info-strip, main, footer'),
);

// Lock page scroll while the mobile menu is open; the panel scrolls on its own.
// The panel starts directly under the header, which sits below the info strip
// until the page scrolls, so measure the header instead of assuming top: 0.
function syncMenuScrollLock() {
  const shouldLock = Boolean(mobileMenu?.open && isVisible(mobileMenu));
  if (shouldLock) {
    const headerBottom = siteHeader ? Math.round(siteHeader.getBoundingClientRect().bottom) : 0;
    root.style.setProperty('--mobile-panel-top', `${Math.max(0, headerBottom)}px`);
    if (!root.classList.contains('menu-open')) {
      const scrollbar = window.innerWidth - root.clientWidth;
      root.style.setProperty('--menu-scrollbar', scrollbar > 0 ? `${scrollbar}px` : '0px');
    }
  }
  root.classList.toggle('menu-open', shouldLock);
  if (!shouldLock) {
    root.style.removeProperty('--menu-scrollbar');
    root.style.removeProperty('--mobile-panel-top');
  }
  backgroundRegions.forEach((region) => region.toggleAttribute('inert', shouldLock));
  syncNavigationState();
}

function closeMenu(restoreFocus = false) {
  if (!mobileMenu?.open) return;
  mobileMenu.open = false;
  setExpanded(mobileMenu);
  if (restoreFocus) {
    mobileMenu.querySelector<HTMLElement>(':scope > summary')?.focus({ preventScroll: true });
  }
}

function closeSubMenu(menu: SubMenu, restoreFocus = false) {
  if (menu.mode !== 'closed') setSubMenuMode(menu, 'closed');
  if (restoreFocus) menu.summary.focus({ preventScroll: true });
}

// Clicking anywhere outside an open panel closes it.
document.addEventListener('click', (event) => {
  const target = event.target as Node;
  if (mobileMenu?.open && !mobileMenu.contains(target)) closeMenu();
  subMenus.forEach((menu) => {
    if (menu.mode !== 'closed' && !menu.element.contains(target)) {
      closeSubMenu(menu);
    }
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

document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    trapFocus(event);
    return;
  }

  const target = event.target as Element | null;

  if (event.key === 'Escape') {
    // Escape leaves the full-screen mobile menu completely; on desktop it closes
    // the Gather panel (hover or pinned) and returns focus to its trigger.
    if (mobileMenu?.open && isVisible(mobileMenu)) {
      event.preventDefault();
      closeMenu(true);
      return;
    }
    const openSub = subMenus.find(
      (menu) => menu.mode !== 'closed' && isVisible(menu.element),
    );
    if (openSub) {
      event.preventDefault();
      closeSubMenu(openSub, true);
    }
    return;
  }

  if (
    event.key !== 'ArrowDown' &&
    event.key !== 'ArrowUp' &&
    event.key !== 'Home' &&
    event.key !== 'End'
  ) {
    return;
  }

  // Arrow keys (and Home/End) move through an open dropdown's items.
  const menu = subMenus.find(
    (item) => isVisible(item.element) && target instanceof Node && item.element.contains(target),
  );
  if (!menu || target === menu.summary) return;
  const links = visibleSubLinks(menu);
  const index = links.indexOf(target as HTMLAnchorElement);
  if (index === -1) return;
  event.preventDefault();
  if (event.key === 'ArrowDown') focusSubLink(menu, index + 1);
  else if (event.key === 'ArrowUp') focusSubLink(menu, index - 1);
  else if (event.key === 'Home') focusSubLink(menu, 0);
  else focusSubLink(menu, links.length - 1);
});

subMenus.forEach((menu) => {
  const { element, summary } = menu;

  // Hover: open after a short intent delay, close only after the pointer has left
  // both the trigger and the panel (the panel's ::before bridges the 10px gap).
  element.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse' || !hoverQuery.matches) return;
    if (menu.mode !== 'closed') {
      window.clearTimeout(menu.closeTimer);
      menu.closeTimer = undefined;
      return;
    }
    if (menu.openTimer !== undefined) return;
    menu.openTimer = window.setTimeout(() => {
      menu.openTimer = undefined;
      if (menu.mode === 'closed' && hoverQuery.matches) setSubMenuMode(menu, 'hover');
    }, HOVER_OPEN_DELAY);
  });

  element.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(menu.openTimer);
    menu.openTimer = undefined;
    if (menu.mode !== 'hover') return;
    window.clearTimeout(menu.closeTimer);
    menu.closeTimer = window.setTimeout(() => {
      menu.closeTimer = undefined;
      if (menu.mode === 'hover') setSubMenuMode(menu, 'closed');
    }, HOVER_CLOSE_DELAY);
  });

  // Click, tap, Enter and Space all arrive here through the summary's click.
  // Clicking a hover-open button pins the panel instead of closing it; a second
  // click on a pinned button closes it.
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    if (menu.mode === 'pinned') {
      closeSubMenu(menu);
      return;
    }
    setSubMenuMode(menu, 'pinned');
    summary.focus({ preventScroll: true });
  });

  // Down (or Up) arrow on the trigger opens and pins the panel, moving into it.
  summary.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    if (menu.mode !== 'pinned') setSubMenuMode(menu, 'pinned');
    focusSubLink(menu, event.key === 'ArrowDown' ? 0 : -1);
  });

  // Close when focus leaves the dropdown (for example, tabbing past its last item).
  element.addEventListener('focusout', (event) => {
    const next = (event as FocusEvent).relatedTarget as Node | null;
    if (!next || element.contains(next)) return;
    if (menu.mode === 'pinned') closeSubMenu(menu);
  });

  // Keep state in sync if the browser opens or closes <details> on its own.
  element.addEventListener('toggle', () => {
    if (element.open && menu.mode === 'closed') {
      setSubMenuMode(menu, 'pinned');
      return;
    }
    if (!element.open && menu.mode !== 'closed') {
      setSubMenuMode(menu, 'closed');
      return;
    }
    syncSubMenu(menu);
  });
});

// Moving the pointer from Gather to any other header link closes a hover-open
// panel straight away (a pinned panel waits for a click outside or Escape).
siteHeader
  ?.querySelectorAll<HTMLElement>(
    '.brand, .primary-nav--desktop .nav-link:not(.nav-summary), .nav-pill, .search-link',
  )
  .forEach((control) => {
    control.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      subMenus.forEach((menu) => {
        if (menu.element.contains(control)) return;
        window.clearTimeout(menu.openTimer);
        menu.openTimer = undefined;
        if (menu.mode === 'hover') closeSubMenu(menu);
      });
    });
  });

if (mobileMenu) {
  mobileMenu.addEventListener('toggle', () => {
    setExpanded(mobileMenu);
    if (mobileMenu.open) {
      subMenus.forEach((menu) => closeSubMenu(menu));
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
    subMenus.forEach((menu) => {
      clearTimers(menu);
      if (menu.mode !== 'closed') closeSubMenu(menu);
    });
  }
  syncMenuScrollLock();
  syncNavigationState();
});

syncMenuScrollLock();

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
