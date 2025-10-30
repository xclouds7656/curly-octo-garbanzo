# Styles Architecture

This directory contains the global styling foundation for the project. It is organised into tokens, mixins, base layers, and utilities to keep concerns modular and reusable.

## Directory structure

- `tokens/` – Design tokens exposed as CSS custom properties and SCSS maps (colors, typography, spacing, radii, shadows, breakpoints, and theme values).
- `mixins/` – Reusable SCSS helpers that consume the tokens (spacing helpers, typography mixins, breakpoint utilities, layout primitives).
- `base/` – Global reset, theming, and typography layers that apply foundational styles to the document.
- `utilities/` – Generated utility classes for spacing, layout, and typography scales.
- `main.scss` – Entry point that wires tokens, base layers, and utilities together. Imported fonts are declared at the top-level.

## Design tokens

Tokens are defined as SCSS maps in `tokens/_maps.scss` and exported as CSS custom properties via `tokens/_properties.scss`. They cover:

- **Color palette** with semantic light and dark theme mappings exposed as `--theme-*` variables.
- **Typography scale** including size, line-height, weight, and tracking for each step.
- **Spacing scale** (`--space-*`) from `3xs` to `4xl`.
- **Radii**, **shadows**, and **breakpoints** for layout and component composition.

Consumers can either use the CSS variables (e.g. `var(--theme-text-primary)`) or the SCSS maps (e.g. `tokens.$spacing-scale`) for programmatic access.

## Utilities and mixins

Spacing, layout, and typography utilities are generated from the token scales:

- Margin, padding, and gap classes such as `.u-m-md`, `.u-px-sm`, `.u-gap-lg`.
- Flex and grid helpers including `.u-flex`, `.u-flex-center`, `.u-grid`, `.u-grid-cols-3`, and stack helpers (e.g. `.u-stack-sm`).
- Typography helpers for font families, weights, alignments, and scale-based sizes (e.g. `.u-text-lg`, `.u-font-mono`).
- Visual helpers for radii, shadows, and theme-aware colors (e.g. `.u-radius-md`, `.u-shadow-lg`, `.u-bg-surface`).

Mixins mirror these capabilities for component styles:

- `spacing.space($token)` and `spacing.apply-space($property, $token)`.
- `typography.apply-type($scale)` for applying font size, line-height, weight, and tracking.
- `layout.flex-center($direction, $gap)` and `layout.tiles($min, $gap)` for composing complex layouts.
- `breakpoints.respond-to($name, $direction)` for encapsulated media queries.

## Theming

`base/_root.scss` registers light and dark themes. By default, light mode is applied to `:root`; attaching `data-theme="dark"` to any element will switch the custom properties to the dark theme tokens, updating the UI automatically.

## Usage

Import `src/main.scss` (or `src/styles/main.scss`) in the application bootstrap to apply the global styles. The font families declared in `main.scss` provide graceful fallbacks for environments where the primary web fonts are unavailable.
