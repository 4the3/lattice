# Accuracy and publication

## Quality requirement

High accuracy is a release condition across explanations, diagrams, examples, practice, answers, grading and platform behaviour. Absolute error-free guarantees are not credible. The operating rule is to prevent unsupported material from becoming public instruction, preserve evidence of review, and correct defects promptly and visibly.

This process is proposed and has not yet been staffed. No independent subject reviewer has validated this curriculum or any lesson. Aiden can judge usability, clarity and whether prerequisites make sense to a beginner; he is not required to approve technical correctness beyond his expertise.

## Evidence rules

Prefer standards and protocol specifications for defined behaviour, official platform/vendor documentation for implementation behaviour, authoritative security guidance for recommendations, and original research or primary incident reports for research/case claims. An official document may still be scoped, outdated or superseded; authority alone is insufficient.

Use CyBOK and ACM curriculum guidance to audit breadth, NICE to describe capabilities, OWASP ASVS for applicable application requirements, WSTG for testing methodology and MITRE ATT&CK for observed adversary behaviour. Do not turn ATT&CK into a complete syllabus or present a workforce framework as a teaching sequence. Source register: [sources](sources.md).

Every substantive technical claim must be traceable to a source section, a documented reproducible experiment or a clearly labelled explanation/inference. Ordinary exposition can cite at paragraph/section level; do not add a citation after every sentence merely for appearance. Important distinctions and recommendations need precise support.

Record source title, publisher, edition/version, section, URL, last verification date, applicable platform, licence and the claims it supports. Link a source's errata/supersession record when relevant. Pin teaching references to stable versions; do not silently follow a mutable latest branch. A source change triggers review, not automatic replacement of lesson text.

Write original explanations. Check permission and attribution before adapting diagrams, screenshots, exercises or prose. Public availability does not imply unrestricted reuse; ASVS and WSTG publish licensing information that must be considered for adaptations.

## Review responsibilities

| Role                            | Responsibility                                                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------ |
| Author                          | Outcomes, teaching draft, evidence map, exercises and explicit assumptions                 |
| Subject reviewer                | Relevant domain expertise; verifies claims, recommendations, nuance and sources            |
| Lab/assessment reviewer         | Reproduces the environment and verifies grading, isolation assumptions and counterexamples |
| Learning/accessibility reviewer | Checks prerequisites, clarity, feedback, interaction and accessible alternatives           |
| Publisher                       | Confirms gates passed for the exact release and can withdraw affected material             |

The author must not be the only technical reviewer. Use an additional independent domain specialist for cryptographic recommendations, incident/evidence handling, legal guidance, malware/privileged labs and other content where a misleading simplification has substantial consequences. A novice usability review and a second AI pass do not substitute for relevant subject expertise. Several roles can be held by one qualified person where independence is preserved.

External review is a real project dependency. First seek a qualified reviewer for the narrow access-control chapter rather than claiming a broad panel exists. Contacting contributors or reviewers requires separate authorisation; none has been contacted by creating this plan.

## Publication workflow

Draft → evidence checked → technical review → examples/labs reproduced → learning/accessibility review → release candidate → published. Rejected or incomplete reviews return to draft. The system enforces required approvals and unresolved-blocker checks for the exact content hash.

AI can assist with drafting, source discovery, counterexamples and test generation. All generated citations must be opened and checked; plausible titles and URLs are not evidence. AI cannot assign itself a human review identity, invent a review or silently approve its own teaching. An editor cannot bypass a technical gate simply by setting reviewed metadata.

Each public lesson exposes applicable versions, last technical review date, real reviewer attribution where agreed, source sections, revisions and a report-an-error link. Publish a plain explanation of what a review covered. Keep unreviewed drafts in restricted preview; public planned-topic descriptions must not masquerade as reviewed instruction.

## Release gates

| Gate                          | Required evidence                                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------------------------- |
| Scope and prerequisites       | Measurable outcomes; prerequisite graph has no unexplained gaps or cycles                           |
| Factual correctness           | Claims checked in context against pinned sources; disagreements resolved or explicitly scoped       |
| Technical review              | Qualified independent review of the exact revision; no unresolved blocking issues                   |
| Reproducibility               | Commands/code run in declared versions; expected results verified; simulation limits stated         |
| Assessment validity           | Rubric matches the outcome; correct/incorrect/ambiguous cases checked; valid alternatives accepted  |
| Lab safety and integrity      | Approved isolation class, target scope, egress, grading, expiry and cleanup demonstrated            |
| Instruction and accessibility | Beginner walkthrough; understandable feedback; keyboard/text alternatives                           |
| Release integrity             | No answers/secrets/drafts in public bundles; manifest pins content, grader and environment versions |
| Maintenance                   | Named review owner, review triggers, issue route, rollback and withdrawal mechanism                 |

Automation checks reproducibility and consistency; it does not establish that a mental model, threat assumption or interpretation is correct. Screenshot polish is not evidence of instructional correctness.

## Example accuracy traps to explicitly review

Avoid collapsing authentication into authorisation, encoding into encryption, hashing into password storage, CORS into general server access control, HTTPS into overall application safety, a vulnerability score into business risk, a suspicious event into proof of compromise, or a successful flag into complete understanding. These are review prompts; each actual lesson must supply its own precise definitions, scope and evidence.

Distinguish conceptual simplifications from literal implementations. Mark toy cryptography as educational and unsuitable for production. Pin OS/browser/library/tool versions for behaviour that varies. Explain limitations rather than presenting an illustrative result as a universal law. Do not imply an NIST recommendation for a defined context is automatically a universal legal requirement.

## Reverification

Initial proposed review intervals: change-sensitive implementation lessons every 90 days; stable foundational explanations every 12 months. These are editorial policy choices, not externally prescribed standards. Trigger earlier review on upstream errata, superseded standards, major dependency changes, browser/OS behaviour changes, lab-image updates, learner reports or failed checks.

Mark overdue reviews visibly to editors. Block new publication for stale unsupported claims; warn readers or temporarily withdraw affected existing lessons according to severity. A broken external link is a maintenance signal, not proof the underlying claim became false. A passing link check is not proof it remains true.

## Corrections

Allow a learner to report an issue against the exact lesson/activity revision and quote the disputed passage. Collect only the evidence needed, and keep reports private until moderated.

Classify impact: cosmetic, misleading explanation, incorrect assessment, unsafe/outdated instruction or platform/lab boundary issue. For a serious unresolved error, withdraw the affected lesson or lab promptly, preserve its history and direct learners to unaffected material. Publish a correction explaining what changed and which conclusions/results were affected.

If a faulty grader affected outcomes, identify attempts by grader revision, re-evaluate stored evidence where possible and offer a fresh attempt where necessary. Preserve the old result with its correction rather than silently altering history. Notify affected learners in-product when the correction materially changes what they were taught or assessed on. No automated external messaging is provisioned by this plan.

## First chapter verification packet

Before the first chapter is public, collect the lesson drafts, claim-to-source map, prerequisite list, reviewed diagram definitions, expected request traces, activity/assessment rubrics, positive and negative test cases, supported versions, isolated-lab threat model, reviewer decisions and correction/withdrawal rehearsal. That packet makes quality inspectable without asking Aiden to personally detect every subtle technical error.
