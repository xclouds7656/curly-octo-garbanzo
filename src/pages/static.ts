const SITE_NAME = 'Lumen Studio';

interface StaticSection {
  id: string;
  heading: string;
  body: string[];
}

interface StaticPageContent {
  title: string;
  description: string;
  sections?: StaticSection[];
  documentTitle?: string;
}

function renderStaticPage(main: HTMLElement, content: StaticPageContent): HTMLElement {
  const docTitle = content.documentTitle ?? content.title;
  document.title = `${docTitle} · ${SITE_NAME}`;
  main.innerHTML = '';

  const article = document.createElement('article');
  article.className = 'content-page';
  article.setAttribute('aria-labelledby', 'page-title');

  const heading = document.createElement('h1');
  heading.id = 'page-title';
  heading.textContent = content.title;

  const lead = document.createElement('p');
  lead.className = 'content-page__lead';
  lead.textContent = content.description;

  article.append(heading, lead);

  content.sections?.forEach((section) => {
    const sectionElement = document.createElement('section');
    const titleId = `${section.id}-title`;
    sectionElement.id = section.id;
    sectionElement.className = 'content-page__section';
    sectionElement.setAttribute('aria-labelledby', titleId);

    const sectionHeading = document.createElement('h2');
    sectionHeading.className = 'content-page__section-title';
    sectionHeading.id = titleId;
    sectionHeading.textContent = section.heading;

    sectionElement.append(sectionHeading);

    section.body.forEach((paragraph) => {
      const paragraphElement = document.createElement('p');
      paragraphElement.textContent = paragraph;
      sectionElement.append(paragraphElement);
    });

    article.append(sectionElement);
  });

  main.append(article);

  return article;
}

export function renderAboutPage(main: HTMLElement): void {
  renderStaticPage(main, {
    title: 'About Lumen Studio',
    documentTitle: 'About',
    description:
      'We are a multidisciplinary team of designers, strategists, and engineers crafting inclusive digital worlds with clarity and heart.',
    sections: [
      {
        id: 'principles',
        heading: 'Principles that guide our craft',
        body: [
          'Every collaboration begins with attentive listening. We shape design systems that translate complex ideas into clear, human stories no matter the medium.',
          'Our layout shell balances focus and delight, giving teams a resilient foundation that adapts to any narrative or brand expression.',
        ],
      },
      {
        id: 'accessibility',
        heading: 'Accessibility is a promise, not a checkbox',
        body: [
          'Inclusive experiences are table stakes. We embed semantic building blocks, keyboard-friendly flows, and guidance for assistive technologies from the first wireframe through launch.',
          'This base layout creates consistent landmarks, skip links, and ARIA patterns so teams can scale with confidence.',
        ],
      },
      {
        id: 'design-system',
        heading: 'A design system built for momentum',
        body: [
          'From hero stories to detail pages, our components share a visual language powered by purposeful typography, motion, and depth.',
          'We fine-tune responsive breakpoints, micro-interactions, and content choreography to keep audiences oriented on every device.',
        ],
      },
    ],
  });
}

export function renderContactPage(main: HTMLElement): void {
  const article = renderStaticPage(main, {
    title: 'Contact our team',
    documentTitle: 'Contact',
    description:
      'Tell us about your next chapter and we will design a path forward. Every engagement begins with a discovery session tailored to your goals.',
    sections: [
      {
        id: 'connect',
        heading: 'How we can partner',
        body: [
          'Product design sprints, design system foundations, accessibility audits, and immersive brand storytelling are just a few of the ways we help teams move faster.',
          'Share a few details and we will pair you with a specialist to map the engagement within two business days.',
        ],
      },
    ],
  });

  const contactSection = document.createElement('section');
  contactSection.className = 'content-page__section contact-section';
  contactSection.id = 'contact-form';
  contactSection.setAttribute('aria-labelledby', 'contact-form-heading');

  const contactHeading = document.createElement('h2');
  contactHeading.className = 'content-page__section-title';
  contactHeading.id = 'contact-form-heading';
  contactHeading.textContent = 'Send us a message';

  const contactIntro = document.createElement('p');
  contactIntro.textContent = 'Complete the form and we will follow up with a tailored response within two business days.';

  const form = document.createElement('form');
  form.className = 'contact-form';
  form.noValidate = true;
  form.setAttribute('aria-describedby', 'contact-form-heading');

  const nameGroup = document.createElement('div');
  nameGroup.className = 'contact-form__group';

  const nameLabel = document.createElement('label');
  nameLabel.className = 'contact-form__label';
  nameLabel.htmlFor = 'contact-name';
  nameLabel.textContent = 'Full name';

  const nameInput = document.createElement('input');
  nameInput.className = 'contact-form__input';
  nameInput.id = 'contact-name';
  nameInput.name = 'name';
  nameInput.type = 'text';
  nameInput.required = true;
  nameInput.autocomplete = 'name';
  nameInput.placeholder = 'Ada Lovelace';

  nameGroup.append(nameLabel, nameInput);

  const emailGroup = document.createElement('div');
  emailGroup.className = 'contact-form__group';

  const emailLabel = document.createElement('label');
  emailLabel.className = 'contact-form__label';
  emailLabel.htmlFor = 'contact-email';
  emailLabel.textContent = 'Email address';

  const emailInput = document.createElement('input');
  emailInput.className = 'contact-form__input';
  emailInput.id = 'contact-email';
  emailInput.name = 'email';
  emailInput.type = 'email';
  emailInput.required = true;
  emailInput.autocomplete = 'email';
  emailInput.placeholder = 'you@example.com';

  emailGroup.append(emailLabel, emailInput);

  const servicesGroup = document.createElement('div');
  servicesGroup.className = 'contact-form__group';

  const servicesLabel = document.createElement('label');
  servicesLabel.className = 'contact-form__label';
  servicesLabel.htmlFor = 'contact-services';
  servicesLabel.textContent = 'Interested in';

  const servicesInput = document.createElement('input');
  servicesInput.className = 'contact-form__input';
  servicesInput.id = 'contact-services';
  servicesInput.name = 'services';
  servicesInput.type = 'text';
  servicesInput.placeholder = 'Design sprint, accessibility audit, system refresh…';

  servicesGroup.append(servicesLabel, servicesInput);

  const messageGroup = document.createElement('div');
  messageGroup.className = 'contact-form__group';

  const messageLabel = document.createElement('label');
  messageLabel.className = 'contact-form__label';
  messageLabel.htmlFor = 'contact-message';
  messageLabel.textContent = 'Project details';

  const messageInput = document.createElement('textarea');
  messageInput.className = 'contact-form__textarea';
  messageInput.id = 'contact-message';
  messageInput.name = 'message';
  messageInput.required = true;
  messageInput.placeholder = 'Share goals, timelines, and any relevant context…';

  messageGroup.append(messageLabel, messageInput);

  const statusMessage = document.createElement('p');
  statusMessage.className = 'contact-form__helper';
  statusMessage.id = 'contact-form-status';
  statusMessage.setAttribute('role', 'status');
  statusMessage.setAttribute('aria-live', 'polite');
  statusMessage.textContent = 'We respond within two business days.';

  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.className = 'button button--primary';
  submitButton.textContent = 'Send message';

  form.append(
    nameGroup,
    emailGroup,
    servicesGroup,
    messageGroup,
    statusMessage,
    submitButton,
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusMessage.textContent = 'Thank you for reaching out! We will reply shortly.';
    form.reset();
  });

  contactSection.append(contactHeading, contactIntro, form);
  article.append(contactSection);
}
