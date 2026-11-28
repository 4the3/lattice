# Next steps

Working plan · 28 November 2026

The product name is Lattice. The current local project lives in the temporary `abraxas/in-progress` directory. Keep project files, prototypes, generated assets and development artefacts within this directory. The visual identity remains undecided. Shelfspace is a read-only reference and must not be changed.

## Immediate priority

Build one representative learning experience before expanding into a large content catalogue. Its purpose is to settle the lesson structure, content model, visual direction and interaction quality. Keep instructional drafts private until the accuracy gates are satisfied.

The first experience should be the access-control chapter already outlined in the curriculum. It is close enough to ordinary application development to build reproducible examples, while still requiring independent security review before publication.

## Work sequence

| Order | Work                                  | Concrete deliverable                                                                                      | Completion condition                                                                                                   |
| ----- | ------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1     | Define the first chapter              | Lesson briefs with outcomes, prerequisites, claims requiring sources, experiments and assessment criteria | Every activity tests a stated outcome; prerequisite gaps have bridge lessons                                           |
| 2     | Establish evidence and review records | Chapter bibliography with exact sections and versions; claim ledger; reviewer checklist                   | References opened and checked in context; unresolved claims explicitly block publication                               |
| 3     | Design the learning workspace         | Local prototype with chapter navigation, reading, interactive workspace, hints, feedback and sources      | One complete lesson usable by keyboard and on narrow screens; simulated behaviour clearly labelled                     |
| 4     | Define the content contract           | Validated lesson metadata, permitted content blocks, activity definitions and release states              | A sample chapter builds; invalid references and missing review records cannot enter a public release                   |
| 5     | Implement a complete private chapter  | Worked examples, browser experiments, guided exercises and independent variants                           | Behaviour verified with positive/negative cases; correct alternatives accepted; solution reveals recorded separately   |
| 6     | Add learning continuity               | Resume, bookmarks, chapter progress and versioned attempts                                                | Read, practised and independently demonstrated remain separate; reloads and content revisions preserve history         |
| 7     | Validate the learning experience      | Beginner walkthrough, accessibility checks and technical review packet                                    | Missing explanations repaired; technical sign-off obtained before public instruction                                   |
| 8     | Introduce remote labs                 | Threat model, isolated lab proof of concept, trusted grading and lifecycle controls                       | Independent boundary review; cross-user isolation, egress policy, expiry and cleanup verified; operating cost measured |

Orders 1–4 inform each other; avoid locking the database or building a generic authoring interface before testing how a real lesson fits. Remote execution can wait while browser-based teaching and the application shell are developed.

## First prototype specification

Use the fictional team document service from the curriculum. The learner switches between supplied identities, inspects requests and compares a permission matrix with actual decisions. Start with a visibly labelled browser simulation; do not represent it as a real vulnerable server.

Prototype screens:

1. A curriculum overview showing published versus planned coverage honestly.
2. A chapter page showing outcomes, prerequisites, lessons and evidence of progress.
3. A lesson workspace with explanation, request/response view, resource ownership, hints and feedback.
4. A chapter result showing what was read, practised or independently assessed.
5. A source/revision panel showing draft status and the evidence behind the explanation.

The prototype should contain one coherent sample, not a screen full of invented courses, fake reviews or manufactured achievements. Use local sample progress before adding accounts. Label provisional instructional text as draft.

## Proposed implementation decisions

- Angular and TypeScript for the interface; reuse Aiden's familiarity without copying Shelfspace code or configuration.
- A modular NestJS API with PostgreSQL/Prisma when persistent accounts and attempts are needed.
- Restricted structured Markdown and validated metadata for teaching content; approved components for interactions.
- Source-controlled content and immutable releases; separate answer keys and hidden grading fixtures.
- Public reading without an account; private learner data behind server-enforced ownership.
- Independent lab infrastructure when remote execution starts; no learner code execution inside the application API.

These are recommendations. Check supported software versions and runtime requirements against official documentation during scaffolding. No dependencies, services, cloud accounts or databases have been provisioned.

## Decisions to resolve through the prototype

Compare a quiet textbook layout with a persistent split workspace using the same lesson. Determine which information should remain visible while experimenting, how mobile switching preserves context, how much terminology needs inline explanation and how to reveal hints without overwhelming the learner.

Use a neutral working wordmark and temporary colours. Naming and a full brand system can follow once the product has a recognisable experience. Define a hosting budget before committing to free hosted-lab capacity. Identify qualified chapter review support before setting a public teaching launch date; do not assume a reviewer is available.

## Work to defer

Do not bulk-generate the full curriculum, build live malware/kernel labs, introduce public learner uploads, add a social feed, sell certificates, build classroom administration or make an AI tutor the interface to the material. These do not resolve the immediate uncertainties about teaching quality, lesson interaction and assessment validity.

## Next implementation-sized task

Produce the access-control chapter briefs and their source ledger, then build a local, private lesson-workspace prototype using those briefs. This yields something concrete to review while keeping unverified teaching and unreviewed remote execution out of a public service.
