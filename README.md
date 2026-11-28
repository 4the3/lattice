# Lattice

Planning baseline · 28 November 2026

Lattice is a free cybersecurity learning platform in early development. This repository contains the frontend prototype, application skeleton and curriculum/product plans.

Build a free, coherent place to learn cybersecurity: explanations, experiments, realistic practice, challenges and evidence of progress in one connected curriculum. Start with no assumed cybersecurity knowledge and provide routes into advanced specialisms. The product should have the depth of a learning destination, with the clarity and interaction of Test My Math.

This workspace contains the planning documents and an initial development skeleton. All curriculum entries below are proposed scope, not published or expert-reviewed teaching material. The frontend includes connected curriculum, draft lesson and simulated playground views. See [the prototype notes](docs/frontend-prototype.md) for scope and limitations.

## Development

Use Node.js 26.8.1 (`nvm use`) and npm 11.19.0. The supported runtime range is also recorded in `package.json`.

```sh
npm ci
npm run dev:web
```

The frontend runs at `http://127.0.0.1:4200` without an API or database. In a second terminal, `npm run dev:api` starts the API at `http://127.0.0.1:3001/api/health`. This endpoint reports process health only; persistence is not connected.

```sh
npm run check
npm run db:generate
npm run browser:install
npm run test:e2e
```

`check` covers strict type checking, content-schema tests, API integration tests, Prisma schema validation/client generation, production builds and formatting. Browser verification is a separate command. Browser downloads are kept in `.cache/ms-playwright` by the workspace scripts.

The optional local database is configured with `cp .env.example .env.local` followed by `npm run db:up`. It binds to loopback port 55439 and uses a project-specific Compose volume. No migration or database connection is required for the skeleton. `npm run db:down` stops the service without deleting its volume. Prisma commands read root `.env.local`; environment variables supplied by the caller remain authoritative. Development credentials are not production configuration.

See [setup decisions](docs/setup.md) for what is implemented, reserved or deferred.

## Project documents

- [Next steps](docs/next-steps.md): ordered work, the first prototype and decisions to resolve before broader implementation.
- [Product and learning experience](docs/product.md): audience, site structure, lesson experience, progression, functionality and release sequence.
- [Curriculum](docs/curriculum.md): domains, chapters, prerequisite structure, specialist paths and a detailed first chapter.
- [Architecture](docs/architecture.md): application, content, assessment, labs, data model, infrastructure and operating costs.
- [Accuracy and publication](docs/quality.md): evidence, expert review, reproducibility, corrections and release gates.
- [Source register](docs/sources.md): authoritative starting points and the limits of their use.

## Decisions established for this plan

1. Treat cybersecurity broadly: systems, software, people, organisations, defence, investigation and authorised security testing.
2. Offer a guided foundation and branching paths. An experienced learner can browse directly and demonstrate prerequisites through assessments.
3. Keep the explanations self-contained. Sources provide verification and further depth; required learning must not depend on assembling external articles.
4. Design lessons and assessment around observable capabilities. Reading, practice completion and independent assessment are different records.
5. Make core learning and meaningful practice free. Compute-intensive hosted environments require fair-use limits and a sustainable operating model.
6. Keep intentionally vulnerable environments outside the application trust boundary and outside its cookie domain.
7. Use versioned, reviewed content releases. Generated prose never becomes trusted teaching material merely because it sounds convincing.
8. Publish only material that passes its release gates. A smaller reviewed catalogue is preferable to an enormous unverified one.

## Accuracy commitment

The requirement is high accuracy throughout. Nobody can honestly guarantee that a large, evolving cybersecurity curriculum has no errors. The enforceable commitment is that public instruction is traceable to appropriate evidence, independently reviewed by people with relevant expertise, tested where testable, and corrected transparently. Aiden is not expected to act as the technical authority for subjects he is learning. If independent subject review is unavailable, affected material remains a private draft.

## First release direction

Plan the whole subject now, but release one complete learning journey first: orientation, essential computing/network/web foundations, identity and access control, then a small application-security investigation and remediation project. Build reusable content, assessment and lab systems through that journey. Expand defence and investigation next, then add deeper specialist paths.

The agreed application stack is Angular, NestJS, PostgreSQL and Prisma with TypeScript and npm workspaces. The approved visual direction is light-first and Nord-inspired with Swiss-manual structure; see [design guidelines](docs/design-guidelines.md). Hosting, budget and external reviewers remain undecided. No services have been provisioned. Typst is reserved for future printable exports; web content remains Markdown with approved interactive components and KaTeX when mathematical rendering is needed.
