import styles from "./pricing.module.scss";
import { createButton } from "../button/button";
import type { ButtonVariant } from "../button/button";

export type BillingTerm = "monthly" | "yearly";

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  currency?: string;
  features: string[];
  popular?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface PricingTableOptions {
  heading?: string;
  subheading?: string;
  defaultTerm?: BillingTerm;
}

function formatCurrency(value: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

function createFeatureItem(feature: string): HTMLLIElement {
  const item = document.createElement("li");
  item.className = styles.featureItem;

  const icon = document.createElement("span");
  icon.className = styles.featureIcon;
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "✓";

  const text = document.createElement("span");
  text.textContent = feature;

  item.append(icon, text);
  return item;
}

function createFeatureList(features: string[]): HTMLUListElement {
  const list = document.createElement("ul");
  list.className = styles.featureList;
  features.forEach((feature) => list.appendChild(createFeatureItem(feature)));
  return list;
}

function createPriceBlock(): {
  wrapper: HTMLElement;
  amount: HTMLElement;
  term: HTMLElement;
  note: HTMLParagraphElement;
} {
  const wrapper = document.createElement("div");
  wrapper.className = styles.price;

  const amount = document.createElement("span");
  amount.className = styles.priceValue;
  amount.dataset.role = "pricing-amount";

  const term = document.createElement("span");
  term.className = styles.priceTerm;
  term.dataset.role = "pricing-term";

  wrapper.append(amount, term);

  const note = document.createElement("p");
  note.className = styles.priceNote;
  note.dataset.role = "pricing-note";

  return { wrapper, amount, term, note };
}

function applyPricingTerm(card: HTMLElement, term: BillingTerm) {
  const currency = card.dataset.currency ?? "USD";
  const monthly = Number(card.dataset.monthly ?? 0);
  const yearly = Number(card.dataset.yearly ?? 0);

  const amountEl = card.querySelector<HTMLElement>('[data-role="pricing-amount"]');
  const termEl = card.querySelector<HTMLElement>('[data-role="pricing-term"]');
  const noteEl = card.querySelector<HTMLParagraphElement>('[data-role="pricing-note"]');

  if (!amountEl || !termEl) {
    return;
  }

  if (term === "monthly") {
    amountEl.textContent = formatCurrency(monthly, currency);
    termEl.textContent = "/month";
    if (noteEl) {
      noteEl.textContent = "Billed monthly. Cancel anytime.";
    }
  } else {
    amountEl.textContent = formatCurrency(yearly, currency);
    termEl.textContent = "/year";
    if (noteEl) {
      const savings = Math.max(0, monthly * 12 - yearly);
      noteEl.textContent =
        savings > 0
          ? `Save ${formatCurrency(savings, currency)} per year compared to monthly billing.`
          : "Billed annually.";
    }
  }
}

function createPricingCard(plan: PricingPlan): HTMLElement {
  const card = document.createElement("article");
  card.className = styles.card;
  card.dataset.pricingCard = plan.id;
  card.dataset.currency = plan.currency ?? "USD";
  card.dataset.monthly = String(plan.monthly);
  card.dataset.yearly = String(plan.yearly);

  if (plan.popular) {
    card.classList.add(styles.cardPopular);
    const badge = document.createElement("span");
    badge.className = styles.badge;
    badge.textContent = "Most popular";
    card.appendChild(badge);
  }

  const name = document.createElement("h3");
  name.className = styles.planName;
  name.textContent = plan.name;

  const description = document.createElement("p");
  description.className = styles.planDescription;
  description.textContent = plan.description;

  const { wrapper, note } = createPriceBlock();

  const featureList = createFeatureList(plan.features);

  const actions = document.createElement("div");
  actions.className = styles.actions;

  const cta = createButton({
    label: plan.ctaLabel ?? "Choose plan",
    variant: (plan.popular ? "primary" : "secondary") as ButtonVariant,
    fullWidth: true,
    href: plan.ctaHref,
  });

  actions.append(cta);

  card.append(name, description, wrapper, note, featureList, actions);

  // Apply default term (will be updated later by the table initialiser)
  applyPricingTerm(card, "monthly");

  return card;
}

function setActiveTerm(section: HTMLElement, term: BillingTerm) {
  section.dataset.activeTerm = term;

  const cards = section.querySelectorAll<HTMLElement>('[data-pricing-card]');
  cards.forEach((card) => applyPricingTerm(card, term));

  const toggles = section.querySelectorAll<HTMLButtonElement>(
    '[data-role="pricing-toggle"]',
  );

  toggles.forEach((toggle) => {
    const isActive = toggle.dataset.term === term;
    toggle.classList.toggle(styles.toggleActive, isActive);
    toggle.setAttribute("aria-pressed", String(isActive));
  });
}

function bindPricingTable(section: HTMLElement) {
  if (section.dataset.pricingBound === "true") {
    return;
  }

  const toggles = section.querySelectorAll<HTMLButtonElement>(
    '[data-role="pricing-toggle"]',
  );

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const nextTerm = (toggle.dataset.term as BillingTerm) ?? "monthly";
      setActiveTerm(section, nextTerm);
    });
  });

  section.dataset.pricingBound = "true";
}

function buildToggleGroup(section: HTMLElement): HTMLElement {
  const group = document.createElement("div");
  group.className = styles.toggleGroup;

  (
    [
      ["monthly", "Monthly"],
      ["yearly", "Yearly"],
    ] as Array<[BillingTerm, string]>
  ).forEach(([term, label]) => {
    const button = createButton({
      label,
      variant: "ghost",
      size: "sm",
    }) as HTMLButtonElement;
    button.dataset.role = "pricing-toggle";
    button.dataset.term = term;
    button.setAttribute("aria-pressed", "false");
    group.appendChild(button);
  });

  section.appendChild(group);
  return group;
}

function createHeader(options: PricingTableOptions): HTMLElement | null {
  if (!options.heading && !options.subheading) {
    return null;
  }

  const header = document.createElement("header");
  header.className = styles.header;

  if (options.heading) {
    const title = document.createElement("h2");
    title.textContent = options.heading;
    header.appendChild(title);
  }

  if (options.subheading) {
    const copy = document.createElement("p");
    copy.textContent = options.subheading;
    header.appendChild(copy);
  }

  return header;
}

/**
 * Creates a pricing table element with a built-in billing term toggle. Call
 * {@link initPricingTables} after inserting the element into the DOM if your
 * page contains pricing tables rendered from server-side markup.
 */
export function createPricingTable(
  plans: PricingPlan[],
  options: PricingTableOptions = {},
): HTMLElement {
  const section = document.createElement("section");
  section.className = styles.section;
  section.dataset.component = "pricing-table";

  const header = createHeader(options);
  if (header) {
    section.appendChild(header);
  }

  const toggleGroup = buildToggleGroup(section);
  toggleGroup.dataset.component = "pricing-toggle-group";

  const grid = document.createElement("div");
  grid.className = styles.cardGrid;

  plans.forEach((plan) => {
    const card = createPricingCard(plan);
    grid.appendChild(card);
  });

  section.appendChild(grid);

  const initialTerm = options.defaultTerm ?? "monthly";
  section.dataset.activeTerm = initialTerm;

  bindPricingTable(section);
  setActiveTerm(section, initialTerm);

  return section;
}

/**
 * Enhances pricing tables created in static markup. The element should declare
 * `data-component="pricing-table"` and contain toggle buttons that carry the
 * `data-role="pricing-toggle"` attribute.
 */
export function initPricingTables(root: ParentNode = document): void {
  const tables = root.querySelectorAll<HTMLElement>('[data-component="pricing-table"]');

  tables.forEach((table) => {
    const term = (table.dataset.activeTerm as BillingTerm) ?? "monthly";
    bindPricingTable(table);
    setActiveTerm(table, term === "yearly" ? "yearly" : "monthly");
  });
}
