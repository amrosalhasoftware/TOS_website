Feature: Homepage - The Other Side

Overview: The homepage should present a hero area, menu highlights, locations finder, about blurb, and calls-to-action for ordering, franchising, and careers. It must be responsive and accessible.

Acceptance Criteria:
- Hero with brand name "The Other Side", tagline "Chicken Worth Crossing For", primary CTA "Order Now" and secondary CTA "Find a Location".
- Navigation includes: Home, Menu, Locations, About, Careers, Contact, Order.
- Menu highlights section with 3 featured items (image, name, short description, "View Menu").
- Locations preview: map snapshot or image grid with "Find a Location" link.
- Footer with social links, privacy, terms, and newsletter signup.
- All images must include alt text and lazy-load on mobile.
- Mobile: single-column stacking, hamburger nav, CTAs persist at top and bottom.

Notes:
- Follow WCAG AA color contrast, keyboard navigation, and semantic HTML.
- Include analytics hooks (data-layer events) for CTA clicks.

Agent notes:
- Follow project coding standards in `CODING-STANDARDS.md`.
- When generating components, ensure orchestrating page components, page-specific services, and dumb child components.
- Register any reusable types/utilities/components in `ai/code-registry.json`.

Spec-driven test ideas:
- E2E test: homepage loads, hero CTA navigates to order route, menu highlights render three items.
- Unit: Header component renders navigation and responds to mobile toggle.
