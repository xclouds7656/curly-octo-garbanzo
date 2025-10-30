import styles from "./feature-card.module.scss";

type FeatureId = string;

export interface FeatureCardContent {
  /**
   * Unique identifier used to manage interactive highlighting.
   */
  id: FeatureId;
  /**
   * Optional icon displayed inside the card badge. Emojis work great here.
   */
  icon?: string;
  /**
   * Short, descriptive title for the feature.
   */
  title: string;
  /**
   * Supporting copy that elaborates on the value proposition.
   */
  description: string;
  /**
   * Optional link destination for the "Learn more" anchor.
   */
  href?: string;
  /**
   * Custom label for the optional link.
   */
  linkLabel?: string;
}

export interface FeatureGridOptions {
  /**
   * Feature id that should be highlighted by default.
   */
  defaultActiveId?: FeatureId;
}

function createCardTitle(feature: FeatureCardContent): HTMLHeadingElement {
  const heading = document.createElement("h3");
  heading.className = styles.title;
  heading.textContent = feature.title;
  return heading;
}

function createCardBody(feature: FeatureCardContent): HTMLParagraphElement {
  const paragraph = document.createElement("p");
  paragraph.className = styles.body;
  paragraph.textContent = feature.description;
  return paragraph;
}

function createCardLink(feature: FeatureCardContent): HTMLAnchorElement | null {
  if (!feature.href) {
    return null;
  }

  const anchor = document.createElement("a");
  anchor.className = styles.link;
  anchor.href = feature.href;
  anchor.textContent = feature.linkLabel ?? "Learn more";
  anchor.setAttribute("aria-label", `${feature.title} – ${anchor.textContent}`);
  anchor.dataset.component = "feature-card-link";
  return anchor;
}

function createIcon(feature: FeatureCardContent): HTMLSpanElement | null {
  if (!feature.icon) {
    return null;
  }

  const badge = document.createElement("span");
  badge.className = styles.icon;
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = feature.icon;
  return badge;
}

/**
 * Creates a feature card element that is fully styled via the design tokens.
 */
export function createFeatureCard(feature: FeatureCardContent): HTMLElement {
  const card = document.createElement("article");
  card.className = styles.card;
  card.tabIndex = 0;
  card.dataset.featureId = feature.id;

  const icon = createIcon(feature);
  if (icon) {
    card.appendChild(icon);
  }

  card.appendChild(createCardTitle(feature));
  card.appendChild(createCardBody(feature));

  const link = createCardLink(feature);
  if (link) {
    card.appendChild(link);
  }

  return card;
}

/**
 * Convenience helper that builds a complete feature grid and wires up
 * the highlighting behaviour. Remember to call {@link initFeatureGrids}
 * after inserting the grid into the DOM.
 */
export function createFeatureGrid(
  features: FeatureCardContent[],
  options: FeatureGridOptions = {},
): HTMLElement {
  const grid = document.createElement("div");
  grid.className = styles.grid;
  grid.dataset.component = "feature-grid";

  features.forEach((feature) => {
    grid.appendChild(createFeatureCard(feature));
  });

  if (options.defaultActiveId) {
    grid.dataset.defaultFeature = options.defaultActiveId;
  }

  return grid;
}

function setActiveCard(cards: HTMLElement[], activeId: FeatureId) {
  cards.forEach((card) => {
    const isActive = card.dataset.featureId === activeId;
    card.classList.toggle(styles.cardActive, isActive);
    card.setAttribute("data-active", String(isActive));
  });
}

/**
 * Applies interactive highlighting to feature grids. Card focus or hover will
 * mark the card as active, giving visual feedback for keyboard and pointer users.
 *
 * Data attributes on the `.grid` container:
 * - `data-default-feature`: optional feature id to highlight when the user is not interacting
 */
export function initFeatureGrids(root: ParentNode = document): void {
  const grids = root.querySelectorAll<HTMLElement>('[data-component="feature-grid"]');

  grids.forEach((grid) => {
    const cards = Array.from(
      grid.querySelectorAll<HTMLElement>('[data-feature-id]'),
    );

    if (cards.length === 0) {
      return;
    }

    const defaultId =
      grid.dataset.defaultFeature ?? cards[0].dataset.featureId ?? "";

    setActiveCard(cards, defaultId);

    cards.forEach((card) => {
      card.addEventListener("pointerenter", () => {
        if (card.dataset.featureId) {
          setActiveCard(cards, card.dataset.featureId);
        }
      });

      card.addEventListener("focus", () => {
        if (card.dataset.featureId) {
          setActiveCard(cards, card.dataset.featureId);
        }
      });
    });

    grid.addEventListener("pointerleave", () => setActiveCard(cards, defaultId));
    grid.addEventListener("focusout", (event) => {
      if (!grid.contains(event.relatedTarget as Node)) {
        setActiveCard(cards, defaultId);
      }
    });
  });
}
