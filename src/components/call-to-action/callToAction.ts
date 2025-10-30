import styles from "./call-to-action.module.scss";
import { createButton } from "../button/button";
import type { ButtonOptions } from "../button/button";

export interface CallToActionOptions {
  heading: string;
  description?: string;
  primaryAction: ButtonOptions;
  secondaryAction?: ButtonOptions;
}

/**
 * Builds a high-impact call-to-action banner, typically used near the bottom of
 * a marketing page. Buttons are rendered using the shared button component to
 * guarantee consistency with the design tokens.
 */
export function createCallToAction(options: CallToActionOptions): HTMLElement {
  const container = document.createElement("section");
  container.className = styles.container;
  container.dataset.component = "call-to-action";

  const stack = document.createElement("div");
  stack.className = styles.stack;

  const heading = document.createElement("h2");
  heading.className = styles.headline;
  heading.textContent = options.heading;

  stack.appendChild(heading);

  if (options.description) {
    const description = document.createElement("p");
    description.className = styles.description;
    description.textContent = options.description;
    stack.appendChild(description);
  }

  const actions = document.createElement("div");
  actions.className = styles.actions;

  const primaryButton = createButton({
    ...options.primaryAction,
    variant: options.primaryAction.variant ?? "primary",
    size: options.primaryAction.size ?? "lg",
  });
  actions.appendChild(primaryButton);

  if (options.secondaryAction) {
    const secondaryButton = createButton({
      ...options.secondaryAction,
      variant: options.secondaryAction.variant ?? "ghost",
    });
    actions.appendChild(secondaryButton);
  }

  stack.appendChild(actions);
  container.appendChild(stack);

  return container;
}
