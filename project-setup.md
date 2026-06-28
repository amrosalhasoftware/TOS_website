Project setup — Angular front end (when ready)

Steps to scaffold the Angular project (run when you want to start actual development):

1. Install Angular CLI

   npm install -g @angular/cli

2. Create new workspace

   ng new the-other-side --style=scss --routing=true --strict=true

3. Move generated project into this repo or create inside this folder

4. Add dependencies

   cd the-other-side
   npm install @angular/material @angular/cdk @storybook/angular @testing-library/angular cypress jest

5. Setup Storybook

   npx sb init --type angular

6. Add linting and commit hooks (husky)

   npm install --save-dev husky lint-staged

7. Run initial server

   ng serve --open

Notes on branching and spec-driven flow
- Keep a specs branch and create small feature branches per spec.
- Use the ai agents locally to generate tests and scaffolds before implementation.

CI
- Add GitHub Actions to run unit tests and Cypress E2E on PRs.
