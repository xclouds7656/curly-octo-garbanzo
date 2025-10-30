import styles from "./testimonial-carousel.module.scss";
import { createButton } from "../button/button";

type CarouselElement = HTMLElement & { dataset: DOMStringMap };

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface CarouselOptions {
  /** Whether the carousel should automatically rotate between testimonials. */
  autoRotate?: boolean;
  /** Interval in milliseconds used for auto rotation. */
  interval?: number;
  /** Optional starting slide index. Defaults to 0. */
  startIndex?: number;
}

interface NormalizedOptions {
  autoRotate: boolean;
  interval: number;
  startIndex: number;
}

interface CarouselContext {
  root: CarouselElement;
  slides: HTMLElement[];
  dots: HTMLButtonElement[];
  prevButton: HTMLButtonElement | null;
  nextButton: HTMLButtonElement | null;
  options: NormalizedOptions;
  timer: number | null;
  index: number;
}

const contexts = new WeakMap<HTMLElement, CarouselContext>();
const DEFAULT_INTERVAL = 7000;

function normalizeOptions(
  element: CarouselElement,
  options: CarouselOptions = {},
): NormalizedOptions {
  const intervalFromDataset = Number(element.dataset.interval);

  return {
    autoRotate:
      options.autoRotate ?? element.dataset.autoRotate !== "false",
    interval: options.interval ?? (Number.isFinite(intervalFromDataset)
      ? intervalFromDataset
      : DEFAULT_INTERVAL),
    startIndex: Math.max(
      0,
      options.startIndex ?? Number(element.dataset.startIndex ?? 0),
    ),
  };
}

function getSlides(element: CarouselElement): HTMLElement[] {
  return Array.from(
    element.querySelectorAll<HTMLElement>('[data-role="testimonial-slide"]'),
  );
}

function getDots(element: CarouselElement): HTMLButtonElement[] {
  return Array.from(
    element.querySelectorAll<HTMLButtonElement>('[data-role="testimonial-dot"]'),
  );
}

function updateActiveState(context: CarouselContext, nextIndex: number) {
  const { slides, dots } = context;
  const total = slides.length;
  const targetIndex = ((nextIndex % total) + total) % total;

  context.index = targetIndex;

  slides.forEach((slide, index) => {
    slide.classList.toggle(styles.slideActive, index === targetIndex);
    slide.setAttribute("aria-hidden", String(index !== targetIndex));
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle(styles.dotActive, index === targetIndex);
    dot.setAttribute("aria-current", index === targetIndex ? "step" : "false");
  });

  context.root.dataset.activeIndex = String(targetIndex);
}

function startAutoRotate(context: CarouselContext) {
  if (!context.options.autoRotate || context.options.interval <= 0) {
    return;
  }

  stopAutoRotate(context);

  context.timer = window.setInterval(() => {
    updateActiveState(context, context.index + 1);
  }, context.options.interval);
}

function stopAutoRotate(context: CarouselContext) {
  if (context.timer != null) {
    window.clearInterval(context.timer);
    context.timer = null;
  }
}

function bindControls(context: CarouselContext) {
  const { prevButton, nextButton, dots } = context;

  prevButton?.addEventListener("click", () => {
    updateActiveState(context, context.index - 1);
    startAutoRotate(context);
  });

  nextButton?.addEventListener("click", () => {
    updateActiveState(context, context.index + 1);
    startAutoRotate(context);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      updateActiveState(context, index);
      startAutoRotate(context);
    });
  });

  context.root.addEventListener("mouseenter", () => stopAutoRotate(context));
  context.root.addEventListener("mouseleave", () => startAutoRotate(context));
  context.root.addEventListener("focusin", () => stopAutoRotate(context));
  context.root.addEventListener("focusout", (event) => {
    if (!context.root.contains(event.relatedTarget as Node)) {
      startAutoRotate(context);
    }
  });
}

function ensureContext(root: CarouselElement): CarouselContext | null {
  if (contexts.has(root)) {
    return contexts.get(root) ?? null;
  }

  const slides = getSlides(root);
  if (slides.length === 0) {
    return null;
  }

  const dots = getDots(root);
  const prevButton = root.querySelector<HTMLButtonElement>(
    '[data-role="testimonial-prev"]',
  );
  const nextButton = root.querySelector<HTMLButtonElement>(
    '[data-role="testimonial-next"]',
  );

  const options = normalizeOptions(root);

  const context: CarouselContext = {
    root,
    slides,
    dots,
    prevButton,
    nextButton,
    options,
    timer: null,
    index: 0,
  };

  contexts.set(root, context);
  bindControls(context);

  updateActiveState(context, options.startIndex);
  startAutoRotate(context);

  return context;
}

/**
 * Turns existing markup into an interactive testimonial carousel. Markup must
 * contain children annotated with the following data attributes:
 * - `data-role="testimonial-slide"`
 * - `data-role="testimonial-prev"`
 * - `data-role="testimonial-next"`
 * - `data-role="testimonial-dot"`
 *
 * Additional configuration via data attributes on the root element:
 * - `data-auto-rotate="false"` to disable automatic rotation
 * - `data-interval="6000"` to override the rotation interval
 * - `data-start-index="1"` to set the initial slide
 */
export function initTestimonialCarousels(
  root: ParentNode = document,
): void {
  const carousels = root.querySelectorAll<CarouselElement>(
    '[data-component="testimonial-carousel"]',
  );

  carousels.forEach((carousel) => {
    const options = normalizeOptions(carousel);
    carousel.dataset.autoRotate = String(options.autoRotate);
    carousel.dataset.interval = String(options.interval);
    carousel.dataset.startIndex = String(options.startIndex);
    ensureContext(carousel);
  });
}

function createSlide(testimonial: Testimonial): HTMLElement {
  const figure = document.createElement("figure");
  figure.className = styles.slide;
  figure.dataset.role = "testimonial-slide";

  const quote = document.createElement("blockquote");
  quote.className = styles.quote;
  quote.textContent = `“${testimonial.quote}”`;

  const meta = document.createElement("figcaption");
  meta.className = styles.meta;

  const person = document.createElement("span");
  person.className = styles.person;
  person.textContent = testimonial.name;

  const role = document.createElement("span");
  role.className = styles.role;
  role.textContent = testimonial.role;

  meta.append(person, role);
  figure.append(quote, meta);

  return figure;
}

function createControls(totalSlides: number): {
  controls: HTMLElement;
  dots: HTMLButtonElement[];
  prev: HTMLButtonElement;
  next: HTMLButtonElement;
} {
  const controls = document.createElement("div");
  controls.className = styles.controls;

  const buttonGroup = document.createElement("div");
  buttonGroup.className = styles.buttonGroup;

  const prev = createButton({
    label: "Previous",
    variant: "ghost",
    size: "sm",
    icon: "←",
  }) as HTMLButtonElement;
  prev.dataset.role = "testimonial-prev";
  prev.setAttribute("aria-label", "Show previous testimonial");

  const next = createButton({
    label: "Next",
    variant: "ghost",
    size: "sm",
    icon: "→",
  }) as HTMLButtonElement;
  next.dataset.role = "testimonial-next";
  next.setAttribute("aria-label", "Show next testimonial");

  buttonGroup.append(prev, next);

  const dotGroup = document.createElement("div");
  dotGroup.className = styles.dotGroup;

  const dots: HTMLButtonElement[] = [];
  for (let index = 0; index < totalSlides; index += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = styles.dot;
    dot.dataset.role = "testimonial-dot";
    dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`);
    dots.push(dot);
    dotGroup.append(dot);
  }

  controls.append(buttonGroup, dotGroup);

  return { controls, dots, prev, next };
}

/**
 * Factory helper that produces a fully wired carousel element. Consumers should
 * append the returned element to the DOM and optionally call
 * {@link initTestimonialCarousels} if additional carousels exist in static markup.
 */
export function createTestimonialCarousel(
  testimonials: Testimonial[],
  options: CarouselOptions = {},
): HTMLElement {
  const root = document.createElement("section");
  root.className = styles.carousel;
  root.dataset.component = "testimonial-carousel";

  if (testimonials.length === 0) {
    return root;
  }

  const viewport = document.createElement("div");
  viewport.className = styles.viewport;

  const slides = testimonials.map(createSlide);
  slides.forEach((slide) => viewport.appendChild(slide));

  const { controls } = createControls(slides.length);

  root.append(viewport, controls);

  root.dataset.autoRotate = String(options.autoRotate ?? true);
  root.dataset.interval = String(options.interval ?? DEFAULT_INTERVAL);
  root.dataset.startIndex = String(options.startIndex ?? 0);

  ensureContext(root);

  return root;
}
