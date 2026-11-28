# Product and learning experience

## Product purpose

A learner should be able to arrive knowing nothing about cybersecurity, understand what to learn next, receive a clear explanation, experiment with the mechanism, practise with feedback and eventually solve an unfamiliar problem independently. Experienced users should be able to use the same site as a searchable reference and a place to deepen particular skills.

The product promise is continuity: the concepts needed for an exercise have already been taught or are available through a precise prerequisite link. A challenge should test reasoning and application, rather than the ability to guess a command or find an unexplained trick.

Existing free resources include PortSwigger's [Web Security Academy](https://portswigger.net/web-security), which combines learning materials and practical web-security labs. The proposed distinction is an integrated journey across the broader discipline, not a claim that free instruction or labs do not exist elsewhere.

## Audience and scope

Primary audience: motivated beginners, including learners without a computing background. Secondary audience: developers, students and early-career practitioners filling specific gaps. Start in English with a glossary that expands acronyms on first use. Prepare content identifiers and UI messages for later translation; every translation needs technical review tied to the source revision.

The curriculum aims for broad foundations and substantial specialist depth. It cannot literally exhaust every security topic, replace professional experience or certify job readiness through a completion percentage. Advanced and emerging subjects have explicit depth and availability labels.

## Product identity

Use a calm technical workshop aesthetic: readable text, careful diagrams, a consistent workspace and real interfaces. Avoid a compulsory green terminal aesthetic or treating every learner as an aspiring attacker. The tone is precise, patient and intellectually serious.

A recurring fictional organisation gives continuity. Learners first see its network and website, then examine permissions, secure its application, interpret its logs, investigate an incident and design recovery. Each chapter supplies all necessary context and can also stand alone. Scenarios must be labelled fictional or composite; real case studies need primary evidence and a clear distinction between known facts and reconstruction.

## Curriculum hierarchy

Domain → chapter → lesson → learning activity.

An activity can be a worked example, interactive model, guided lab, exercise or independent challenge. Paths assemble existing lessons and assessments into an ordered journey; they do not duplicate the same explanation across multiple courses. Skills are separately identified so the prerequisite graph and assessments can reuse them.

Use separate labels for instructional level, prerequisites, exercise difficulty, environment fidelity and publication status. A visual demonstration is not a real operating system; an advanced chapter can still contain introductory exercises.

## Site structure

| Area        | Purpose                                          | Main contents                                                                         |
| ----------- | ------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Home        | Explain the product and allow immediate learning | Sample lesson, start learning, continue learning, published subject catalogue         |
| Learn       | Browse the discipline                            | Domains, chapters, prerequisites, depth, availability and coverage                    |
| Paths       | Follow a coherent route                          | Foundations, application security, defence, investigation and later specialist routes |
| Lesson      | Understand and practise one objective            | Reading, diagrams, examples, workspace, checks, sources and next step                 |
| Practice    | Revisit skills                                   | Exercise filters, guided labs, independent challenges and review queue                |
| Projects    | Combine skills                                   | Multi-stage scenarios with artefacts, rubrics and debriefs                            |
| Reference   | Look something up                                | Glossary, protocol references, tool guides, carefully scoped command explanations     |
| My learning | Resume and understand progress                   | Current path, evidence by skill, attempts, bookmarks and private notes                |
| Quality     | See how trust is maintained                      | Editorial policy, revisions, corrections, contributors and source policy              |
| Account     | Control the account                              | Identity, preferences, accessibility, export and deletion                             |
| Editorial   | Prepare and release content                      | Review queues, preview, source checks, lab validation, releases and withdrawal        |

Public reading and browser demonstrations require no account. An account enables cross-device progress and hosted lab sessions. Browse prerequisites freely; recommendations should guide readers. Restrict lab launching where technical prerequisites, resource limits or environment safety require it, with an explanation.

## Lesson experience

1. **Purpose:** a concrete question, learning outcomes and why the skill matters.
2. **Prerequisites:** short links to the exact missing concepts, with an optional diagnostic.
3. **Explanation:** introduce a mental model, then its precise definition and limitations.
4. **Worked example:** show intermediate reasoning and observable results.
5. **Experiment:** let the learner vary inputs and see the mechanism change.
6. **Guided practice:** give a small task with staged hints and useful feedback.
7. **Independent check:** a new instance or scenario without the solution alongside it.
8. **Debrief:** explain the result, common mistakes, defensive implications and unresolved limits.
9. **Reference:** section-level sources, applicable versions, review details and corrections.

This is a pattern, not a requirement to pad every lesson with every component. A law or risk lesson may need a decision case rather than a terminal. Reading length and time estimates should be measured with learners before being presented as reliable estimates.

On desktop, support reading beside a diagram, request inspector, terminal, editor or evidence viewer. On mobile, use accessible tabs and preserve state when switching. Do not pretend complex VM exercises are comfortable on a phone: clearly state environment requirements and keep their theory and review usable there. Keyboard navigation, non-colour status indicators, reduced motion and text alternatives for diagrams belong in the first release.

## Interaction types

| Type          | Learner action                                          | Validation                                                       |
| ------------- | ------------------------------------------------------- | ---------------------------------------------------------------- |
| Prediction    | Predict an outcome before revealing it                  | Explain why each plausible answer succeeds or fails              |
| Diagnosis     | Find the first incorrect step or unsupported conclusion | Identify the reasoning error, not only the final answer          |
| Construction  | Build a rule, query, model or configuration             | Check behaviour against positive and negative cases              |
| Investigation | Analyse a packet capture, logs or filesystem artefacts  | Require supporting evidence and distinguish uncertainty          |
| Remediation   | Repair a vulnerable implementation                      | Reproduce the defect, block it and preserve legitimate behaviour |
| Tradeoff      | Choose controls under constraints                       | Use a published rubric and explain defensible alternatives       |
| Transfer      | Solve an unfamiliar case                                | Fresh parameters and hidden behavioural checks where applicable  |

Keep examples and solution material out of an independent assessment bundle where secrecy is required. Client-only exercises are useful practice but cannot support strong claims of tamper-resistant assessment.

## Progression

Keep four independent facts: lesson read, practice attempted/completed, independent assessment passed and review due. Display evidence at chapter and skill level. A chapter's read percentage is not a mastery score.

Use provisional learner-facing skill states such as introduced, practised, demonstrated and review recommended. A demonstrated skill requires the assessment evidence specified for that skill. Record content/assessment revision, hints, solution reveals and attempt time. A guided completion remains valuable, while an independent result requires a fresh assessment. Never erase earned history because content changes; display when an updated assessment is recommended.

Use prerequisite diagnostics, a short review queue and chapter projects. Start review scheduling with simple explicit intervals and adjust through learner evidence; do not market an unvalidated adaptive algorithm. No compulsory streaks, public rankings or timed challenges for core progression. Completion records describe exactly what was assessed and do not imply accreditation.

## Essential functionality

First platform release: public catalogue and lesson pages; search and glossary; reusable diagrams and exercises; accounts and secure sessions; bookmark/resume; accessible lesson workspace; versioned assessment attempts; hints and explanations; private progress; lesson source/review metadata; issue reporting; editorial preview/release/withdrawal; diagnostics and a small chapter project; browser-lab reset; export/deletion; operational monitoring and recoverable backups.

Next: isolated server labs, server-authoritative grading, private notes, review scheduling, project artefacts and more specialist paths. Introduce community discussion only when moderation and technical-answer review are staffed. Classroom management, social feeds, a certificate business, arbitrary lab uploads and an AI tutor are outside the first release. An AI tutor must never become an uncited authority or the sole grader; reconsider only after the reviewed content and correction systems work.

## Release sequence

| Stage                    | Deliverable                                                                                | Exit evidence                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Planning                 | Domain/chapter map, source strategy, content schema, threat model and reviewer plan        | Prerequisite gaps documented; named review responsibilities can be filled                             |
| Complete chapter         | Identity and access chapter, its foundation prerequisites, reusable lesson UI and practice | Independent subject review; deterministic exercise checks; beginner walkthrough                       |
| Private learning journey | Orientation through foundation lessons into access control and remediation                 | No unexplained prerequisites; usable feedback; accessibility checks; progress survives updates        |
| Public foundation        | Reviewed lessons, search/reference, reliable progress and corrections                      | Publication gates pass; restore drill; costs measured; reading remains available during lab outages   |
| Hosted practice          | A limited set of independently assessed server labs                                        | Isolation/abuse review, cleanup verification, load tests, verified budget limits and incident runbook |
| Broader academy          | Defence/investigation sequence, then specialist tracks                                     | Each path has prerequisites, reviewed teaching, real assessment and a maintained capstone             |

These are capability gates, not promised calendar dates. Publishing the entire outline as if every chapter were available would misrepresent the product. Show draft/planned scope separately from what learners can actually study.

## Free access and sustainability

Keep core explanations, reference, browser experiments and meaningful assessments free. Hosted compute can use queues, time limits, concurrency limits and inactivity shutdown. Measure cost per lab start and completion, failed starts, simultaneous environments, storage and network use before promising capacity. Prefer reviewed downloadable exercises where appropriate, without making a personal computer setup the beginner's only route.

Possible future funding includes donations, sponsorship with editorial independence and optional organisational services. No revenue assumption is established. If lab demand exceeds the budget, pause new sessions or queue them while preserving reading and lightweight practice.

## Product evidence

Measure whether beginners can explain and apply a skill in a new example, how often they get stuck on missing prerequisites, whether feedback helps them recover, and whether later review retains understanding. Track lab reliability and verified correction turnaround alongside learning evidence. Use minimal first-party aggregate data and voluntary feedback. Time on site, flags captured and pages read alone do not establish teaching quality.
