# Cybersecurity curriculum

## Curriculum basis

This is a proposed curriculum structure, not a completed course or a claim of accreditation. Domain boundaries are a product design choice. Use [CyBOK](https://www.cybok.org/ataglance/) for breadth and depth checks, [CSEC2017](https://cybered.acm.org/) for curricular cross-checking and [NICE](https://csrc.nist.gov/pubs/sp/800/181/r1/final) for describing assessable capabilities. None supplies a ready-made beginner teaching order. Their use does not mean these organisations endorse the platform.

Before authoring, map each chapter to specific source sections and intended depth. The broad mapping below is provisional; exact identifiers must be verified against pinned source releases. Every chapter must ultimately declare outcomes, prerequisite skills, lessons, activity types, assessment criteria and review ownership.

## Shared foundation

| Domain                               | Proposed chapters                                                                                                                                                                                                                                          | Practical outcome                                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 01 Orientation and security thinking | What cybersecurity covers; assets and security properties; threats, vulnerabilities and risk; trust boundaries and least privilege; evidence and uncertainty; authorisation, scope and responsible disclosure                                              | Draw a small system, identify assets/trust boundaries and explain a plausible risk and control               |
| 02 Computing foundations             | Bits, bytes and representation; files, paths and formats; processes, memory and storage; operating systems and privilege; virtualisation and isolation; troubleshooting and reading documentation                                                          | Explain what a program can access and distinguish data, a process, an OS and a virtual machine               |
| 03 Networking and the internet       | Layering and encapsulation; Ethernet, switching and local networks; IPv4/IPv6 and subnetting; routing and NAT; TCP, UDP and ports; DNS and name resolution; network observation and packet analysis; wireless fundamentals                                 | Follow a connection through a network and interpret a small packet capture                                   |
| 04 Operating systems in practice     | Linux shell and pipelines; Linux users, groups and permissions; services, packages and logs; Windows processes, services and permissions; PowerShell and Windows event logs; system configuration, patching and recovery                                   | Investigate a service and its access rights on Linux and Windows using supplied evidence or isolated systems |
| 05 Programming and data for security | Programming logic and debugging; Python for structured data; JavaScript and browser execution; relational data and SQL; C, pointers and memory foundations; encodings, parsing and serialisation; scripts, tests and dependency handling                   | Read and modify small programs and explain how input becomes data or executable behaviour                    |
| 06 Web and browser foundations       | URLs and the request lifecycle; HTTP methods, status and headers; HTML, DOM and JavaScript; cookies, sessions and storage; origins and browser isolation; APIs and structured messages; proxies, caches and intermediaries; HTTPS and certificate concepts | Trace a browser request, distinguish browser/server responsibilities and explain session state               |

Orientation is short and woven into later scenarios. Foundations are modular: a developer can demonstrate existing web/programming skills; a complete beginner receives the necessary explanations and practice. C and deep memory material are prerequisites for low-level specialisms, not a gate before introductory web security.

## Core security and specialist depth

| Domain                                      | Proposed chapters                                                                                                                                                                                                                                                                                                                                                                                               | Practical outcome                                                                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 07 Identity and access                      | Identity, authentication and authorisation; account and session lifecycles; password verification and recovery; MFA and passkeys; access-control models and object permissions; tokens and delegated access; federation and single sign-on; service identities and secrets; enterprise identity and Active Directory                                                                                            | Design and test permissions, distinguish identity protocols and assess account lifecycle weaknesses                                     |
| 08 Cryptography and trust                   | Threat models and security goals; randomness and entropy; hashes and password derivation; symmetric encryption and authenticated encryption; public keys, signatures and key exchange; key management and PKI; TLS in practice; protocol failures and implementation pitfalls; post-quantum concepts and migration                                                                                              | Choose an appropriate established primitive, explain its assumptions and avoid inventing production cryptography                        |
| 09 Application security                     | Threat modelling and attack-surface analysis; access-control failures; authentication/session failures; SQL/NoSQL and command injection; XSS and output handling; CSRF and browser request boundaries; path/file/upload handling; SSRF and server-side trust; unsafe parsing, deserialisation and templates; business logic and race conditions; API security; proxy, cache and request interpretation failures | Reproduce a defect in an owned lab, explain the cause, implement a repair and verify legitimate behaviour                               |
| 10 Secure development and assurance         | Security requirements and architecture; input/data-flow analysis; code review; secure defaults and error handling; dependency and supply-chain security; build pipelines and provenance; secrets in development; testing and fuzzing; vulnerability triage and reporting; formal reasoning, specifications and security properties                                                                              | Produce evidence that a change enforces its intended security property rather than merely passing a scanner                             |
| 11 Infrastructure and cloud                 | Network segmentation and firewalls; host hardening; remote access; backup and recovery architecture; cloud shared responsibility; cloud IAM and resource policy; storage and network exposure; container security; orchestration security; infrastructure as code and drift; distributed systems trust and availability                                                                                         | Review and improve a small deployment with explicit boundaries, identity and recovery assumptions                                       |
| 12 Security operations and detection        | Telemetry and logging design; normal behaviour and baselines; querying and correlating events; network and endpoint observations; adversary behaviour and ATT&CK; detection hypotheses and rules; alert triage and false positives; vulnerability/exposure management; threat intelligence quality; hunting and operational handover                                                                            | Investigate an alert, cite evidence, write a bounded detection and explain its blind spots                                              |
| 13 Incident response and forensics          | Incident preparation and communication; triage and scoping; containment tradeoffs; collection and evidence integrity; filesystem artefacts; memory concepts and artefacts; network and log timelines; acquisition limits and anti-forensic uncertainty; eradication, recovery and lessons learned                                                                                                               | Construct a supported incident timeline and response plan without treating every suspicious artefact as proof                           |
| 14 Authorised security assessment           | Rules of engagement and scope; reconnaissance and enumeration in assigned environments; attack-surface mapping; manual vulnerability validation; controlled host assessment; identity/network assessment; exploitation concepts and impact validation; reporting and remediation verification; assessment limitations and handover                                                                              | Assess a supplied environment within scope and deliver a reproducible, prioritised report                                               |
| 15 Reverse engineering and malware analysis | Binary formats and assembly; static analysis; debugging and dynamic analysis; memory-safety failures and mitigations; malicious-code behaviour; unpacking/obfuscation concepts; controlled malware-analysis methods; evidence-based reporting                                                                                                                                                                   | Explain the behaviour of a supplied training binary and document supported conclusions in a reviewed analysis environment               |
| 16 People, organisations and privacy        | Human factors and usable security; social-engineering mechanisms and resistance; organisational risk; policy and governance; asset/supplier management; privacy and data lifecycle; law and regulation by jurisdiction; resilience and business continuity; security communication and programme evaluation                                                                                                     | Make an evidence-based recommendation that considers people, business constraints and jurisdiction                                      |
| 17 Specialist and emerging systems          | Mobile application/platform security; wireless security beyond basics; hardware and firmware; physical security and side channels; telecommunications; operational technology and cyber-physical safety; advanced distributed systems; AI/ML system security; advanced formal methods                                                                                                                           | Explain each area's distinct assumptions and pursue a reviewed specialist route rather than assuming web-security techniques generalise |

Domains 07–16 include introductory core material and deeper branches. Domain 17 is a collection of substantial future tracks, not a promise that one survey chapter provides professional proficiency in each. Hardware, mobile, operational technology and telecommunications need their own reviewers and environments. Use benign training samples for the initial reverse-engineering path; live malware handling is a separately reviewed future capability.

Cross-cutting topics recur with explicit links: privacy, ethics, mathematical assumptions, evidence quality, availability, human factors, architecture, verification and communication. Tools are introduced at the point a concept needs them; a product's command syntax is not itself a curriculum.

## Prerequisite structure

```mermaid
flowchart TD
  O[Orientation and security thinking] --> C[Computing foundations]
  C --> N[Networking]
  C --> S[Operating systems]
  C --> P[Programming and data]
  N --> W[Web foundations]
  P --> W
  S --> I[Identity and access]
  W --> I
  N --> K[Cryptography and trust]
  I --> A[Application security]
  A --> D[Secure development]
  N --> F[Infrastructure and cloud]
  S --> F
  I --> F
  N --> B[Security operations]
  S --> B
  B --> R[Incident response and forensics]
  A --> T[Authorised assessment]
  F --> T
  P --> M[Reverse engineering]
  S --> M
  O --> H[People organisations and privacy]
```

This is an orientation diagram. Store the real prerequisites at skill/lesson level, distinguish required from recommended edges, reject cycles and check each path's prerequisite closure. Cryptographic depth has its own modular arithmetic/probability prerequisites; introductory TLS does not require the whole advanced cryptography path. Enterprise identity depends on Windows and networking; an access-control introduction does not.

## Learning paths

| Path                          | Entry and route                                                      | Capstone evidence                                                                         |
| ----------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Start from zero               | 01 → selected 02–06 → introductory 07/08/16 → introductory 09 and 12 | Trace a request, explain access rights, repair a permission defect and interpret its logs |
| Secure application developer  | Diagnostic → 06/07 → 09/10 → relevant 08/11                          | Threat model, repair and test an application, then write a concise security review        |
| Security operations analyst   | Foundation networking/OS/identity → 11/12 → 13/16                    | Triage an alert, correlate evidence, write a detection and produce an incident handover   |
| Application security assessor | Foundation web/identity/OS → 09/10 → 14                              | Assess a small supplied application, justify findings and verify repairs                  |
| Incident investigator         | Networking/OS/programming → 12/13 → relevant 15/16                   | Build an evidence-backed timeline with explicit alternative explanations                  |
| Cloud security engineer       | Foundation networking/OS/identity → 08/10/11 → 12/16                 | Review a deployment, correct resource policies and demonstrate detection/recovery         |
| Low-level security            | Computing/C/OS → deep 08 and 15 → selected 17                        | Analyse a training binary and explain a defect, mitigation and remaining limitations      |

Paths describe capabilities, not guaranteed job eligibility. Include communication and risk exercises in technical tracks. Add deeper governance, mobile, hardware and operational-technology paths only with the domain-specific review and lab support they need.

## First complete chapter

**Identity and access: who may do what?**

Use a fictional team document service with two ordinary users, an administrator and documents assigned to projects. Provide foundation bridge lessons covering HTTP requests, identifiers, sessions and server-side code. Early models are explicitly labelled simulations. Later tests run against an isolated real service.

| Lesson                                     | Outcome                                                           | Activity and evidence                                                         |
| ------------------------------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Identity, authentication and authorisation | Distinguish three questions using concrete requests               | Classify scenarios and explain why a logged-in user can still lack permission |
| Following a session                        | Trace the session identifier from browser to server-side identity | Annotate a request timeline and identify what is and is not trusted           |
| Subjects, actions and resources            | Model permission decisions explicitly                             | Build a permission matrix from a short requirement                            |
| Frontend and server boundaries             | Explain why hiding a button does not enforce permission           | Compare UI state with service decisions in a bounded simulation               |
| Object-level access                        | Identify missing resource ownership or membership checks          | Investigate a lab request using assigned synthetic users/documents            |
| Roles and contextual permission            | Explain why an admin flag alone does not model every rule         | Test project membership, ownership and role combinations                      |
| Implementing a repair                      | Enforce the model at the trusted decision point                   | Repair a small handler; run allowed and denied cases                          |
| Testing the boundary                       | Demonstrate a repair without breaking legitimate use              | Test anonymous, own-resource, other-resource and role cases                   |
| Evidence and detection                     | Separate a denied request from evidence of an intrusion           | Read synthetic audit records; explain missing context                         |
| Independent challenge                      | Apply the concept to a different resource model                   | Solve a fresh scenario and supply cause, impact, repair and test evidence     |

The assessment must include valid owner access, denied cross-user access, unauthenticated behaviour, intended administrative access and any project-membership cases taught. A blanket denial must not pass. Authorised testing is confined to the assigned environment. The explanatory draft must cite the relevant access-control requirements in a pinned ASVS release and appropriate WSTG tests before publication.

## Coverage ledger

For every chapter, track: source sections; desired introductory/intermediate/advanced depth; prerequisites; missing bridge lessons; theory status; experiment status; guided practice status; independent assessment status; reviewer; applicable platform/version; last verification; next review trigger.

Start by auditing coverage against all CyBOK knowledge areas, including those easily neglected in a hacking-focused site: privacy, human factors, law, formal methods, hardware, telecommunications and cyber-physical systems. This outline identifies their homes but does not establish that their actual teaching coverage is complete.
