import styles from "./hero.module.scss";
import { createButton } from "../button/button";
import type { ButtonOptions } from "../button/button";

export interface HeroVisual {
  title: string;
  description: string;
}

export interface HeroOptions {
  eyebrow?: string;
  title: string;
  description: string;
  primaryAction: ButtonOptions;
  secondaryAction?: ButtonOptions;
  visual?: HeroVisual;
}

/**
 * Generates a hero section that combines bold messaging with primary actions.
 * The hero blends typography tokens with the shared button component.
 */
export function createHeroSection(options: HeroOptions): HTMLElement {
  const container = document.createElement("section");
  container.className = styles.container;
  container.dataset.component = "hero";

  const content = document.createElement("div");
  content.className = styles.content;

  if (options.eyebrow) {
    const eyebrow = document.createElement("p");
    eyebrow.className = styles.eyebrow;
    eyebrow.textContent = options.eyebrow;
    content.appendChild(eyebrow);
  }

  const heading = document.createElement("h1");
  heading.className = styles.headline;
  heading.textContent = options.title;
  content.appendChild(heading);

  const description = document.createElement("p");
  description.className = styles.copy;
  description.textContent = options.description;
  content.appendChild(description);

  const actions = document.createElement("div");
  actions.className = styles.actions;

  const primaryButton = createButton({
    ...options.primaryAction,
    variant: options.primaryAction.variant ?? "primary",
    size: options.primaryAction.size ?? "lg",
  });
  actions.appendChild(primaryButton);

  if (options.secondaryAction) {
    const secondary = createButton({
      ...options.secondaryAction,
      variant: options.secondaryAction.variant ?? "ghost",
    });
    actions.appendChild(secondary);
  }

  content.appendChild(actions);

  container.appendChild(content);

  const visual = document.createElement("aside");
  visual.className = styles.visual;

  const visualContent = document.createElement("div");
  visualContent.className = styles.visualContent;

  const visualHeading = document.createElement("h3");
  visualHeading.className = styles.visualHeading;
  visualHeading.textContent = options.visual?.title ?? "Design tokens";

  const visualCopy = document.createElement("p");
  visualCopy.className = styles.visualCopy;
  visualCopy.textContent =
    options.visual?.description ??
    "Tokens, utilities, and UI components working together in a single system.";

  visualContent.append(visualHeading, visualCopy);
  visual.appendChild(visualContent);

  container.appendChild(visual);

  return container;
}
