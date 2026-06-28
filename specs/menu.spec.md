Feature: Menu - The Other Side

Overview: Menu page lists offerings (Tenders, Sandwiches, Sides, Drinks, Kids, Combos), each with image, description, calories (or link to nutrition PDF), and price. Grid layout on desktop; responsive list on mobile.

Acceptance Criteria:
- Category filter (Tenders, Sandwiches, Sides, Drinks, Kids, Combos).
- Each item card includes: image, name, short description, price, "Add to Order" CTA (disabled until ordering is implemented).
- "View Nutrition" link opens PDF or modal with nutrition/allergen info.
- Sorting by popularity or price.
- Lazy loading for images; placeholders for slow networks.

Spec-driven test ideas:
- Unit: Menu service returns categories and items; Menu component renders correct number of cards for a mock dataset.
- E2E: Navigate to menu page, filter to "Tenders", expect only tenders to show.
