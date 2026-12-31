export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  dates: string;
  duration: string;
  location: string;
  commitHash: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  fileId: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'Java / Algorithms' | 'Java / Architecture' | 'Full-Stack / AI';
  context: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  githubUrl?: string;
  isJavaMaven?: boolean;
  mvnTestSuite?: {
    className: string;
    testsRun: number;
    timeSec: string;
    note: string;
  };
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  credentialUrl: string;
  summary: string;
  tags: string[];
}

export interface GitCommitItem {
  hash: string;
  date: string;
  branch?: string;
  tag?: string;
  message: string;
  details: string;
}

export const PROFILE = {
  fullName: 'Adilzhan Kuandykov',
  firstName: 'Adilzhan',
  handle: 'adilzhandev',
  promptUser: 'adilzhan',
  promptHost: 'aitu',
  role: 'Java Backend Intern Candidate',
  headline: 'Java Backend Intern Candidate | Software Engineering Student @ AITU | Java, Spring, OOP, SQL, Git',
  shortBio:
    "2nd-year Software Engineering student at Astana IT University focused on Java 17 backend engineering, algorithms, clean OOP design, and automated testing.",
  location: 'Astana, Kazakhstan',
  workPreference: 'Astana · On-site / Hybrid / Remote',
  openToWork: true,
  university: 'Astana IT University',
  universityShort: 'AITU',
  degree: "Bachelor's degree, Computer Software Engineering",
  studyDates: 'Sep 2025 – Jun 2028',
  yearLabel: '2nd-Year Student',
  gpa: '3.33 / 4.0',
  socialGpa: '4.0 / 4.0',
  activities: ['University Basketball Club', 'University Volunteer', 'Chess'],

  // Public contact links (feel free to add email, telegram, or resumeUrl anytime!)
  links: {
    github: 'https://github.com/adilzhandev',
    linkedin: 'https://www.linkedin.com/in/adilzhandev/',
    email: '' as string, // e.g. 'adilzhan@example.com'
    telegram: '' as string, // e.g. 'https://t.me/adilzhandev'
    resumeUrl: '' as string, // e.g. '/Adilzhan_Kuandykov_CV.pdf'
  },

  aboutParagraphs: [
    "I'm a 2nd-year Software Engineering student at Astana IT University, looking for a Java backend internship. I write Java 17, test what I build, and keep my code open on GitHub.",
    "I also taught mathematics online at Abay Academy, preparing students for UNT, selective school entrance exams, and math olympiads. Teaching trained me to break down hard problems and explain them clearly — which carries directly into code reviews, debugging, and teamwork.",
  ],

  aboutBullets: [
    'Implemented classic graph algorithms in Java 17 with 104 JUnit 5 tests, reproducible benchmarks, and GitHub Actions CI',
    'Built DynamicArray, LinkedList, and MinHeap from scratch without java.util collections, with 30 JUnit tests and JOL memory analysis',
    'Co-built a pure Java 17 school management app (team of 3), designing the Facade and Decorator layers across 6 design patterns',
    "Completed all 3 stages of a1qa's mentored QA automation program, finding 95% of bugs including every Critical and Major defect",
    'Built Tapsyrma, an AI platform matching businesses with student developers, at the HackAlem AI Hackathon',
  ],

  heroMetrics: [
    { value: '161+', label: 'Tests & Suites', detail: '104 Graph + 30 DSA + 14 KMP + 13 OOP' },
    { value: '95%', label: 'Bugs Caught @ a1qa', detail: '100% of Critical & Major defects' },
    { value: '27', label: 'Public GitHub Repos', detail: 'Java 17, Go, Patterns, Web & Demos' },
    { value: '4.0', label: 'Social GPA @ AITU', detail: '3.33 Academic GPA · Chess & Basketball' },
  ],

  currentlyLearning: ['Spring Data JPA', 'Hibernate', 'Docker'],

  skillGroups: [
    {
      category: 'Backend & Core',
      key: 'backend',
      colorVar: '--accent-peach',
      items: ['Java 17', 'Core Java', 'Spring Boot', 'OOP', 'REST APIs', 'SQL', 'PostgreSQL', 'Go'],
    },
    {
      category: 'Testing & Quality',
      key: 'testing',
      colorVar: '--accent-green',
      items: ['JUnit 5', 'Test Automation', 'UI Automated Tests', 'Postman API', 'Software Testing', 'Bug Tracking', 'Test Cases', 'Jira'],
    },
    {
      category: 'CS Fundamentals',
      key: 'fundamentals',
      colorVar: '--accent-blue',
      items: ['Data Structures & Algorithms', 'Graph Algorithms', 'Software Design Patterns', 'Complexity & JOL Memory Analysis', 'Mathematics'],
    },
    {
      category: 'Tooling & Infra',
      key: 'tooling',
      colorVar: '--accent-teal',
      items: ['Maven', 'Git', 'GitHub', 'GitHub Actions CI', 'Linux (Cisco Certified)'],
    },
    {
      category: 'Currently Learning',
      key: 'currentlyLearning',
      colorVar: '--accent-mauve',
      items: ['Spring Data JPA', 'Hibernate', 'Docker'],
    },
  ],

  languages: [
    { name: 'Kazakh', level: 'Native or bilingual proficiency', code: 'KZ', percent: 100 },
    { name: 'Russian', level: 'Native or bilingual proficiency', code: 'RU', percent: 100 },
    { name: 'English', level: 'Professional working proficiency', code: 'EN', percent: 88 },
  ],

  experience: [
    {
      id: 'a1qa',
      role: 'Quality Assurance Engineer',
      company: 'a1qa',
      type: 'Internship',
      dates: 'Oct 2026 – Dec 2026',
      duration: '3 mos',
      location: 'Astana, Kazakhstan · Remote',
      commitHash: 'e7c4b12',
      metrics: [
        { label: 'Bugs Found', value: '95% (req: 50%)' },
        { label: 'Critical / Major', value: '100% caught' },
        { label: 'Stage 1 Exam', value: '90% (pass: 75%)' },
      ],
      highlights: [
        "Completed all 3 stages of a1qa's mentored training program for automation QA engineers: L1 group training, L2 one-on-one mentoring, and L3 automation testing.",
        'Found 95% of all bugs in the test application, including every Critical and Major defect (stage requirement: 50%). Ranked defects by severity and authored clear bug reports.',
        'Scored 90% on the Stage 1 final test (passing threshold: 75%).',
        'Built automated UI tests covering driver and element interactions, locators, waits, and validations.',
        'Completed core-skill tasks without AI tools, defended theory with a mentor in a live-coding session, passed qualification assessment, and applied code-review feedback.',
      ],
      skills: ['Java Development', 'Test Automation', 'Software Testing', 'Manual Testing', 'Postman API', 'Jira', 'Bug Tracking', 'Test Cases', 'Git', 'GitHub'],
    },
    {
      id: 'abay-academy',
      role: 'Mathematics Teacher',
      company: 'Abay Academy',
      type: 'Part-time',
      dates: 'May 2026 – Sep 2026',
      duration: '5 mos',
      location: 'Astana, Kazakhstan · Remote',
      commitHash: 'a39f0d8',
      metrics: [
        { label: 'Format', value: 'Group & 1-on-1' },
        { label: 'Tracks', value: 'UNT · RFMSh · BIL · NIS' },
      ],
      highlights: [
        'Taught mathematics online to high school students in both group and one-on-one sessions.',
        'Prepared students for the UNT (Unified National Testing), entrance exams to selective schools (RFMSh, BIL, NIS), and math olympiads.',
        "Designed structured lesson materials and practice tests tailored to each student's level and pace.",
      ],
      skills: ['Mathematics', 'Problem Solving', 'Analytical Skills', 'Critical Thinking'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'graph-algorithms',
      fileId: 'projects/graph-algorithms.md',
      slug: 'graph-algorithms-benchmark',
      name: 'Graph Algorithms Benchmark',
      tagline: 'Java 17 graph algorithms suite for city networks & DAG job scheduling with 104 JUnit 5 tests and CI.',
      category: 'Java / Algorithms',
      context: 'Design and Analysis of Algorithms · Astana IT University',
      description:
        'Java 17 implementation of classic graph algorithms applied to city network optimization and task scheduling, validated with stress tests up to 100,000 vertices and automated GitHub Actions CI.',
      highlights: [
        'Implemented DSU, Kruskal, Prim, Kosaraju, iterative Tarjan SCC, Kahn topological sort, and DAG shortest paths',
        'Built a task scheduler that constructs a condensation DAG and computes its critical path',
        'Verified correctness with 104 JUnit 5 tests covering edge cases and a 100,000-vertex path stress test',
        'Added reproducible benchmarks, GitHub Actions CI pipeline, and a written asymptotic complexity report',
      ],
      metrics: [
        { label: 'JUnit 5 Tests', value: '104 passing' },
        { label: 'Stress Scale', value: '100k vertices' },
        { label: 'Automation', value: 'GitHub Actions CI' },
      ],
      stack: ['Java 17', 'JUnit 5', 'Maven', 'GitHub Actions', 'Graph Theory', 'Benchmarks'],
      githubUrl: 'https://github.com/adilzhandev/graph-algorithms-benchmark',
      isJavaMaven: true,
      mvnTestSuite: {
        className: 'dev.adilzhan.graphs.GraphAlgorithmsSuiteTest',
        testsRun: 104,
        timeSec: '0.842 s',
        note: 'DSU · Kruskal · Prim · Tarjan · Kosaraju · Kahn · 100k-node DAG',
      },
    },
    {
      id: 'data-structures',
      fileId: 'projects/data-structures.md',
      slug: 'data-structures-from-scratch',
      name: 'Data Structures from Scratch',
      tagline: 'Zero-dependency DynamicArray, LinkedList & MinHeap in Java 17 with JOL memory layout analysis.',
      category: 'Java / Algorithms',
      context: 'Design and Analysis of Algorithms · Astana IT University',
      description:
        'Core data structures implemented from scratch in pure Java 17 without using java.util collections internally, paired with instrumentation counters and JVM object memory layout benchmarks.',
      highlights: [
        'Built DynamicArray, LinkedList, and MinHeap from first principles with zero java.util collections inside',
        'Instrumented every structure with operation counters (steps, element moves, comparisons) and reproducible benchmarks',
        "Performed JOL (Java Object Layout) memory footprint analysis and benchmarked n inserts vs Floyd's O(n) buildHeap",
        'Covered with 30 JUnit 5 unit tests and packaged with a clean Maven build',
      ],
      metrics: [
        { label: 'JUnit 5 Tests', value: '30 passing' },
        { label: 'Memory Tool', value: 'JOL Analysis' },
        { label: 'java.util deps', value: '0' },
      ],
      stack: ['Java 17', 'JUnit 5', 'Maven', 'JOL (JVM Memory)', 'DSA', 'Benchmarks'],
      githubUrl: 'https://github.com/adilzhandev/data-structures-from-scratch',
      isJavaMaven: true,
      mvnTestSuite: {
        className: 'dev.adilzhan.dsa.CustomCollectionsTest',
        testsRun: 30,
        timeSec: '0.318 s',
        note: 'DynamicArray · LinkedList · MinHeap · Floyd buildHeap · JOL',
      },
    },
    {
      id: 'school-management',
      fileId: 'projects/school-management.md',
      slug: 'school-management-system',
      name: 'School Management System',
      tagline: 'Pure Java 17 console platform uniting 6 GoF design patterns with zero external frameworks.',
      category: 'Java / Architecture',
      context: 'Software Design Patterns Final Project · Team of 3 · AITU',
      description:
        'Console school management application built by a team of three in pure Java 17 with no frameworks or external dependencies, handling users, courses, enrollment, grades, attendance, and reporting.',
      highlights: [
        'Integrated six GoF design patterns working cohesively: Factory Method, Builder, Facade, Decorator, Strategy, Observer',
        'Owned the Facade layer coordinating enrollment, grading, events, and reports, plus the Decorator chain extending student report outputs',
        'Engineered file-based persistence and verified system behavior with 13 structured test suites',
      ],
      metrics: [
        { label: 'Design Patterns', value: '6 GoF patterns' },
        { label: 'Test Suites', value: '13 passing' },
        { label: 'My Ownership', value: 'Facade & Decorator' },
      ],
      stack: ['Java 17', 'OOP', 'Design Patterns', 'File I/O', 'Unit Testing', 'Git'],
      githubUrl: 'https://github.com/adilzhandev/school-management-system',
      isJavaMaven: true,
      mvnTestSuite: {
        className: 'dev.adilzhan.school.FacadeAndDecoratorTest',
        testsRun: 13,
        timeSec: '0.194 s',
        note: 'Facade orchestration · Decorator reports · 6 GoF patterns',
      },
    },
    {
      id: 'tapsyrma-ai',
      fileId: 'projects/tapsyrma-ai.md',
      slug: 'tapsyrma-ai',
      name: 'Tapsyrma — AI Talent & Project Platform',
      tagline: 'AI-powered platform connecting businesses with student developers, built at HackAlem AI Hackathon.',
      category: 'Full-Stack / AI',
      context: 'HackAlem AI Hackathon · Astana Hub · Sep 2026',
      description:
        'Full-stack AI web application created with a hackathon team to bridge businesses and student developers on real-world engineering tasks.',
      highlights: [
        'AI-assisted task clarification that turns vague business briefs into structured technical requirements',
        'Smart project matching, team formation workflows, collaboration tools, and milestone progress tracking',
        'Built end-to-end under hackathon time pressure with FastAPI backend, SQLAlchemy/SQLite persistence, OpenAI API, and React + TypeScript UI',
      ],
      metrics: [
        { label: 'Event', value: 'HackAlem AI' },
        { label: 'Backend', value: 'Python / FastAPI' },
        { label: 'AI Layer', value: 'OpenAI API' },
      ],
      stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'SQLite', 'OpenAI API'],
    },
  ] as ProjectItem[],

  certifications: [
    {
      id: 'cisco-linux',
      name: 'Linux Essentials',
      issuer: 'Cisco',
      issued: 'Nov 2026',
      credentialUrl: 'https://www.credly.com/badges/cc1466fa-8c89-42a1-9f5b-f47b6412ac8e/linked_in_profile',
      summary: 'Verified proficiency in Linux command-line fundamentals, filesystem navigation, permissions, shell scripting basics, and open-source concepts.',
      tags: ['Linux', 'CLI', 'Bash', 'Networking Basics'],
    },
    {
      id: 'hackalem-ai',
      name: 'HackAlem AI Hackathon',
      issuer: 'hackalemAI · Astana Hub',
      issued: 'Sep 2026',
      credentialId: 'CERT-20261014-CB22321E',
      credentialUrl: 'https://edu.astanahub.com/hackathons/df4743f5-c492-415c-b45a-1f13adb78e06/certificate/CERT-20261014-CB22321E',
      summary: 'Built Tapsyrma — an AI-powered platform matching businesses with student developers using Python, FastAPI, React, TypeScript, and OpenAI API.',
      tags: ['Hackathon', 'Full-Stack', 'AI Integration', 'Teamwork'],
    },
  ] as CertificationItem[],

  gitTimeline: [
    {
      hash: 'f91a20e',
      date: 'Dec 2026',
      branch: 'HEAD -> main',
      tag: 'open-to-work',
      message: 'feat(career): ready for Java Backend Internship (Astana / Remote)',
      details: 'Deepening Spring Data JPA, Hibernate & Docker; keeping all Java 17 code open on GitHub.',
    },
    {
      hash: 'e7c4b12',
      date: 'Oct–Dec 2026',
      tag: 'a1qa',
      message: 'feat(qa): completed 3-stage a1qa QA Automation Internship',
      details: 'Caught 95% of bugs (100% Critical & Major), 90% Stage 1 score, built automated UI tests in Java.',
    },
    {
      hash: 'c42d89a',
      date: 'Nov 2026',
      tag: 'cisco',
      message: 'chore(cert): earned Cisco Linux Essentials badge',
      details: 'Verified Linux CLI, permissions, process management, and shell fundamentals.',
    },
    {
      hash: '9b5e11c',
      date: 'Sep 2026',
      tag: 'hackalem-ai',
      message: 'feat(ai): shipped Tapsyrma at HackAlem AI Hackathon',
      details: 'FastAPI + React + TypeScript + OpenAI API platform connecting businesses with student devs.',
    },
    {
      hash: 'a39f0d8',
      date: 'May–Sep 2026',
      message: 'docs(teaching): Mathematics Teacher @ Abay Academy',
      details: 'Taught UNT, RFMSh/BIL/NIS entrance prep & math olympiads online (group & 1-on-1).',
    },
    {
      hash: '104a7e0',
      date: 'Sep 2025',
      tag: 'v1.0-aitu',
      message: 'init(aitu): started B.Sc. Computer Software Engineering @ Astana IT University',
      details: 'Academic GPA 3.33 / 4.0 · Social GPA 4.0 / 4.0 · Basketball Club, Volunteer, Chess.',
    },
  ] as GitCommitItem[],
};
