import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PreviewState } from '../core/preview-state';

const chapters = [
  {
    id: '01',
    group: 'Foundations',
    title: 'Security thinking',
    description: 'Assets, trust boundaries and the questions worth asking.',
    topics: [
      'Assets and security properties',
      'Threats, vulnerabilities and risk',
      'Trust boundaries',
      'Evidence and uncertainty',
    ],
  },
  {
    id: '02',
    group: 'Foundations',
    title: 'Computing foundations',
    description: 'Files, processes, memory and the operating system.',
    topics: [
      'Representation and formats',
      'Processes and memory',
      'Operating systems',
      'Virtualisation',
    ],
  },
  {
    id: '03',
    group: 'Foundations',
    title: 'Networks & the internet',
    description: 'Follow a connection from one machine to another.',
    topics: ['Addresses and routing', 'TCP and UDP', 'DNS', 'Packet analysis'],
  },
  {
    id: '04',
    group: 'Foundations',
    title: 'Operating systems',
    description: 'Users, permissions, services and logs on Linux and Windows.',
    topics: ['Linux permissions', 'Services and logs', 'Windows security', 'System recovery'],
  },
  {
    id: '05',
    group: 'Foundations',
    title: 'Programming & data',
    description: 'Read the code. Follow the input. Understand the result.',
    topics: [
      'Programming and debugging',
      'Python and structured data',
      'SQL',
      'Memory foundations',
    ],
  },
  {
    id: '06',
    group: 'Foundations',
    title: 'The web & the browser',
    description: 'Requests, sessions, origins and the boundaries between them.',
    topics: ['HTTP', 'Cookies and sessions', 'Browser origins', 'APIs and intermediaries'],
  },
  {
    id: '07',
    group: 'Core security',
    title: 'Identity & access',
    description: 'Who is making the request? What are they allowed to do?',
    topics: [
      'Identity and authentication',
      'Sessions',
      'Access-control models',
      'Object-level permissions',
    ],
  },
  {
    id: '08',
    group: 'Core security',
    title: 'Cryptography & trust',
    description: 'The properties and assumptions behind cryptographic tools.',
    topics: ['Randomness', 'Hashes', 'Authenticated encryption', 'Keys and trust'],
  },
  {
    id: '09',
    group: 'Core security',
    title: 'Application security',
    description: 'Investigate failures at the boundaries of an application.',
    topics: ['Threat modelling', 'Injection', 'Browser security', 'Business logic'],
  },
  {
    id: '10',
    group: 'Core security',
    title: 'Secure development',
    description: 'Design, review and verify the security of software.',
    topics: ['Security requirements', 'Code review', 'Supply chains', 'Verification'],
  },
  {
    id: '11',
    group: 'Core security',
    title: 'Infrastructure & cloud',
    description: 'Secure the systems an application depends on.',
    topics: ['Segmentation', 'Cloud identity', 'Containers', 'Recovery'],
  },
  {
    id: '12',
    group: 'Core security',
    title: 'Detection & security operations',
    description: 'Find useful evidence in the noise of a running system.',
    topics: ['Telemetry', 'Detection rules', 'Alert triage', 'Operational handover'],
  },
  {
    id: '13',
    group: 'Specialisms',
    title: 'Incident response & forensics',
    description: 'Build a supported account of what happened.',
    topics: ['Triage and scope', 'Evidence integrity', 'Timelines', 'Recovery'],
  },
  {
    id: '14',
    group: 'Specialisms',
    title: 'Authorised assessment',
    description: 'Test a supplied system within a defined scope.',
    topics: ['Rules of engagement', 'Validation', 'Impact', 'Reporting'],
  },
  {
    id: '15',
    group: 'Specialisms',
    title: 'Reverse engineering',
    description: 'Understand the behaviour of a training binary.',
    topics: ['Assembly', 'Static analysis', 'Debugging', 'Memory safety'],
  },
  {
    id: '16',
    group: 'Specialisms',
    title: 'People, risk & privacy',
    description: 'Security decisions in their human and organisational context.',
    topics: ['Usable security', 'Governance', 'Privacy', 'Communication'],
  },
  {
    id: '17',
    group: 'Specialisms',
    title: 'Specialist systems',
    description: 'Explore the assumptions of mobile, hardware, OT and AI systems.',
    topics: ['Mobile systems', 'Hardware', 'Cyber-physical systems', 'AI system security'],
  },
];

@Component({ imports: [RouterLink, FormsModule], templateUrl: './curriculum.html' })
export class Curriculum {
  readonly preview = inject(PreviewState);
  readonly query = signal('');
  readonly group = signal('All chapters');
  readonly expanded = signal<string | null>(null);
  readonly groups = ['All chapters', 'Foundations', 'Core security', 'Specialisms'];
  readonly filtered = computed(() =>
    chapters.filter(
      (chapter) =>
        (this.group() === 'All chapters' || chapter.group === this.group()) &&
        `${chapter.title} ${chapter.description} ${chapter.topics.join(' ')}`
          .toLowerCase()
          .includes(this.query().toLowerCase().trim()),
    ),
  );
  toggle(id: string) {
    this.expanded.update((current) => (current === id ? null : id));
  }
  clear() {
    this.query.set('');
    this.group.set('All chapters');
  }
}
