export type RepoCategory =
  | 'Algorithms & DSA'
  | 'Design Patterns'
  | 'Go & Backend'
  | 'Web & Demos';

export interface GitHubRepoItem {
  name: string;
  title: string;
  description: string;
  language: 'Java' | 'Go' | 'TypeScript' | 'JavaScript' | 'HTML' | 'Markdown';
  category: RepoCategory;
  url: string;
  liveUrl?: string;
  featured?: boolean;
  highlight?: string;
}

export const REPO_CATEGORIES: ('All' | RepoCategory)[] = [
  'All',
  'Algorithms & DSA',
  'Design Patterns',
  'Go & Backend',
  'Web & Demos',
];

export const LANGUAGE_COLORS: Record<GitHubRepoItem['language'], string> = {
  Java: '#fb923c',
  Go: '#38bdf8',
  TypeScript: '#60a5fa',
  JavaScript: '#fbbf24',
  HTML: '#f472b6',
  Markdown: '#a1a1aa',
};

export const GITHUB_REPOS: GitHubRepoItem[] = [
  // Top highlights & flagship repos first
  {
    name: 'loandesk',
    title: 'LoanDesk (Go Concurrency)',
    description:
      'Concurrent library book-lending CLI & six Go concurrency exercises tested with worker pools and go test -race.',
    language: 'Go',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/loandesk',
    highlight: 'Worker pools · -race tested',
  },
  {
    name: 'divide-and-conquer-algorithms',
    title: 'Divide & Conquer Algorithms',
    description:
      'Java 17 MergeSort, QuickSort, and QuickSelect with JUnit 5 tests, performance benchmarks, recursion depth analysis, and plots.',
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/divide-and-conquer-algorithms',
    highlight: 'JUnit 5 · Benchmarks',
  },
  {
    name: 'edit-distance-kmp',
    title: 'Edit Distance & KMP Search',
    description:
      'Dynamic programming Edit Distance (3 variants) plus Naive and Knuth-Morris-Pratt string search with 14 JUnit 5 tests, CSV metrics, and report.',
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/edit-distance-kmp',
    highlight: '14 JUnit tests · Report',
  },
  {
    name: 'graph-algorithms-benchmark',
    title: 'Graph Algorithms Benchmark',
    description:
      'DSU, Kruskal, Prim, Kosaraju, iterative Tarjan, Kahn topological sort, and DAG shortest paths with 104 JUnit 5 tests & GitHub Actions CI.',
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/graph-algorithms-benchmark',
    featured: true,
    highlight: '104 JUnit tests · CI',
  },
  {
    name: 'data-structures-from-scratch',
    title: 'Data Structures from Scratch',
    description:
      'Zero-dependency DynamicArray, MyLinkedList, and MinHeap in Java 17 with operation counters, JOL memory analysis, and 30 JUnit 5 tests.',
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/data-structures-from-scratch',
    featured: true,
    highlight: 'JOL memory · 30 tests',
  },
  {
    name: 'school-management-system',
    title: 'School Management System',
    description:
      'Pure Java 17 console platform uniting six GoF design patterns (Factory, Builder, Facade, Decorator, Strategy, Observer) with 13 test suites.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/school-management-system',
    featured: true,
    highlight: '6 GoF patterns · Team of 3',
  },
  {
    name: 'discover-kazakhstan',
    title: 'Discover Kazakhstan',
    description:
      'Multi-page responsive travel website showcasing destinations across Kazakhstan, built with HTML, CSS, and Bootstrap.',
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/discover-kazakhstan',
    liveUrl: 'https://adilzhandev.github.io/discover-kazakhstan/',
    highlight: 'Live Demo',
  },
  {
    name: 'backend-learning',
    title: 'Backend Learning Log',
    description:
      'Structured backend engineering log covering fundamentals, Java, Spring Boot, MongoDB, Node.js, and Go with runnable examples.',
    language: 'Java',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/backend-learning',
    highlight: 'Multi-stack notes',
  },
  {
    name: 'spring-boot-learning',
    title: 'Spring Boot Learning',
    description:
      'Step-by-step Spring Boot practice covering REST APIs, Spring Data JPA, Security, automated testing, and Docker.',
    language: 'Java',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/spring-boot-learning',
  },

  // GoF Design Patterns series
  {
    name: 'strategy-pattern-navigation',
    title: 'Strategy Pattern — Navigation',
    description:
      'Java 17 navigation system with car, walking, and cycling route estimation and runtime strategy switching.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/strategy-pattern-navigation',
  },
  {
    name: 'facade-pattern-order-processing',
    title: 'Facade Pattern — Order Processing',
    description:
      'Java 17 Facade pattern implementation coordinating independent subsystems with transactional rollback support.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/facade-pattern-order-processing',
  },
  {
    name: 'bridge-pattern-shapes-renderers',
    title: 'Bridge Pattern — Shapes & Renderers',
    description:
      'Java 17 Shape × Renderer decoupling with runtime renderer switching and an extensible AsciiRenderer.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/bridge-pattern-shapes-renderers',
  },
  {
    name: 'factory-pattern-logistics',
    title: 'Factory & Abstract Factory',
    description:
      'Java 17 Factory Method for road and sea logistics paired with Abstract Factory for Windows and macOS UI components.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/factory-pattern-logistics',
  },
  {
    name: 'builder-pattern-pc-configurator',
    title: 'Builder Pattern — PC Configurator',
    description:
      'Step-by-step PC configuration in Java 17 with Gaming and Office builders, validation rules, and reusable construction logic.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/builder-pattern-pc-configurator',
  },
  {
    name: 'visitor-pattern-filesystem',
    title: 'Visitor Pattern — Virtual Filesystem',
    description:
      'In-memory hierarchical file system in Java 17 with three independent operations implemented cleanly as visitors.',
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/visitor-pattern-filesystem',
  },

  // Go & Backend series
  {
    name: 'golang-learning',
    title: 'Go Learning Lab',
    description:
      'Hands-on Go modules exploring structs, interfaces, goroutines, channels, net/http APIs, and unit testing.',
    language: 'Go',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/golang-learning',
  },
  {
    name: 'ap1-assignment1',
    title: 'Go CLI Exercises (AP1)',
    description:
      'Advanced Programming 1 assignment in Go featuring modular CLI problem-solving tasks.',
    language: 'Go',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/ap1-assignment1',
  },
  {
    name: 'java-learning',
    title: 'Core Java Lab',
    description:
      'Core Java exercises covering OOP, collections, generics, streams, exception handling, concurrency, and testing.',
    language: 'Java',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/java-learning',
  },
  {
    name: 'nodejs-learning',
    title: 'Node.js & Express Lab',
    description:
      'Backend practice with Node.js modules, async/await, Express REST APIs, database integration, auth, and testing.',
    language: 'JavaScript',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/nodejs-learning',
  },
  {
    name: 'mongodb-learning',
    title: 'MongoDB Practice',
    description:
      'Document database exercises covering CRUD operations, queries, indexing, aggregation pipelines, and schema design.',
    language: 'JavaScript',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/mongodb-learning',
  },
  {
    name: 'backend-fundamentals',
    title: 'Backend Fundamentals Notes',
    description:
      'Engineering notes on HTTP, REST API design, authentication, OpenAPI, Postman workflows, databases, and security.',
    language: 'Markdown',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/backend-fundamentals',
  },

  // Web & Live Demos
  {
    name: 'adilzhandev.github.io',
    title: 'CLI Developer Portfolio',
    description:
      'This site — modern dark-minimal React + TypeScript portfolio with a live interactive Hero Terminal and ⌘K command menu.',
    language: 'TypeScript',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/adilzhandev.github.io',
    liveUrl: 'https://adilzhandev.github.io/',
    highlight: 'Live Site',
  },
  {
    name: 'form-validation',
    title: 'Interactive Form Validation',
    description:
      'Responsive contact and registration forms with HTML5 validation, Bootstrap 5, real-time feedback, and password matching.',
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/form-validation',
    liveUrl: 'https://adilzhandev.github.io/form-validation/',
  },
  {
    name: 'javascript-dom-basics',
    title: 'JavaScript DOM & Events',
    description:
      'Interactive web exercises demonstrating vanilla JavaScript DOM manipulation, dynamic styling, and event handling.',
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/javascript-dom-basics',
    liveUrl: 'https://adilzhandev.github.io/javascript-dom-basics/',
  },
  {
    name: 'jquery-animations',
    title: 'jQuery Animations & Mini-App',
    description:
      'Interactive jQuery selectors, visual effects, DOM manipulation, and a bouncing-ball animation mini-project.',
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/jquery-animations',
    liveUrl: 'https://adilzhandev.github.io/jquery-animations/',
  },
  {
    name: 'flexbox-grid-portfolio',
    title: 'Flexbox & CSS Grid Layout',
    description:
      'Responsive personal website built from scratch with plain HTML, CSS Flexbox, and CSS Grid without frameworks.',
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/flexbox-grid-portfolio',
    liveUrl: 'https://adilzhandev.github.io/flexbox-grid-portfolio/',
  },
  {
    name: 'html-css-basics',
    title: 'HTML & CSS Web Pages',
    description:
      'Four responsive web pages featuring a personal profile, div-based layout, tribute page, and interactive feedback form.',
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/html-css-basics',
    liveUrl: 'https://adilzhandev.github.io/html-css-basics/',
  },
];
