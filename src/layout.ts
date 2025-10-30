type NavLink = {
  label: string;
  href: string;
};

interface LayoutInitOptions {
  currentPath?: string;
}

interface LayoutElements {
  header: HTMLElement;
  main: HTMLElement;
  footer: HTMLElement;
}

const SITE_NAME = 'Lumen Studio';

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about.html' },
  { label: 'Contact', href: '/contact.html' },
];

export function initLayout(options: LayoutInitOptions = {}): LayoutElements {
  const body = document.body;
  if (!body) {
    throw new Error('Document body not available for layout initialisation.');
  }

  const currentPath = normalizePath(options.currentPath ?? window.location.pathname);

  const skipLink = ensureSkipLink(body);
  const header = ensureHeader(body);
  const main = ensureMain(body);
  const footer = ensureFooter(body);

  if (header.parentElement !== body) {
    const reference = skipLink.nextSibling;
    if (reference) {
      body.insertBefore(header, reference);
    } else {
      body.appendChild(header);
    }
  } else if (skipLink.nextSibling !== header) {
    body.insertBefore(header, skipLink.nextSibling);
  }

  if (footer.parentElement !== body) {
    body.appendChild(footer);
  }

  if (main.parentElement !== body || main.nextSibling !== footer) {
    body.insertBefore(main, footer);
  }

  const overlay = ensureOverlay(body);
  body.appendChild(overlay);

  highlightActiveLink(header, currentPath);
  setupNavigation(header, overlay);

  main.innerHTML = '';

  return { header, main, footer };
}

function ensureSkipLink(body: HTMLElement): HTMLAnchorElement {
  let skipLink = body.querySelector<HTMLAnchorElement>('.skip-link');
  if (!skipLink) {
    skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    body.prepend(skipLink);
  }

  if (!skipLink.dataset.bound) {
    skipLink.dataset.bound = 'true';
    skipLink.addEventListener('click', () => {
      requestAnimationFrame(() => {
        const mainElement = document.getElementById('main-content');
        mainElement?.focus();
      });
    });
  }

  return skipLink;
}

function ensureHeader(body: HTMLElement): HTMLElement {
  let header = body.querySelector<HTMLElement>('header.site-header');
  if (header) {
    return header;
  }

  header = document.createElement('header');
  header.className = 'site-header';
  header.setAttribute('role', 'banner');

  const headerInner = document.createElement('div');
  headerInner.className = 'header-inner';

  const brand = document.createElement('a');
  brand.className = 'brand';
  brand.href = '/';

  const brandMark = document.createElement('span');
  brandMark.className = 'brand-mark';
  brandMark.textContent = 'Lu';

  const brandText = document.createElement('span');
  brandText.textContent = SITE_NAME;

  brand.append(brandMark, brandText);

  const toggleButton = document.createElement('button');
  toggleButton.type = 'button';
  toggleButton.className = 'menu-toggle';
  toggleButton.setAttribute('aria-controls', 'primary-navigation');
  toggleButton.setAttribute('aria-expanded', 'false');

  const icon = document.createElement('span');
  icon.className = 'menu-icon';
  const iconBar = document.createElement('span');
  icon.append(iconBar);

  const label = document.createElement('span');
  label.className = 'menu-label';
  label.textContent = 'Menu';

  toggleButton.append(icon, label);

  const nav = document.createElement('nav');
  nav.className = 'primary-nav';
  nav.id = 'primary-navigation';
  nav.setAttribute('aria-label', 'Primary');

  const list = document.createElement('ul');
  list.className = 'primary-nav__list';

  NAV_LINKS.forEach((link) => {
    const listItem = document.createElement('li');
    listItem.className = 'primary-nav__item';

    const anchor = document.createElement('a');
    anchor.className = 'primary-nav__link';
    anchor.href = link.href;
    anchor.textContent = link.label;

    listItem.append(anchor);
    list.append(listItem);
  });

  nav.append(list);
  headerInner.append(brand, toggleButton, nav);
  header.append(headerInner);

  return header;
}

function ensureOverlay(body: HTMLElement): HTMLDivElement {
  let overlay = body.querySelector<HTMLDivElement>('.site-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'site-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.tabIndex = -1;
    body.append(overlay);
  } else {
    overlay.setAttribute('aria-hidden', 'true');
  }
  return overlay;
}

function ensureMain(body: HTMLElement): HTMLElement {
  let main = body.querySelector<HTMLElement>('main#main-content');
  if (!main) {
    main = document.createElement('main');
    main.id = 'main-content';
    body.append(main);
  }
  main.classList.add('site-main');
  main.tabIndex = -1;
  return main;
}

function ensureFooter(body: HTMLElement): HTMLElement {
  let footer = body.querySelector<HTMLElement>('footer.site-footer');
  if (footer) {
    return footer;
  }

  footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.setAttribute('role', 'contentinfo');

  const footerInner = document.createElement('div');
  footerInner.className = 'footer-inner';

  const footerBrand = document.createElement('a');
  footerBrand.className = 'brand';
  footerBrand.href = '/';

  const footerBrandMark = document.createElement('span');
  footerBrandMark.className = 'brand-mark';
  footerBrandMark.textContent = 'Lu';

  const footerBrandText = document.createElement('span');
  footerBrandText.textContent = SITE_NAME;

  footerBrand.append(footerBrandMark, footerBrandText);

  const meta = document.createElement('div');
  meta.className = 'footer-meta';

  const metaPrimary = document.createElement('p');
  metaPrimary.textContent = 'Designing immersive, inclusive digital journeys.';

  const metaSecondary = document.createElement('p');
  const year = new Date().getFullYear();
  metaSecondary.textContent = `© ${year} ${SITE_NAME}. All rights reserved.`;

  meta.append(metaPrimary, metaSecondary);

  const footerNav = document.createElement('nav');
  footerNav.className = 'footer-nav';
  footerNav.setAttribute('aria-label', 'Footer');

  NAV_LINKS.forEach((link) => {
    const anchor = document.createElement('a');
    anchor.href = link.href;
    anchor.textContent = link.label;
    footerNav.append(anchor);
  });

  footerInner.append(footerBrand, meta, footerNav);
  footer.append(footerInner);

  return footer;
}

function setupNavigation(header: HTMLElement, overlay: HTMLDivElement): void {
  const toggleButton = header.querySelector<HTMLButtonElement>('.menu-toggle');
  const navList = header.querySelector<HTMLUListElement>('.primary-nav__list');

  if (!toggleButton || !navList) {
    return;
  }

  if (toggleButton.dataset.layoutInitialised === 'true') {
    return;
  }

  toggleButton.dataset.layoutInitialised = 'true';

  const desktopBreakpoint = 881;

  const adjustLinkFocusability = (isMenuOpen: boolean): void => {
    navList.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
      if (window.innerWidth >= desktopBreakpoint || isMenuOpen) {
        link.removeAttribute('tabindex');
      } else {
        link.tabIndex = -1;
      }
    });
  };

  const applyNavVisibility = (isMenuOpen: boolean): void => {
    if (window.innerWidth >= desktopBreakpoint) {
      navList.setAttribute('aria-hidden', 'false');
    } else {
      navList.setAttribute('aria-hidden', isMenuOpen ? 'false' : 'true');
    }
    adjustLinkFocusability(isMenuOpen);
  };

  const closeMenu = (): void => {
    toggleButton.setAttribute('aria-expanded', 'false');
    navList.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    document.body.classList.remove('nav-open');
    applyNavVisibility(false);
    document.removeEventListener('keydown', handleKeydown);
  };

  const openMenu = (): void => {
    toggleButton.setAttribute('aria-expanded', 'true');
    navList.classList.add('is-open');
    overlay.classList.add('is-visible');
    document.body.classList.add('nav-open');
    applyNavVisibility(true);
    document.addEventListener('keydown', handleKeydown);
  };

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      closeMenu();
      toggleButton.focus();
    }
  }

  const handleResize = (): void => {
    if (window.innerWidth >= desktopBreakpoint) {
      toggleButton.setAttribute('aria-expanded', 'false');
      navList.classList.remove('is-open');
      overlay.classList.remove('is-visible');
      document.body.classList.remove('nav-open');
      document.removeEventListener('keydown', handleKeydown);
    }
    applyNavVisibility(toggleButton.getAttribute('aria-expanded') === 'true');
  };

  toggleButton.addEventListener('click', () => {
    const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  overlay.addEventListener('click', () => {
    closeMenu();
  });

  navList.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  window.addEventListener('resize', handleResize);

  handleResize();
}

function highlightActiveLink(header: HTMLElement, currentPath: string): void {
  const links = header.querySelectorAll<HTMLAnchorElement>('.primary-nav__link');
  links.forEach((link) => {
    const href = link.getAttribute('href') ?? '';
    const isActive = normalizePath(href) === currentPath;
    if (isActive) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    }
  });
}

function normalizePath(path: string): string {
  if (!path) {
    return '/';
  }

  let normalised = path;
  try {
    const url = new URL(path, window.location.origin);
    normalised = url.pathname;
  } catch (error) {
    normalised = path;
  }

  if (normalised.endsWith('/index.html')) {
    normalised = normalised.replace(/\/index\.html$/, '/');
  }

  if (normalised !== '/' && normalised.endsWith('/')) {
    normalised = normalised.slice(0, -1);
  }

  return normalised || '/';
}
