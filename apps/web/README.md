# Web application

Angular with SCSS, strict templates, CDK and prerendering. Run commands from the repository root:

```sh
npm run dev:web
npm run build --workspace @lattice/web
npm run browser:install
npm run test:e2e
```

The frontend runs independently of the API/database. Its neutral placeholder is scaffolding for the next frontend-only prototype. No lesson content or product design is implemented yet. Production browser output is `apps/web/dist/web/browser`.
