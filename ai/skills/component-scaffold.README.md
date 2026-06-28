Component Scaffold — skill

Purpose: scaffold angular components, routes, storybook stories and basic CSS modules from specs.

Inputs: spec JSON, design-system tokens
Outputs: files under src/app/components/, src/app/pages/, .storybook/ stories

Behavior
- Create minimal component skeletons with inputs/outputs and test hooks (data-testid attributes).
- Register routes and lazy-load pages.
- Generate Storybook stories for each component with knobs for props.

Notes: Scaffolds should be minimal and intended to fail tests until implemented.
