const SITE_TITLE = 'Lumen Studio · Design-forward digital experiences';

type Feature = {
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

const FEATURES: Feature[] = [
  {
    title: 'Composable layout primitives',
    description:
      'Craft experiences rapidly with reusable sections, responsive typography, and thoughtful defaults tuned for storytelling.',
    linkLabel: 'View layout patterns',
    href: '/about.html#principles',
  },
  {
    title: 'Human-centered accessibility',
    description:
      'Inclusive interactions come standard with semantic markup, keyboard support, and ARIA guidance baked into every component.',
    linkLabel: 'Read accessibility approach',
    href: '/about.html#accessibility',
  },
  {
    title: 'Adaptive design language',
    description:
      'Bring your vision to life with a flexible aesthetic that scales gracefully from mobile storyboards to immersive desktops.',
    linkLabel: 'Discover our design system',
    href: '/about.html#design-system',
  },
];

function toId(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function renderHome(main: HTMLElement): void {
  document.title = SITE_TITLE;
  main.innerHTML = '';

  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.setAttribute('aria-labelledby', 'hero-heading');

  const heroContainer = document.createElement('div');
  heroContainer.className = 'container';

  const heroGrid = document.createElement('div');
  heroGrid.className = 'hero__grid';

  const heroContent = document.createElement('div');
  heroContent.className = 'hero__content';

  const heroEyebrow = document.createElement('span');
  heroEyebrow.className = 'hero__eyebrow';
  heroEyebrow.textContent = 'Introducing the Lumen shell';

  const heroTitle = document.createElement('h1');
  heroTitle.id = 'hero-heading';
  heroTitle.className = 'hero__title';
  heroTitle.textContent = 'Build luminous experiences that resonate.';

  const heroLead = document.createElement('p');
  heroLead.className = 'hero__lead';
  heroLead.textContent =
    'Our refreshed layout system unifies every page with a serene shell, expressive typography, and delightful touches that keep audiences engaged.';

  const heroActions = document.createElement('div');
  heroActions.className = 'hero__actions';

  const primaryCta = document.createElement('a');
  primaryCta.className = 'button button--primary';
  primaryCta.href = '/about.html';
  primaryCta.textContent = 'Explore our work';

  const secondaryCta = document.createElement('a');
  secondaryCta.className = 'button button--ghost';
  secondaryCta.href = '/contact.html';
  secondaryCta.textContent = 'Start a project';

  heroActions.append(primaryCta, secondaryCta);
  heroContent.append(heroEyebrow, heroTitle, heroLead, heroActions);

  const heroVisual = document.createElement('figure');
  heroVisual.className = 'hero__visual';
  heroVisual.setAttribute('aria-labelledby', 'hero-visual-caption');

  heroVisual.innerHTML = `
    <svg viewBox="0 0 420 320" role="img" aria-labelledby="hero-visual-caption" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7f5af0" />
          <stop offset="100%" stop-color="#2cb1bc" />
        </linearGradient>
        <linearGradient id="heroGradientSoft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(127, 90, 240, 0.25)" />
          <stop offset="100%" stop-color="rgba(43, 177, 188, 0.4)" />
        </linearGradient>
      </defs>
      <rect x="24" y="26" width="372" height="268" rx="36" fill="rgba(15, 23, 42, 0.78)" stroke="rgba(148, 163, 184, 0.25)" />
      <rect x="54" y="64" width="150" height="16" rx="8" fill="url(#heroGradient)" />
      <rect x="54" y="96" width="220" height="14" rx="7" fill="url(#heroGradientSoft)" />
      <rect x="54" y="128" width="200" height="14" rx="7" fill="rgba(226, 232, 240, 0.35)" />
      <rect x="54" y="160" width="140" height="14" rx="7" fill="rgba(148, 163, 184, 0.3)" />
      <rect x="54" y="220" width="120" height="90" rx="20" fill="rgba(127, 90, 240, 0.18)" />
      <rect x="194" y="220" width="120" height="90" rx="20" fill="rgba(43, 177, 188, 0.18)" />
      <rect x="334" y="220" width="50" height="90" rx="16" fill="rgba(248, 250, 252, 0.08)" />
      <circle cx="320" cy="120" r="56" fill="rgba(127, 90, 240, 0.14)" stroke="rgba(121, 40, 202, 0.4)" stroke-width="10" />
      <circle cx="320" cy="120" r="30" fill="rgba(43, 177, 188, 0.25)" />
    </svg>
  `;

  const heroCaption = document.createElement('figcaption');
  heroCaption.id = 'hero-visual-caption';
  heroCaption.textContent =
    'A flexible canvas ready for future product storytelling and richly detailed imagery.';
  heroVisual.append(heroCaption);

  heroGrid.append(heroContent, heroVisual);
  heroContainer.append(heroGrid);
  hero.append(heroContainer);

  const featureSection = document.createElement('section');
  featureSection.className = 'container';
  featureSection.setAttribute('aria-labelledby', 'feature-heading');

  const featureTitle = document.createElement('h2');
  featureTitle.id = 'feature-heading';
  featureTitle.className = 'section-title';
  featureTitle.textContent = 'A foundation tailored for teams of every size';

  const featureGrid = document.createElement('div');
  featureGrid.className = 'feature-grid';

  FEATURES.forEach((feature) => {
    const featureId = toId(feature.title);
    const featureCard = document.createElement('article');
    featureCard.className = 'feature-card';
    featureCard.setAttribute('aria-labelledby', featureId);

    const featureHeading = document.createElement('h3');
    featureHeading.className = 'feature-card__title';
    featureHeading.id = featureId;
    featureHeading.textContent = feature.title;

    const featureBody = document.createElement('p');
    featureBody.className = 'feature-card__body';
    featureBody.textContent = feature.description;

    const featureLink = document.createElement('a');
    featureLink.className = 'feature-card__link';
    featureLink.href = feature.href;
    featureLink.textContent = feature.linkLabel;

    featureCard.append(featureHeading, featureBody, featureLink);
    featureGrid.append(featureCard);
  });

  featureSection.append(featureTitle, featureGrid);

  main.append(hero, featureSection);
}
