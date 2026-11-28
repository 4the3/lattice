# Frontend prototype

The first Lattice prototype implements three connected views using the approved light-first, Nord-inspired design. It runs without the API or a database.

## Views

- `/curriculum`: all 17 planned domains, category filters, topic search, expandable chapter outlines and a link to the available preview. Planned outlines are explicitly distinguished from available draft content.
- `/learn/access-control`: a draft lesson about a fictional owner-only document service, with a permission model, request diagram, pseudocode, a reasoning question, source reference and a link to practice.
- `/playground/access-control`: a deterministic browser simulation with two users, an unauthenticated guest, two documents, a configurable ownership check, request/policy inspection, response explanations, staged help and six behavioural checks.

The shared interface includes chapter navigation, responsive layouts, a mobile menu, keyboard skip navigation, light/dark preferences and resettable local progress. IBM Plex fonts are self-hosted. There are no external font requests, accounts, analytics or live target requests.

## Model and limits

The example's policy is deliberately small: signed-in users may read only documents they own. The session selection represents a server-verified identity; it is not an implementation of authentication. The simulated request is illustrative. The underlying evaluator makes no HTTP request, executes no supplied code and launches no container.

With the ownership check disabled, either signed-in user can read either document; a guest still receives 401. With the check enabled, owners receive 200, other signed-in users receive 403, and guests receive 401. A signed-in lookup for an unknown document returns 404. This scenario uses 403 for denied resource access; real services may conceal resource existence with 404 according to their policy.

Responses and check results retain the inputs/policy at execution time. Changes are explicitly flagged until the learner reruns them. The six checks include allowed owner access, denied cross-user access and guest requests. Passing records a guided preview activity only. Reading is recorded separately. Neither is evidence of independent mastery.

Theme and activity flags use three namespaced localStorage entries. The simulation itself resets when its view is recreated; no personal or remote account data is stored. If storage is blocked, interactions work in memory with an explanatory status.

## Content evidence

The lesson is an original draft based on the distinction between identity and permission and server-side enforcement principles in the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), checked 28 November 2026. The relevant sections are validation on every request and enforcement in the right location. The fictional resource model and responses are inspectable in `apps/web/src/app/playground/model.ts`.

No independent subject review has occurred. The prototype is for local design and interaction review. It is not a production course release, secure lab infrastructure, a real assessment service or the reviewed content-publishing pipeline. The existing manifest sample remains separate from these embedded preview pages.

## Verification

Model tests exercise owner access, cross-user access, unauthenticated requests and unknown resources. Browser checks cover filtering, navigation, quiz feedback, stale results, all policy cases, reset, theme/progress persistence, keyboard navigation, 320/390/768/1440px layouts and screenshots. The standard workspace checks cover strict types, builds, existing API/content tests, Prisma configuration and formatting. Production builds prerender the three prototype routes.

The font and diagram contrast choices are checked alongside reading, status and button colours in both themes. These checks do not constitute a complete accessibility audit or subject-matter review. Local screenshots are generated under ignored `.cache/qa`.
