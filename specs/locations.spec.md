Feature: Locations - The Other Side

Overview: Locations page helps users find nearby restaurants, view hours, address, phone, and directions. Integrate map (static or interactive) and search by zip/city.

Acceptance Criteria:
- Search by city, state, or ZIP code.
- List of location cards with: name, address, phone, hours, distance (if geolocation allowed), "Get Directions" link.
- Map view with pins; clicking a pin highlights the list item.
- Mobile: full-screen list with optional map toggle.

Spec-driven test ideas:
- Unit: Location search service returns results for valid queries.
- E2E: Enter ZIP code, results show a location with a phone number link.
