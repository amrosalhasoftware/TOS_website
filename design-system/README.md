Design system — The Other Side

Purpose

Provide a lightweight, reusable design system focusing on brand identity, accessibility, and responsive behavior for the Angular front end.

Tokens

- Colors: primary (#d83a00 - deep warm red), accent (#ffd966 - golden), neutral dark (#222222), neutral light (#fafafa)
- Typography: Inter for UI, Georgia/serif for headings if needed. Scales: base 16px, scale 1.125.
- Spacing: 4px base, scale x1..x6.

Components (high-level)
- Header (responsive nav, logo, order button)
- Hero (headline, subhead, CTAs)
- Card (image, title, description, CTA)
- LocationList & Map (responsive grid/list toggle)
- Footer

Accessibility
- WCAG AA contrast.
- Focus outlines and skip links.
- Semantic HTML, aria attributes for nav, dialogs, and search.

Responsive strategy
- Mobile-first CSS using CSS variables and utility classes.
- Breakpoints: 640px (sm), 1024px (md), 1280px (lg).
- Use CSS Grid for complex layouts and flexbox for simple stacks.
- Images: srcset and sizes, lazy-loading, low-quality placeholders (LQIP).

Developer tooling
- Storybook for components.
- Jest + Angular Testing Library for unit tests.
- Cypress for E2E.

Versioning
- Design tokens in a JSON file consumed by components.
