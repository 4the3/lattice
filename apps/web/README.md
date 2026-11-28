# Web application

Angular with SCSS, strict templates, CDK and prerendering. Run commands from the repository root:

```sh
npm run dev:web
npm run build --workspace @lattice/web
npm run browser:install
npm run test:e2e
```

The frontend runs independently of the API/database. It contains the curriculum, draft access-control lesson and local permission playground described in `docs/frontend-prototype.md`. Production browser output is `apps/web/dist/web/browser`.
