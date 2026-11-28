# Skeleton setup decisions

## Implemented

An npm workspace with Angular 22.3, Angular CDK, SCSS and strict templates; a NestJS 12.6 ESM API; Prisma 7.10 schema/configuration; PostgreSQL 17 Docker Compose configuration; shared TypeScript contracts; draft content metadata validation; API/content tests; Playwright smoke-test configuration; formatting and CI verification. Exact installed dependency versions live in package manifests and the root lockfile. TypeScript is pinned to the Angular-supported 6.0 line rather than the registry's newer default. Prisma uses the stable 7.x line rather than the registry's current 8.x release candidate.

The API has a single process-health endpoint and no database connection, accounts, sessions or authentication. Prisma's initial ContentRelease record only reserves the persistence boundary; no migrations have been created or applied. Docker configuration is provided for optional development, not a running production environment.

The Angular application prerenders its placeholder into static output. Angular's generated rendering entry points are retained for future route-level decisions. There is no designed homepage, catalogue, lesson reader or teaching content yet. The next prototype can run entirely without the API and database.

## Content and publication

`packages/content-schema` validates `.lesson.json` metadata under `content`. A deliberately non-instructional draft sample exercises the contract. Public publishing is rejected until independent review and release verification exist; setting a JSON flag cannot simulate that capability. Restricted Markdown parsing, content compilation, prerequisite validation and interactive-component rendering remain future work. This starter is not the complete publishing system in the architecture plan.

## Typst

Use Markdown and semantic web components for browser lessons. Typst is a promising future tool for printable notes, worksheets and handbooks; reserve `exports/typst` without introducing a compiler dependency yet. Typst's [HTML export documentation](https://typst.app/docs/reference/html/) currently describes the feature as experimental and unsuitable for production use cases. Its [accessibility guidance](https://typst.app/docs/guides/accessibility/) also distinguishes accessible document formats from image exports. We should not make the web lesson system depend on experimental export or duplicate the curriculum in two authoring formats.

KaTeX and CodeMirror will be added when the prototype actually uses mathematical notation or editing. A code editor does not execute code or provide isolation. Browser simulations and remote execution each need explicit implementations and limits.

## Reserved boundaries

`packages/ui` and `packages/interactives` reserve future shared components. `services/lab-control`, `labs/templates` and `assessments` reserve the remote lab and grading boundaries. None launches containers, accepts code submissions, grades learners or reports mastery. Object storage, email, queues, cloud hosting and an authentication provider are not installed or provisioned.

## Development and verification

Run all commands at the workspace root. `npm ci` installs the lockfile. `npm run dev` starts only the web application. `npm run dev:api` builds and watches the API separately. `npm run check` verifies the non-browser workspace; `npm run test:e2e` checks that the frontend loads without backend services. CI runs both after installing Chromium. Dependency updates should retain Angular's supported TypeScript/runtime ranges and stable release lines.

This is development scaffolding, not a production security baseline. Session management, request validation, rate limits, security headers, review identities and lab isolation must be implemented and verified when their features are introduced. No public deployment or Git commit is part of this setup.

A scoped npm override updates Prisma tooling's transitive `effect` dependency to patched version 3.22.5. Prisma validation and client generation must pass with that override. It addresses [GHSA-7589-6fvf-x4pw](https://github.com/advisories/GHSA-7589-6fvf-x4pw); remove it once an upstream stable release includes a suitable patch.

## Setup verification

Verified on 28 November 2026: clean lockfile installation (`npm ci`), strict type checks, three content-contract tests, one real HTTP API test, Prisma validation/client generation, frontend and API production builds, formatting, and a Chromium smoke test with the API/database absent. The dependency audit reports zero known vulnerabilities after the scoped override. Docker Compose configuration validates; no database container was started and no database migration was applied. CI configuration is prepared but has not run on a remote repository.
