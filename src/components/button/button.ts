import styles from "./button.module.scss";
import { classNames } from "../../utils/classNames";

type ButtonElement = HTMLButtonElement | HTMLAnchorElement;

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonOptions {
  /**
   * Visible text content for the button.
   */
  label: string;
  /**
   * Visual style of the button powered by design tokens.
   * @default "primary"
   */
  variant?: ButtonVariant;
  /**
   * Size modifier controlling padding and typography scale.
   * @default "md"
   */
  size?: ButtonSize;
  /**
   * Optional href turns the button into an anchor element.
   */
  href?: string;
  /**
   * Optional icon (emoji or character) rendered before the label.
   */
  icon?: string;
  /**
   * Expands the button to fill the available width when true.
   */
  fullWidth?: boolean;
  /**
   * Enables toggle behaviour when true. Clicking the button will toggle
   * the `aria-pressed` attribute and pressed state classes.
   */
  toggle?: boolean;
  /**
   * Sets the initial toggle state when `toggle` is true.
   * @default false
   */
  pressed?: boolean;
  /**
   * Optional id attribute to aid automated testing or anchoring.
   */
  id?: string;
}

interface NormalizedOptions {
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth: boolean;
  toggle: boolean;
  pressed: boolean;
}

const VARIANT_KEYS: ButtonVariant[] = ["primary", "secondary", "ghost"];
const SIZE_KEYS: Array<ButtonSize | "fullWidth"> = ["sm", "md", "lg", "fullWidth"];

function normalizeOptions(options: ButtonOptions): NormalizedOptions {
  return {
    variant: options.variant ?? "primary",
    size: options.size ?? "md",
    fullWidth: options.fullWidth ?? false,
    toggle: options.toggle ?? false,
    pressed: options.pressed ?? false,
  };
}

function applyButtonClasses(element: HTMLElement, options: NormalizedOptions) {
  const removableClasses = [
    styles.button,
    ...VARIANT_KEYS.map((variant) => styles[`button--${variant}`]),
    ...SIZE_KEYS.map((size) => styles[`button--${size}`]).filter(Boolean),
  ];

  element.classList.remove(...removableClasses);

  const className = classNames(
    styles.button,
    styles[`button--${options.variant}`],
    styles[`button--${options.size}`],
    options.fullWidth ? styles["button--fullWidth"] : undefined,
  );

  element.classList.add(...className.split(" ").filter(Boolean));
}

function applyToggleState(element: ButtonElement, isPressed: boolean) {
  if (!element.dataset.behavior || element.dataset.behavior !== "toggle") {
    return;
  }

  element.classList.toggle("is-pressed", isPressed);
  element.setAttribute("aria-pressed", String(isPressed));
  element.dataset.pressed = String(isPressed);
}

function enableToggleBehaviour(element: ButtonElement) {
  if (element.dataset.behavior !== "toggle") {
    return;
  }

  if (element.dataset.toggleBound === "true") {
    return;
  }

  element.dataset.toggleBound = "true";

  element.addEventListener("click", () => {
    const nextState = element.dataset.pressed !== "true";
    applyToggleState(element, nextState);
  });
}

function configureElement(element: ButtonElement, options: NormalizedOptions) {
  applyButtonClasses(element, options);

  if (options.toggle) {
    element.dataset.behavior = "toggle";
    element.setAttribute("aria-pressed", String(options.pressed));
    applyToggleState(element, options.pressed);
    enableToggleBehaviour(element);
  } else {
    element.classList.remove("is-pressed");
    element.removeAttribute("aria-pressed");
    delete element.dataset.behavior;
    delete element.dataset.pressed;
    delete element.dataset.toggleBound;
  }
}

/**
 * Programmatically creates a button element that adheres to the shared design tokens.
 */
export function createButton(options: ButtonOptions): ButtonElement {
  const normalized = normalizeOptions(options);
  const element: ButtonElement = options.href
    ? document.createElement("a")
    : document.createElement("button");

  element.textContent = options.label;

  if (options.href) {
    (element as HTMLAnchorElement).href = options.href;
    element.setAttribute("role", "button");
  }

  if (!options.href) {
    (element as HTMLButtonElement).type = "button";
  }

  if (options.id) {
    element.id = options.id;
  }

  if (options.icon) {
    const icon = document.createElement("span");
    icon.className = styles.buttonIcon;
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = options.icon;
    element.prepend(icon);
  }

  configureElement(element, normalized);

  element.dataset.component = "ui-button";
  element.dataset.variant = normalized.variant;
  element.dataset.size = normalized.size;
  element.dataset.fullWidth = String(normalized.fullWidth);

  return element;
}

/**
 * Enhances existing markup that declares `data-component="ui-button"` with the
 * design system classes and optional toggle behaviour.
 *
 * Accepted data attributes:
 * - `data-variant`: "primary" | "secondary" | "ghost"
 * - `data-size`: "sm" | "md" | "lg"
 * - `data-full-width`: "true" | "false"
 * - `data-behavior="toggle"`: enables pressed state toggling
 * - `data-pressed`: initial pressed state when in toggle mode
 */
export function initButtons(root: ParentNode = document): void {
  const candidates = root.querySelectorAll<ButtonElement>(
    '[data-component="ui-button"]',
  );

  candidates.forEach((element) => {
    const normalized = normalizeOptions({
      variant: element.dataset.variant as ButtonVariant | undefined,
      size: element.dataset.size as ButtonSize | undefined,
      fullWidth: element.dataset.fullWidth === "true",
      toggle: element.dataset.behavior === "toggle",
      pressed: element.dataset.pressed === "true",
    });

    configureElement(element, normalized);
    enableToggleBehaviour(element);
  });
}
