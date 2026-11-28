# Platform architecture

## Architecture choice

Recommended initial shape: a modular application for accounts, catalogue, progress and editorial metadata; a versioned content build; and a separately deployed lab control service and execution fleet. Avoid distributing normal application features into microservices before there is a measured need. Lab execution is separated from the outset because its trust model is fundamentally different.

Angular with server rendering/prerendering where appropriate, NestJS, PostgreSQL and Prisma are a reasonable default given Aiden's experience. This is a proposal, not a settled implementation. Verify supported versions and deployment compatibility when implementation starts. Use object storage for approved assets and artefacts. Add a durable job system when hosted labs and background checks need it; Redis is an optional implementation detail, not a requirement for public lesson delivery.

## System boundaries

```mermaid
flowchart LR
  U[Learner browser] --> E[Public site and lesson delivery]
  U --> A[Application API]
  E --> C[Published content release]
  A --> D[(Accounts progress assessments)]
  A --> O[Private artefact storage]
  A --> L[Lab control service]
  L --> Q[Durable jobs and leases]
  Q --> R[Isolated execution fleet]
  U --> G[Lab access gateway on separate site]
  G --> R
  R --> V[Trusted grading boundary]
  V --> A
  X[Editorial Git repository] --> B[Validation and release build]
  B --> C
```

The diagram shows intended communication paths, not unrestricted network reachability. The application API cannot execute a terminal command supplied by a learner. Lab networks cannot reach application databases, cloud metadata, editorial services or internal control APIs. Grade reporting uses a narrow authenticated service path, not a general callback URL chosen by the learner.

## Application modules

Identity/session management; curriculum catalogue and prerequisite graph; published lesson/reference delivery; practice and assessment; progress/review scheduling; bookmarks/private notes; lab session requests; content/review/release metadata; issue/correction workflow; account export/deletion; operator monitoring and audit.

Enforce permissions server-side. Use protected administration accounts with MFA, auditable publication/withdrawal and separation between drafting, technical review and publishing. A publishing administrator cannot manufacture a completed technical review. Public API responses exclude drafts, solutions, hidden test data, private notes and other learners' attempts.

## Content system

Keep teaching source in Git as structured Markdown plus validated metadata and approved interactive components. Use a restricted parser/component registry; authoring must not execute arbitrary JavaScript or import arbitrary application code. Interactive components are reviewed application modules, versioned separately and referenced by identifier. Compile public content into immutable release artefacts.

Lesson metadata includes stable ID/slug, title, chapter, level, outcomes, prerequisite skill IDs, related concepts, source references, applicability, activity references, author/reviewer records and revision. Review states are enforced by the publication pipeline; a frontmatter field alone cannot declare a lesson reviewed.

Build-time checks validate schemas, links, references, unique identifiers, prerequisite cycles/closure, component parameters, accessible alternatives and release eligibility. Preview is access-controlled and carries a draft label. Keep answer keys and private grading material in separate build inputs that never enter public bundles or search indexes.

Each release records exact lesson revisions, assessment revisions, component versions and lab image digests. A path can be revised without rewriting historical attempts. Search indexes only published material, with filters for content type, topic, level and availability. Begin with a generated index or PostgreSQL search; adopt a dedicated search service only when measured needs justify it.

## Main records

| Record                              | Important relationships and constraints                                           |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| User and Session                    | Private account identity; revocable sessions; role assignments; secure recovery   |
| Domain Chapter Lesson               | Stable content identity; revisions belong to releases                             |
| Skill and Prerequisite              | Explicit required/recommended edges; no cycles; used across paths                 |
| Path and PathItem                   | Ordered references to existing content and assessments                            |
| ContentRevision and SourceReference | Immutable content hash, applicability, source version/section, source check date  |
| Review and Release                  | Reviewer scope, signed-off revision hash, unresolved blockers, published manifest |
| Activity and AssessmentVersion      | Objective, variant generator, rubric, grader version and supported environment    |
| Attempt and AttemptEvent            | Owner, exact version, variant seed, hint/solution usage, evidence and result      |
| SkillEvidence                       | Links an achievement to the attempt and criteria that support it                  |
| LabTemplate and LabSession          | Approved immutable template, owner, lease, state, quotas and expiry               |
| Bookmark Note ReviewSchedule        | Private learner-owned references to stable content IDs                            |
| ContentIssue and Correction         | Affected revisions, severity, resolution, withdrawal/replacement history          |
| AuditEvent                          | Privileged actions with minimal data and restricted access                        |

Use database constraints and transactions for uniqueness, ownership and progress recording. Assessment submission and grading callbacks need idempotency. Do not put raw shell output or full learner interaction traces in general analytics.

## Illustrative routes and APIs

Pages: `/learn`, `/learn/:domain/:chapter/:lesson`, `/paths/:slug`, `/practice`, `/projects/:slug`, `/reference/:slug`, `/learning`, `/quality`, `/corrections`, `/settings`, `/editorial`.

API groups: public `/catalogue` and `/content`; authenticated `/me/progress`, `/attempts`, `/bookmarks`, `/notes`, `/lab-sessions`; protected `/editorial/reviews` and `/releases`. Prefer stable content IDs in stored records; keep redirects for changed slugs. A route is an interface sketch, not a final API contract.

## Lab environment classes

| Class                       | Suitable use                                                                | Boundary and limitations                                                                                                   |
| --------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Browser model               | Packet journeys, permission models, protocol/state diagrams                 | Cheap and instant; explicitly a simulation with specified assumptions                                                      |
| Browser-contained execution | Selected code, parsers, packet/log inspection and sandboxed toy systems     | Worker/origin/resource controls; actual fidelity depends on the runtime; not automatically a real Linux environment        |
| Isolated remote application | Real HTTP services and controlled server-side exercises                     | Per-session isolated environment with separate lab domain, deny-by-default networking and external grading                 |
| VM or microVM               | OS, privileged operations, kernel-sensitive and selected advanced exercises | Separate execution infrastructure and stronger boundary; compatibility, cost and reset requirements validated per template |

Do not treat ordinary containers as an adequate universal boundary for hostile code. Sandboxed runtimes such as [gVisor](https://gvisor.dev/docs/architecture_guide/security/) reduce particular attack surfaces but still require host hardening, resource controls and network policy. Choose the runtime according to a written threat model and compatibility tests. Kernel, hardware and Windows labs need different execution decisions; do not force every topic into the cheapest Linux container.

Use a separate registrable domain for hostile web content, not merely a sibling subdomain of the main site. Never share application cookies or credentials. Avoid embedding vulnerable lab pages directly into the trusted application origin. If embedding is needed, restrict iframe permissions and cross-window messages with an explicit origin/protocol allowlist. A new tab through the lab gateway can be simpler.

## Lab lifecycle

Request → authorise and reserve quota → queue → provision approved image → health check → ready → active → expire/stop → destroy → verify cleanup. Include explicit failed/cancelled states. Each session has a lease, an inactivity timeout and a hard maximum lifetime. A separate reconciler reclaims abandoned jobs, environments, volumes and routes even when the user disconnects or a worker crashes.

Only approved templates launch. The control service sets resource limits and network policy; learners cannot select host mounts, container flags, arbitrary images, routing rules or environment secrets. Block internet egress by default, cloud metadata, host interfaces, private control networks and cross-learner access. Provide prepackaged dependencies and synthetic targets. Review exceptions narrowly, including DNS and gateway behaviour.

Terminal access requires an owner-bound, short-lived capability. Authenticate and authorise WebSocket/session attachment, check browser origin and prevent session-ID guessing or reuse after expiry. Environment credentials are disposable and unrelated to platform accounts. Host-level privilege, kernel exploitation and live malware work require a separately approved template class and appropriate infrastructure.

## Assessment and grading

Use declarative objective checks where possible: correct output plus explanation, expected system state, traffic interpretation or behavioural tests of a repair. Test intended successes and intended failures. Reject solutions that disable the whole service to eliminate a vulnerability.

The learner-controlled environment cannot authoritatively declare itself passed. Prefer external behavioural checks and trusted orchestration metadata; where an internal agent is necessary, model tampering and scope the claim accordingly. Keep per-session secrets and hidden tests outside accessible targets. Flags can establish a narrow task result, but are insufficient by themselves to establish broad understanding.

Deterministic generators must reject invalid/ambiguous cases and store a reproducible seed. Graders are versioned, run known correct and incorrect submissions, and distinguish infrastructure failure from learner failure. Human judgement tasks use rubrics and appropriately qualified review; if not staffed, present self-review exercises without claiming independently assessed competence. AI output is not the sole authority for correctness, mastery or incident conclusions.

## Operations and cost

Measure lesson delivery latency, API errors, assessment result consistency, queued/ready/failed lab states, startup time, resource consumption and cleanup success. Make reading independent of lab uptime. Provide a lab kill switch that prevents new sessions and terminates an affected template without losing learning records.

Threat-model hostile lab users, malicious content submissions, account takeover, grader tampering, lateral movement, resource exhaustion and source/release compromise. Validate the application itself against a scoped, pinned [OWASP ASVS](https://asvs.owasp.org/downloads/) baseline and have the lab boundary independently assessed before public remote execution.

Estimate hosted cost as simultaneous environments × average allocated memory/CPU × active hours, plus control plane, storage, image distribution and networking. Concurrency is driven by arrivals and session duration, not registered-user count. Benchmark templates first; no hosting price or free capacity is promised. Enforce global spend/concurrency limits, per-user limits, queues, hard expiries and automatic cleanup.

Backups need restore drills and access separation. Define explicit retention periods before launch for attempts, lab artefacts, security logs and deleted accounts. Keep synthetic datasets in exercises; label any user-submitted diagnostic material as private, restrict its access and avoid collecting real credentials or sensitive production captures. Do not expose raw submitted HTML, logs or files in the trusted origin.

## Repository shape for implementation

```text
apps/web/                 Public site and learning workspace
apps/api/                 Application modules
services/lab-control/     Separate control-plane deployment
content/curriculum/       Versioned teaching sources and metadata
content/reference/        Glossary and reference material
packages/content-schema/  Validation and release manifests
packages/interactives/    Approved browser teaching components
packages/ui/              Shared accessible interface components
assessments/              Restricted grader definitions and fixtures
labs/templates/           Approved build manifests and synthetic data
infra/                    Deployment, network policy and operations
docs/                     Product, curriculum and review decisions
```

A single development repository is possible, but private graders must be protected from public exports and deployments. If publishing the teaching/application source, separate secret assessment material appropriately. Repository layout alone does not create an execution security boundary.
