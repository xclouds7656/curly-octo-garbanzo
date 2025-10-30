import "./styles/main.scss";
import { initButtons, createButton } from "./components/button/button";
import {
  createFeatureGrid,
  initFeatureGrids,
  type FeatureCardContent,
} from "./components/feature-card/featureCard";
import {
  createTestimonialCarousel,
  initTestimonialCarousels,
  type Testimonial,
} from "./components/testimonial-carousel/testimonialCarousel";
import {
  createPricingTable,
  initPricingTables,
  type PricingPlan,
} from "./components/pricing/pricing";
import { createCallToAction } from "./components/call-to-action/callToAction";
import { createHeroSection } from "./components/hero/hero";

type PageId = "home" | "about" | "contact";

type Stat = {
  label: string;
  value: string;
};

const pageAttr = document.body.dataset.page;
const page: PageId =
  pageAttr === "about" || pageAttr === "contact" ? pageAttr : "home";

const app = document.querySelector<HTMLElement>("#app");

if (app) {
  switch (page) {
    case "about":
      renderAbout(app);
      break;
    case "contact":
      renderContact(app);
      break;
    default:
      renderHome(app);
      break;
  }
}

const year = new Date().getFullYear().toString();
const yearTargets = document.querySelectorAll<HTMLElement>("#year");
yearTargets.forEach((target) => {
  target.textContent = year;
});

function createSectionHeader(title: string, description?: string): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.className = "page-section__header";

  const heading = document.createElement("h2");
  heading.textContent = title;
  wrapper.appendChild(heading);

  if (description) {
    const copy = document.createElement("p");
    copy.textContent = description;
    wrapper.appendChild(copy);
  }

  return wrapper;
}

function renderHome(container: HTMLElement): void {
  const fragment = document.createDocumentFragment();

  const hero = createHeroSection({
    eyebrow: "Design tokens first",
    title: "Launch beautiful marketing sites without a single framework",
    description:
      "Build composable UI primitives powered by SCSS design tokens and lightweight TypeScript. Ship blazing-fast experiences without dragging in component libraries.",
    primaryAction: {
      label: "Explore the components",
      href: "#components",
      icon: "✨",
    },
    secondaryAction: {
      label: "View documentation",
      href: "about.html",
      variant: "ghost",
      icon: "📘",
    },
    visual: {
      title: "Token driven",
      description: "Layered tokens cascade into utilities, components, and full page layouts.",
    },
  });
  fragment.appendChild(hero);

  const featureSection = document.createElement("section");
  featureSection.className = "page-section";
  featureSection.id = "components";

  const features: FeatureCardContent[] = [
    {
      id: "tokens",
      icon: "🎨",
      title: "Reusable tokens",
      description:
        "Leverage semantic design tokens for spacing, typography, and themes across every component.",
      href: "about.html",
      linkLabel: "See the design foundations",
    },
    {
      id: "interactions",
      icon: "⚡",
      title: "Progressive interactions",
      description:
        "Data attributes and init helpers provide behaviour without shipping heavy JavaScript dependencies.",
      href: "contact.html",
      linkLabel: "Talk about integrations",
    },
    {
      id: "grid",
      icon: "🧩",
      title: "Composable modules",
      description:
        "Each UI pattern is authored as a TypeScript + SCSS module, so you can import exactly what you need.",
      href: "#pricing",
      linkLabel: "Pricing for teams",
    },
    {
      id: "accessibility",
      icon: "♿",
      title: "Accessible by default",
      description:
        "Keyboard friendly interactions and semantic markup are wired in from the start for every component.",
    },
  ];

  featureSection.append(
    createSectionHeader(
      "UI primitives that feel bespoke",
      "Buttons, grids, and carousels marry thoughtful motion with semantic HTML, so you can assemble pages in minutes.",
    ),
    createFeatureGrid(features, { defaultActiveId: "tokens" }),
  );
  fragment.appendChild(featureSection);

  const testimonialSection = document.createElement("section");
  testimonialSection.className = "page-section";

  const testimonials: Testimonial[] = [
    {
      quote:
        "These components gave our marketing team a design-system quality toolkit without the weight of a framework.",
      name: "Morgan Carter",
      role: "Director of Web Experience, Orbit",
    },
    {
      quote:
        "We shipped new pages twice as fast because tokens and interactions were already solved for us.",
      name: "Priya Singh",
      role: "Frontend Engineer, Northwind",
    },
    {
      quote:
        "The no-dependency approach keeps our bundle lean while still feeling premium and polished.",
      name: "Diego Martínez",
      role: "Product Engineer, PulseLab",
    },
  ];

  testimonialSection.append(
    createSectionHeader(
      "Trusted by teams that value craft",
      "From high-growth startups to enterprise squads, these drop-in components level up any marketing site.",
    ),
    createTestimonialCarousel(testimonials, { autoRotate: true, interval: 8000 }),
  );
  fragment.appendChild(testimonialSection);

  const pricingSection = document.createElement("section");
  pricingSection.className = "page-section";
  pricingSection.id = "pricing";

  const plans: PricingPlan[] = [
    {
      id: "starter",
      name: "Starter",
      description: "Perfect for early teams shipping their first marketing site.",
      monthly: 19,
      yearly: 190,
      features: [
        "Access to all UI components",
        "Design token customization",
        "Email support within 48 hours",
      ],
      ctaLabel: "Start building",
    },
    {
      id: "growth",
      name: "Growth",
      description: "Unlock advanced interactions, experiments, and launch support.",
      monthly: 49,
      yearly: 490,
      features: [
        "Everything in Starter",
        "A/B testing blueprints",
        "Interactive carousel variations",
        "Priority email support",
      ],
      popular: true,
      ctaLabel: "Upgrade to Growth",
    },
    {
      id: "scale",
      name: "Scale",
      description: "For companies rolling out a marketing design system across multiple brands.",
      monthly: 99,
      yearly: 990,
      features: [
        "Everything in Growth",
        "Quarterly design audits",
        "Dedicated solution engineer",
        "Slack support for your team",
      ],
      ctaLabel: "Talk to sales",
      ctaHref: "contact.html",
    },
  ];

  pricingSection.appendChild(
    createPricingTable(plans, {
      heading: "Scale features as your product grows",
      subheading: "Simple pricing that keeps engineering velocity high without compromising craft.",
      defaultTerm: "monthly",
    }),
  );
  fragment.appendChild(pricingSection);

  const cta = createCallToAction({
    heading: "Ready to ship a polished homepage this week?",
    description:
      "Plug these framework-free components into your build pipeline and deliver experiences customers love.",
    primaryAction: {
      label: "Download the component kit",
      href: "about.html",
      icon: "⬇️",
    },
    secondaryAction: {
      label: "Schedule a walkthrough",
      href: "contact.html",
      icon: "🤝",
    },
  });
  fragment.appendChild(cta);

  container.replaceChildren(fragment);

  initButtons(container);
  initFeatureGrids(container);
  initTestimonialCarousels(container);
  initPricingTables(container);
}

function renderAbout(container: HTMLElement): void {
  const fragment = document.createDocumentFragment();

  const section = document.createElement("section");
  section.className = "page-section";

  const card = document.createElement("article");
  card.className = "info-card";

  const heading = document.createElement("h1");
  heading.className = "info-card__title";
  heading.textContent = "A modern foundation for marketing UI";

  const intro = document.createElement("p");
  intro.className = "info-card__body";
  intro.textContent =
    "This toolkit was born from helping product teams ship marketing sites that feel tailored, fast, and brand-consistent without relying on frameworks.";

  const detail = document.createElement("p");
  detail.className = "info-card__body";
  detail.textContent =
    "Design tokens map straight into SCSS utilities, while TypeScript modules supply the behaviour you need—no dependencies, no runtime surprises.";

  card.append(heading, intro, detail);

  const stats: Stat[] = [
    { value: "120+", label: "Tokenized style primitives" },
    { value: "15", label: "Interactive UI components" },
    { value: "98%", label: "Faster time to market reported" },
  ];

  const statGrid = document.createElement("div");
  statGrid.className = "stat-grid";

  stats.forEach((stat) => {
    const statCard = document.createElement("div");
    statCard.className = "stat-card";

    const value = document.createElement("p");
    value.className = "stat-card__value";
    value.textContent = stat.value;

    const label = document.createElement("span");
    label.className = "stat-card__label";
    label.textContent = stat.label;

    statCard.append(value, label);
    statGrid.appendChild(statCard);
  });

  section.append(card, statGrid);
  fragment.appendChild(section);

  const cta = createCallToAction({
    heading: "Need a tailored component?",
    description: "We collaborate with teams to design bespoke, token-driven experiences.",
    primaryAction: {
      label: "Request a design audit",
      href: "contact.html",
      icon: "🛠️",
    },
    secondaryAction: {
      label: "Browse the component list",
      href: "index.html#components",
    },
  });

  fragment.appendChild(cta);

  container.replaceChildren(fragment);
  initButtons(container);
}

function createFormField(
  name: string,
  label: string,
  options: { type?: string; placeholder?: string; multiline?: boolean; required?: boolean; span?: boolean } = {},
): HTMLElement {
  const field = document.createElement("div");
  field.className = options.span ? "form-field form-field--span2" : "form-field";

  const labelElement = document.createElement("label");
  labelElement.setAttribute("for", name);
  labelElement.textContent = label;

  let control: HTMLInputElement | HTMLTextAreaElement;

  if (options.multiline) {
    const textarea = document.createElement("textarea");
    textarea.id = name;
    textarea.name = name;
    textarea.rows = 4;
    textarea.placeholder = options.placeholder ?? "";
    textarea.required = options.required ?? false;
    control = textarea;
  } else {
    const input = document.createElement("input");
    input.id = name;
    input.name = name;
    input.type = options.type ?? "text";
    input.placeholder = options.placeholder ?? "";
    input.required = options.required ?? false;
    control = input;
  }

  field.append(labelElement, control);
  return field;
}

function renderContact(container: HTMLElement): void {
  const fragment = document.createDocumentFragment();

  const section = document.createElement("section");
  section.className = "page-section";

  const card = document.createElement("section");
  card.className = "form-card";

  const heading = document.createElement("h1");
  heading.textContent = "Let's build something remarkable";

  const copy = document.createElement("p");
  copy.textContent =
    "Share a few details about your project and we'll respond within one business day.";

  const form = document.createElement("form");
  form.noValidate = true;

  const grid = document.createElement("div");
  grid.className = "form-grid";

  grid.append(
    createFormField("name", "Full name", {
      placeholder: "Alex Johnson",
      required: true,
    }),
    createFormField("email", "Work email", {
      type: "email",
      placeholder: "you@company.com",
      required: true,
    }),
    createFormField("company", "Company", {
      placeholder: "Northern Peak",
    }),
    createFormField("timeline", "Timeline", {
      placeholder: "Next 4-6 weeks",
    }),
    createFormField("message", "Project details", {
      placeholder: "Tell us about your goals, inspiration, and constraints",
      multiline: true,
      required: true,
      span: true,
    }),
  );

  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("aria-live", "polite");
  status.hidden = true;

  const actions = document.createElement("div");
  actions.className = "form-actions";

  const submit = createButton({
    label: "Send message",
    variant: "primary",
  });

  actions.appendChild(submit);

  form.append(grid, actions, status);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.hidden = false;
    status.classList.add("form-status--success");
    status.textContent = "Thanks! We'll be in touch shortly.";
  });

  card.append(heading, copy, form);
  section.appendChild(card);
  fragment.appendChild(section);

  container.replaceChildren(fragment);
  initButtons(container);
}
