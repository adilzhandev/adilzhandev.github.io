import { LocalizedText } from './i18n';

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  type: LocalizedText;
  dates: LocalizedText;
  location: LocalizedText;
  commitHash: string;
  highlights: LocalizedText[];
  metrics: { label: LocalizedText; value: LocalizedText }[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  fileId: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  category: LocalizedText;
  context: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  metrics: { label: LocalizedText; value: LocalizedText }[];
  stack: string[];
  githubUrl?: string;
  isJavaMaven?: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issued: LocalizedText;
  credentialId?: string;
  credentialUrl: string;
  summary: LocalizedText;
  tags: string[];
}

export interface GitCommitItem {
  hash: string;
  date: LocalizedText;
  branch?: string;
  tag?: string;
  message: LocalizedText;
  details: LocalizedText;
}

export const PROFILE = {
  fullName: 'Adilzhan Kuandykov',
  firstName: 'Adilzhan',
  handle: 'adilzhandev',
  promptUser: 'adilzhan',
  promptHost: 'aitu',
  role: {
    en: 'Java Backend Intern Candidate',
    ru: 'Кандидат на стажировку Java Backend',
    kk: 'Java Backend тағылымдамасына үміткер',
  } as LocalizedText,
  location: {
    en: 'Astana, Kazakhstan',
    ru: 'Астана, Казахстан',
    kk: 'Астана, Қазақстан',
  } as LocalizedText,
  workPreference: {
    en: 'Astana · On-site / Hybrid / Remote',
    ru: 'Астана · Офис / Гибрид / Удалённо',
    kk: 'Астана · Офис / Гибрид / Қашықтан',
  } as LocalizedText,
  openToWork: true,
  university: 'Astana IT University',
  universityShort: 'AITU',
  degree: {
    en: "Bachelor's degree, Computer Software Engineering",
    ru: 'Бакалавриат, Computer Software Engineering',
    kk: 'Бакалавриат, Computer Software Engineering',
  } as LocalizedText,
  studyDates: {
    en: 'Sep 2025 – Jun 2028',
    ru: 'Сен 2025 – Июн 2028',
    kk: 'Қыр 2025 – Мау 2028',
  } as LocalizedText,
  yearLabel: {
    en: '2nd-Year Student',
    ru: 'Студент 2 курса',
    kk: '2-курс студенті',
  } as LocalizedText,
  gpa: '3.33 / 4.0',
  socialGpa: '4.0 / 4.0',
  activities: [
    { en: 'University Basketball Club', ru: 'Баскетбольный клуб AITU', kk: 'AITU баскетбол клубы' },
    { en: 'University Volunteer', ru: 'Волонтёр университета', kk: 'Университет еріктісі' },
    { en: 'Chess', ru: 'Шахматы', kk: 'Шахмат' },
  ] as LocalizedText[],

  // Public contact links
  links: {
    github: 'https://github.com/adilzhandev',
    linkedin: 'https://www.linkedin.com/in/adilzhandev/',
    email: '251581@astanait.edu.kz',
    phone: '+7 777 270 63 29',
    phoneHref: 'tel:+77772706329',
    telegram: '' as string,
    resumeUrl: '' as string,
  },

  aboutParagraphs: [
    {
      en: "I'm a 2nd-year Software Engineering student at Astana IT University, looking for a Java backend internship. I write Java 17, test what I build, and keep my code open on GitHub.",
      ru: 'Я студент 2 курса Software Engineering в Astana IT University, ищу стажировку в направлении Java Backend. Пишу на Java 17, проверяю свои решения тестами и держу проекты открытыми на GitHub.',
      kk: 'Мен Astana IT University-де Software Engineering мамандығының 2-курс студентімін, Java Backend бағытында тағылымдама іздеп жүрмін. Java 17 тілінде жазамын, кодымды тестпен тексеремін және барлық жобаларымды GitHub-та ашық ұстаймын.',
    },
    {
      en: 'I also taught mathematics online at Abay Academy, preparing students for UNT, selective school entrance exams, and math olympiads. Teaching trained me to break down hard problems and explain them clearly — which carries directly into code reviews, debugging, and teamwork.',
      ru: 'Также я преподавал математику онлайн в Abay Academy — готовил школьников к ЕНТ, поступлению в РФМШ, БИЛ и НИШ, а также к олимпиадам. Преподавание научило раскладывать сложные задачи по полочкам и объяснять просто — это сильно помогает на код-ревью, при отладке и в командной работе.',
      kk: 'Сонымен қатар Abay Academy-де онлайн математика пәнінен сабақ бердім — оқушыларды ҰБТ-ға, РФММ, БИЛ және НЗМ емтихандарына, олимпиадаларға дайындадым. Ұстаздық тәжірибе күрделі есептерді бөлшектеп, түсінікті жеткізуге үйретті — бұл код-ревью мен командалық жұмыста үлкен көмек береді.',
    },
  ] as LocalizedText[],

  heroMetrics: [
    {
      value: '161+',
      label: { en: 'Tests & Suites', ru: 'Тестов и сьютов', kk: 'Тесттер мен сьюттер' },
      detail: {
        en: '104 Graph + 30 DSA + 14 KMP + 13 OOP',
        ru: '104 графы + 30 DSA + 14 KMP + 13 ООП',
        kk: '104 граф + 30 DSA + 14 KMP + 13 OOP',
      },
    },
    {
      value: '95%',
      label: { en: 'Bugs Caught @ a1qa', ru: 'Багов найдено в a1qa', kk: 'a1qa-да табылған ақаулар' },
      detail: {
        en: '100% of Critical & Major defects',
        ru: '100% Critical и Major дефектов',
        kk: 'Барлық Critical және Major ақаулар',
      },
    },
    {
      value: '27',
      label: { en: 'Public GitHub Repos', ru: 'Репозиториев на GitHub', kk: 'GitHub репозиторийлері' },
      detail: {
        en: 'Java 17, Go, Patterns, Web & Demos',
        ru: 'Java 17, Go, паттерны, веб и демо',
        kk: 'Java 17, Go, паттерндер, веб және демо',
      },
    },
    {
      value: '4.0',
      label: { en: 'Social GPA @ AITU', ru: 'Social GPA в AITU', kk: 'AITU-дағы Social GPA' },
      detail: {
        en: '3.33 Academic GPA · Chess & Basketball',
        ru: '3.33 Academic GPA · Шахматы и баскетбол',
        kk: '3.33 Academic GPA · Шахмат және баскетбол',
      },
    },
  ],

  currentlyLearning: ['Spring Data JPA', 'Hibernate', 'Docker'],

  skillGroups: [
    {
      category: { en: 'Backend & Core', ru: 'Бэкенд и база', kk: 'Бэкенд және негізгі стек' } as LocalizedText,
      key: 'backend',
      items: ['Java 17', 'Core Java', 'Spring Boot', 'OOP', 'REST APIs', 'SQL', 'PostgreSQL', 'Go'],
    },
    {
      category: { en: 'Testing & Quality', ru: 'Тестирование и QA', kk: 'Тестілеу және QA' } as LocalizedText,
      key: 'testing',
      items: ['JUnit 5', 'Test Automation', 'UI Automated Tests', 'Postman API', 'Software Testing', 'Bug Tracking', 'Test Cases', 'Jira'],
    },
    {
      category: { en: 'CS Fundamentals', ru: 'Фундамент CS', kk: 'CS іргетасы' } as LocalizedText,
      key: 'fundamentals',
      items: ['Data Structures & Algorithms', 'Graph Algorithms', 'Software Design Patterns', 'Complexity & JOL Memory Analysis', 'Mathematics'],
    },
    {
      category: { en: 'Tooling & Infra', ru: 'Инструменты и Linux', kk: 'Құралдар және Linux' } as LocalizedText,
      key: 'tooling',
      items: ['Maven', 'Git', 'GitHub', 'GitHub Actions CI', 'Linux (Cisco Certified)'],
    },
    {
      category: { en: 'Currently Learning', ru: 'Сейчас изучаю', kk: 'Қазір үйреніп жатырмын' } as LocalizedText,
      key: 'currentlyLearning',
      items: ['Spring Data JPA', 'Hibernate', 'Docker'],
    },
  ],

  languages: [
    {
      name: { en: 'Kazakh', ru: 'Казахский', kk: 'Қазақ тілі' } as LocalizedText,
      shortLevel: { en: 'Native', ru: 'Родной', kk: 'Ана тілі' } as LocalizedText,
      code: 'KZ',
    },
    {
      name: { en: 'Russian', ru: 'Русский', kk: 'Орыс тілі' } as LocalizedText,
      shortLevel: { en: 'Native', ru: 'Родной', kk: 'Еркін' } as LocalizedText,
      code: 'RU',
    },
    {
      name: { en: 'English', ru: 'Английский', kk: 'Ағылшын тілі' } as LocalizedText,
      shortLevel: { en: 'Professional', ru: 'Профессиональный', kk: 'Кәсіби' } as LocalizedText,
      code: 'EN',
    },
  ],

  experience: [
    {
      id: 'a1qa',
      role: {
        en: 'Quality Assurance Engineer',
        ru: 'Инженер по обеспечению качества (QA Automation)',
        kk: 'Сапаны қамтамасыз ету инженері (QA Automation)',
      },
      company: 'a1qa',
      type: { en: 'Internship', ru: 'Стажировка', kk: 'Тағылымдама' },
      dates: { en: 'Oct 2026 – Dec 2026', ru: 'Окт 2026 – Дек 2026', kk: 'Қаз 2026 – Жел 2026' },
      location: {
        en: 'Astana, Kazakhstan · Remote',
        ru: 'Астана, Казахстан · Удалённо',
        kk: 'Астана, Қазақстан · Қашықтан',
      },
      commitHash: 'e7c4b12',
      metrics: [
        {
          label: { en: 'Bugs Found', ru: 'Найдено багов', kk: 'Табылған ақаулар' },
          value: { en: '95% (req: 50%)', ru: '95% (порог: 50%)', kk: '95% (талап: 50%)' },
        },
        {
          label: { en: 'Critical / Major', ru: 'Critical / Major', kk: 'Critical / Major' },
          value: { en: '100% caught', ru: '100% найдено', kk: '100% табылды' },
        },
        {
          label: { en: 'Stage 1 Exam', ru: 'Экзамен этапа 1', kk: '1-кезең емтиханы' },
          value: { en: '90% (pass: 75%)', ru: '90% (проходной: 75%)', kk: '90% (шегі: 75%)' },
        },
      ],
      highlights: [
        {
          en: "Completed all 3 stages of a1qa's mentored training program for automation QA engineers: L1 group training, L2 one-on-one mentoring, and L3 automation testing.",
          ru: 'Прошёл все 3 этапа менторской программы подготовки QA-автоматизаторов в a1qa: групповое обучение (L1), индивидуальное менторство (L2) и автоматизация тестирования (L3).',
          kk: 'a1qa компаниясының автоматтандырылған QA инженерлерін даярлау бағдарламасының барлық 3 кезеңінен өттім: L1 топтық оқу, L2 ментормен жеке жұмыс және L3 тестілеуді автоматтандыру.',
        },
        {
          en: 'Found 95% of all bugs in the test application, including every Critical and Major defect (stage requirement: 50%). Ranked defects by severity and authored clear bug reports.',
          ru: 'Нашёл 95% всех багов в тестовом приложении, включая 100% критических и major-дефектов (при требовании этапа 50%). Приоритизировал баги по severity и оформлял чёткие баг-репорты.',
          kk: 'Тестілік қосымшадағы барлық ақаулардың 95%-ын, соның ішінде барлық Critical және Major қателерді таптым (кезең талабы — 50%). Ақауларды маңыздылығы бойынша жіктеп, нақты баг-репорттар жаздым.',
        },
        {
          en: 'Scored 90% on the Stage 1 final test (passing threshold: 75%).',
          ru: 'Сдал итоговый экзамен первого этапа на 90% (при проходном балле 75%).',
          kk: '1-кезеңнің қорытынды емтиханынан 90% нәтиже көрсеттім (өту шегі — 75%).',
        },
        {
          en: 'Built automated UI tests covering driver and element interactions, locators, waits, and validations.',
          ru: 'Разрабатывал UI-автотесты: работа с драйвером и элементами, локаторы, ожидания и проверки.',
          kk: 'Драйвер мен элементтермен жұмыс, локаторлар, күтулер және тексерулерді қамтитын автоматтандырылған UI-тесттер жаздым.',
        },
        {
          en: 'Completed core-skill tasks without AI tools, defended theory with a mentor in a live-coding session, passed qualification assessment, and applied code-review feedback.',
          ru: 'Выполнял базовые практические задания без AI-инструментов, защитил теорию и live-coding перед ментором, прошёл квалификационную оценку и внедрял правки после код-ревью.',
          kk: 'Негізгі практикалық тапсырмаларды AI құралдарынсыз орындап, ментор алдында теория мен live-coding қорғадым, біліктілік бағалауынан өтіп, код-ревью ескертпелерін енгіздім.',
        },
      ],
      skills: ['Java Development', 'Test Automation', 'Software Testing', 'Manual Testing', 'Postman API', 'Jira', 'Bug Tracking', 'Test Cases', 'Git', 'GitHub'],
    },
    {
      id: 'abay-academy',
      role: {
        en: 'Mathematics Teacher',
        ru: 'Преподаватель математики',
        kk: 'Математика пәнінің мұғалімі',
      },
      company: 'Abay Academy',
      type: { en: 'Part-time', ru: 'Частичная занятость', kk: 'Жартылай жұмыс' },
      dates: { en: 'May 2026 – Sep 2026', ru: 'Май 2026 – Сен 2026', kk: 'Мам 2026 – Қыр 2026' },
      location: {
        en: 'Astana, Kazakhstan · Remote',
        ru: 'Астана, Казахстан · Удалённо',
        kk: 'Астана, Қазақстан · Қашықтан',
      },
      commitHash: 'a39f0d8',
      metrics: [
        {
          label: { en: 'Format', ru: 'Формат', kk: 'Формат' },
          value: { en: 'Group & 1-on-1', ru: 'Группы и 1-на-1', kk: 'Топтық және жеке' },
        },
        {
          label: { en: 'Tracks', ru: 'Направления', kk: 'Бағыттар' },
          value: { en: 'UNT · RFMSh · BIL · NIS', ru: 'ЕНТ · РФМШ · БИЛ · НИШ', kk: 'ҰБТ · РФММ · БИЛ · НЗМ' },
        },
      ],
      highlights: [
        {
          en: 'Taught mathematics online to high school students in both group and one-on-one sessions.',
          ru: 'Проводил онлайн-занятия по математике для старшеклассников в групповом и индивидуальном форматах.',
          kk: 'Жоғары сынып оқушыларына математикадан топтық және жеке онлайн сабақтар жүргіздім.',
        },
        {
          en: 'Prepared students for the UNT (Unified National Testing), entrance exams to selective schools (RFMSh, BIL, NIS), and math olympiads.',
          ru: 'Готовил учеников к ЕНТ, вступительным экзаменам в ведущие школы (РФМШ, БИЛ, НИШ) и математическим олимпиадам.',
          kk: 'Оқушыларды ҰБТ-ға, жетекші мектептердің (РФММ, БИЛ, НЗМ) түсу емтихандарына және математика олимпиадаларына дайындадым.',
        },
        {
          en: "Designed structured lesson materials and practice tests tailored to each student's level and pace.",
          ru: 'Разрабатывал структурированные конспекты и тренировочные тесты, адаптированные под уровень и темп каждого ученика.',
          kk: 'Әр оқушының деңгейі мен қарқынына бейімделген оқу материалдары мен практикалық тесттер құрастырдым.',
        },
      ],
      skills: ['Mathematics', 'Problem Solving', 'Analytical Skills', 'Critical Thinking'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'graph-algorithms',
      fileId: 'projects/graph-algorithms.md',
      slug: 'graph-algorithms-benchmark',
      name: {
        en: 'Graph Algorithms Benchmark',
        ru: 'Graph Algorithms Benchmark',
        kk: 'Graph Algorithms Benchmark',
      },
      tagline: {
        en: 'Java 17 graph algorithms suite for city networks & DAG job scheduling with 104 JUnit 5 tests and CI.',
        ru: 'Библиотека графовых алгоритмов на Java 17 для городских сетей и планирования задач в DAG со 104 JUnit 5 тестами и CI.',
        kk: 'Қалалық желілер мен DAG жоспарлауына арналған Java 17 граф алгоритмдері: 104 JUnit 5 тесті және CI.',
      },
      category: { en: 'Java / Algorithms', ru: 'Java / Алгоритмы', kk: 'Java / Алгоритмдер' },
      context: {
        en: 'Design and Analysis of Algorithms · AITU',
        ru: 'Алгоритмы и структуры данных · AITU',
        kk: 'Алгоритмдерді жобалау және талдау · AITU',
      },
      description: {
        en: 'Java 17 implementation of classic graph algorithms applied to city network optimization and task scheduling, validated with stress tests up to 100,000 vertices and automated GitHub Actions CI.',
        ru: 'Реализация классических графовых алгоритмов на Java 17 для оптимизации городских сетей и планирования задач — проверено стресс-тестами до 100 000 вершин и автоматическим CI в GitHub Actions.',
        kk: 'Қалалық желілерді оңтайландыру мен тапсырмаларды жоспарлауға арналған Java 17 граф алгоритмдері: 100 000 төбеге дейінгі стресс-тесттер және GitHub Actions CI арқылы тексерілген.',
      },
      highlights: [
        {
          en: 'Implemented DSU, Kruskal, Prim, Kosaraju, iterative Tarjan SCC, Kahn topological sort, and DAG shortest paths',
          ru: 'Реализовал DSU, алгоритмы Краскала, Прима, Косарайю, итеративный Тарьян (SCC), топологическую сортировку Кана и кратчайшие пути в DAG',
          kk: 'DSU, Краскал, Прим, Косарайю, итеративті Тарьян (SCC), Кан топологиялық сұрыптауы және DAG-тағы ең қысқа жол алгоритмдерін іске асырдым',
        },
        {
          en: 'Built a task scheduler that constructs a condensation DAG and computes its critical path',
          ru: 'Построил планировщик задач, который строит граф конденсации (DAG) и находит критический путь',
          kk: 'Конденсация DAG-ын құрастырып, оның критикалық жолын есептейтін тапсырма жоспарлаушысын жасадым',
        },
        {
          en: 'Verified correctness with 104 JUnit 5 tests covering edge cases and a 100,000-vertex path stress test',
          ru: 'Покрыл 104 JUnit 5 тестами, включая крайние случаи и стресс-тест пути на 100 000 вершин',
          kk: 'Шекті жағдайлар мен 100 000 төбелі жол стресс-тестін қамтитын 104 JUnit 5 тестімен дәлелдедім',
        },
      ],
      metrics: [
        {
          label: { en: 'JUnit 5 Tests', ru: 'JUnit 5 тесты', kk: 'JUnit 5 тесттері' },
          value: { en: '104 passing', ru: '104 пройдено', kk: '104 сәтті' },
        },
        {
          label: { en: 'Stress Scale', ru: 'Нагрузка', kk: 'Стресс-тест' },
          value: { en: '100k vertices', ru: '100 тыс. вершин', kk: '100 мың төбе' },
        },
        {
          label: { en: 'Automation', ru: 'Автоматизация', kk: 'Автоматтандыру' },
          value: { en: 'GitHub Actions CI', ru: 'GitHub Actions CI', kk: 'GitHub Actions CI' },
        },
      ],
      stack: ['Java 17', 'JUnit 5', 'Maven', 'GitHub Actions', 'Graph Theory', 'Benchmarks'],
      githubUrl: 'https://github.com/adilzhandev/graph-algorithms-benchmark',
      isJavaMaven: true,
    },
    {
      id: 'data-structures',
      fileId: 'projects/data-structures.md',
      slug: 'data-structures-from-scratch',
      name: {
        en: 'Data Structures from Scratch',
        ru: 'Data Structures from Scratch',
        kk: 'Data Structures from Scratch',
      },
      tagline: {
        en: 'Zero-dependency DynamicArray, LinkedList & MinHeap in Java 17 with JOL memory layout analysis.',
        ru: 'DynamicArray, LinkedList и MinHeap на чистой Java 17 без java.util с анализом памяти через JOL.',
        kk: 'java.util қолданбай Java 17-де нөлден жазылған DynamicArray, LinkedList және MinHeap + JOL жады талдауы.',
      },
      category: { en: 'Java / Algorithms', ru: 'Java / Алгоритмы', kk: 'Java / Алгоритмдер' },
      context: {
        en: 'Design and Analysis of Algorithms · AITU',
        ru: 'Алгоритмы и структуры данных · AITU',
        kk: 'Алгоритмдерді жобалау және талдау · AITU',
      },
      description: {
        en: 'Core data structures implemented from scratch in pure Java 17 without using java.util collections internally, paired with instrumentation counters and JVM object memory layout benchmarks.',
        ru: 'Базовые структуры данных, написанные с нуля на чистой Java 17 без использования коллекций java.util внутри, с счётчиками операций и анализом памяти объектов в JVM.',
        kk: 'Ішінде java.util коллекцияларын қолданбай, таза Java 17-де нөлден жазылған негізгі деректер құрылымдары — операция санағыштары және JVM жады бенчмарктарымен бірге.',
      },
      highlights: [
        {
          en: 'Built DynamicArray, LinkedList, and MinHeap from first principles with zero java.util collections inside',
          ru: 'Реализовал DynamicArray, LinkedList и MinHeap с нуля без единой коллекции из java.util внутри',
          kk: 'DynamicArray, LinkedList және MinHeap құрылымдарын ішінде java.util қолданбай нөлден жаздым',
        },
        {
          en: 'Instrumented every structure with operation counters (steps, element moves, comparisons) and reproducible benchmarks',
          ru: 'Встроил счётчики операций (шаги, перемещения, сравнения) и воспроизводимые бенчмарки',
          kk: 'Әр құрылымға операция санағыштарын (қадамдар, орын ауыстырулар, салыстырулар) және бенчмарктар енгіздім',
        },
        {
          en: "Performed JOL (Java Object Layout) memory footprint analysis and benchmarked n inserts vs Floyd's O(n) buildHeap",
          ru: 'Провёл JOL-анализ расхода памяти и сравнил n вставок против алгоритма Флойда O(n) buildHeap',
          kk: 'JOL (Java Object Layout) арқылы жады көлемін талдап, n кірістіруді Флойдтың O(n) buildHeap алгоритмімен салыстырдым',
        },
      ],
      metrics: [
        {
          label: { en: 'JUnit 5 Tests', ru: 'JUnit 5 тесты', kk: 'JUnit 5 тесттері' },
          value: { en: '30 passing', ru: '30 пройдено', kk: '30 сәтті' },
        },
        {
          label: { en: 'Memory Tool', ru: 'Анализ памяти', kk: 'Жады талдауы' },
          value: { en: 'JOL Analysis', ru: 'JOL анализ', kk: 'JOL талдауы' },
        },
        {
          label: { en: 'java.util deps', ru: 'Зависимости java.util', kk: 'java.util тәуелділігі' },
          value: { en: '0', ru: '0', kk: '0' },
        },
      ],
      stack: ['Java 17', 'JUnit 5', 'Maven', 'JOL (JVM Memory)', 'DSA', 'Benchmarks'],
      githubUrl: 'https://github.com/adilzhandev/data-structures-from-scratch',
      isJavaMaven: true,
    },
    {
      id: 'school-management',
      fileId: 'projects/school-management.md',
      slug: 'school-management-system',
      name: {
        en: 'School Management System',
        ru: 'School Management System',
        kk: 'School Management System',
      },
      tagline: {
        en: 'Pure Java 17 console platform uniting 6 GoF design patterns with zero external frameworks.',
        ru: 'Консольная система управления школой на чистой Java 17, объединяющая 6 паттернов GoF без фреймворков.',
        kk: 'Сыртқы фреймворксіз 6 GoF жобалау паттернін біріктіретін таза Java 17 мектеп басқару жүйесі.',
      },
      category: { en: 'Java / Architecture', ru: 'Java / Архитектура', kk: 'Java / Архитектура' },
      context: {
        en: 'Software Design Patterns · Team of 3',
        ru: 'Паттерны проектирования · Команда из 3',
        kk: 'Жобалау паттерндері · 3 адамдық команда',
      },
      description: {
        en: 'Console school management application built by a team of three in pure Java 17 with no frameworks or external dependencies, handling users, courses, enrollment, grades, attendance, and reporting.',
        ru: 'Консольное приложение для управления школой, созданное в команде из трёх человек на чистой Java 17 без фреймворков: пользователи, курсы, зачисление, оценки, посещаемость и отчёты.',
        kk: 'Үш адамдық командада фреймворксіз таза Java 17-де жасалған мектепті басқару қосымшасы: пайдаланушылар, курстар, тіркеу, бағалар, қатысу және есептер.',
      },
      highlights: [
        {
          en: 'Integrated six GoF design patterns working cohesively: Factory Method, Builder, Facade, Decorator, Strategy, Observer',
          ru: 'Объединили 6 паттернов GoF в единую архитектуру: Factory Method, Builder, Facade, Decorator, Strategy и Observer',
          kk: 'Алты GoF паттернін біртұтас жүйеге біріктірдік: Factory Method, Builder, Facade, Decorator, Strategy, Observer',
        },
        {
          en: 'Owned the Facade layer coordinating enrollment, grading, events, and reports, plus the Decorator chain extending student report outputs',
          ru: 'Спроектировал слой Facade (координация зачисления, оценок, событий и отчётов) и цепочку Decorator для гибкого расширения отчётов',
          kk: 'Тіркеу, бағалау, оқиғалар мен есептерді үйлестіретін Facade қабатын және есептерді кеңейтетін Decorator тізбегін әзірледім',
        },
        {
          en: 'Engineered file-based persistence and verified system behavior with 13 structured test suites',
          ru: 'Реализовали файловое хранилище и проверили работу системы 13 наборами тестов',
          kk: 'Файлдық сақтау жүйесін жасап, қосымша жұмысын 13 тест сьютымен тексердік',
        },
      ],
      metrics: [
        {
          label: { en: 'Design Patterns', ru: 'Паттерны', kk: 'Паттерндер' },
          value: { en: '6 GoF patterns', ru: '6 паттернов GoF', kk: '6 GoF паттерні' },
        },
        {
          label: { en: 'Test Suites', ru: 'Наборы тестов', kk: 'Тест сьюттері' },
          value: { en: '13 passing', ru: '13 пройдено', kk: '13 сәтті' },
        },
        {
          label: { en: 'My Ownership', ru: 'Моя часть', kk: 'Менің үлесім' },
          value: { en: 'Facade & Decorator', ru: 'Facade и Decorator', kk: 'Facade және Decorator' },
        },
      ],
      stack: ['Java 17', 'OOP', 'Design Patterns', 'File I/O', 'Unit Testing', 'Git'],
      githubUrl: 'https://github.com/adilzhandev/school-management-system',
      isJavaMaven: true,
    },
    {
      id: 'tapsyrma-ai',
      fileId: 'projects/tapsyrma-ai.md',
      slug: 'tapsyrma-ai',
      name: {
        en: 'Tapsyrma — AI Talent & Project Platform',
        ru: 'Tapsyrma — AI-платформа для бизнеса и студентов',
        kk: 'Tapsyrma — Бизнес пен студенттерге арналған AI-платформа',
      },
      tagline: {
        en: 'AI-powered platform connecting businesses with student developers, built at HackAlem AI Hackathon.',
        ru: 'AI-платформа, соединяющая бизнес и студентов-разработчиков на реальных задачах (HackAlem AI Hackathon).',
        kk: 'Бизнес пен студент-әзірлеушілерді нақты тапсырмаларда байланыстыратын AI-платформа (HackAlem AI Hackathon).',
      },
      category: { en: 'Full-Stack / AI', ru: 'Full-Stack / AI', kk: 'Full-Stack / AI' },
      context: {
        en: 'HackAlem AI Hackathon · Astana Hub',
        ru: 'HackAlem AI Hackathon · Astana Hub',
        kk: 'HackAlem AI Hackathon · Astana Hub',
      },
      description: {
        en: 'Full-stack AI web application created with a hackathon team to bridge businesses and student developers on real-world engineering tasks.',
        ru: 'Full-stack AI веб-приложение, созданное в команде на хакатоне HackAlem AI: помогает бизнесу ставить реальные технические задачи студентам-разработчикам.',
        kk: 'HackAlem AI хакатонында командамен жасалған full-stack AI веб-платформасы: бизнестің нақты тапсырмаларын студент-әзірлеушілермен байланыстырады.',
      },
      highlights: [
        {
          en: 'AI-assisted task clarification that turns vague business briefs into structured technical requirements',
          ru: 'AI-уточнение задач: превращает размытое описание бизнеса в структурированное техническое задание',
          kk: 'AI көмегімен тапсырманы нақтылау: бизнестің жалпы сипаттамасын құрылымды техникалық талапқа айналдырады',
        },
        {
          en: 'Smart project matching, team formation workflows, collaboration tools, and milestone progress tracking',
          ru: 'Умный подбор проектов, формирование команд, инструменты совместной работы и трекинг прогресса',
          kk: 'Жобаларды ақылды сәйкестендіру, команда жинау, бірлесіп жұмыс істеу және прогресті бақылау құралдары',
        },
        {
          en: 'Built end-to-end under hackathon time pressure with FastAPI backend, SQLAlchemy/SQLite persistence, OpenAI API, and React + TypeScript UI',
          ru: 'Собрали end-to-end за время хакатона на FastAPI, SQLAlchemy/SQLite, OpenAI API и React + TypeScript',
          kk: 'Хакатон уақытында FastAPI, SQLAlchemy/SQLite, OpenAI API және React + TypeScript арқылы толық іске асырдық',
        },
      ],
      metrics: [
        {
          label: { en: 'Event', ru: 'Событие', kk: 'Іс-шара' },
          value: { en: 'HackAlem AI', ru: 'HackAlem AI', kk: 'HackAlem AI' },
        },
        {
          label: { en: 'Backend', ru: 'Бэкенд', kk: 'Бэкенд' },
          value: { en: 'Python / FastAPI', ru: 'Python / FastAPI', kk: 'Python / FastAPI' },
        },
        {
          label: { en: 'AI Layer', ru: 'AI-слой', kk: 'AI-қабат' },
          value: { en: 'OpenAI API', ru: 'OpenAI API', kk: 'OpenAI API' },
        },
      ],
      stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'SQLite', 'OpenAI API'],
    },
  ] as ProjectItem[],

  certifications: [
    {
      id: 'cisco-linux',
      name: 'Linux Essentials',
      issuer: 'Cisco',
      issued: { en: 'Nov 2026', ru: 'Ноя 2026', kk: 'Қар 2026' },
      credentialUrl: 'https://www.credly.com/badges/cc1466fa-8c89-42a1-9f5b-f47b6412ac8e/linked_in_profile',
      summary: {
        en: 'Verified proficiency in Linux command-line fundamentals, filesystem navigation, permissions, shell scripting basics, and open-source concepts.',
        ru: 'Подтверждённые знания командной строки Linux, файловой системы, прав доступа, основ bash-скриптинга и принципов open-source.',
        kk: 'Linux командалық жолы, файлдық жүйе, рұқсаттар, bash-скриптинг негіздері және open-source қағидаттары бойынша расталған біліктілік.',
      },
      tags: ['Linux', 'CLI', 'Bash', 'Networking Basics'],
    },
    {
      id: 'hackalem-ai',
      name: 'HackAlem AI Hackathon',
      issuer: 'hackalemAI · Astana Hub',
      issued: { en: 'Sep 2026', ru: 'Сен 2026', kk: 'Қыр 2026' },
      credentialId: 'CERT-20261014-CB22321E',
      credentialUrl: 'https://edu.astanahub.com/hackathons/df4743f5-c492-415c-b45a-1f13adb78e06/certificate/CERT-20261014-CB22321E',
      summary: {
        en: 'Built Tapsyrma — an AI-powered platform matching businesses with student developers using Python, FastAPI, React, TypeScript, and OpenAI API.',
        ru: 'Разработали в команде Tapsyrma — AI-платформу для связи бизнеса со студентами-разработчиками на Python, FastAPI, React, TypeScript и OpenAI API.',
        kk: 'Python, FastAPI, React, TypeScript және OpenAI API көмегімен бизнесті студент-әзірлеушілермен байланыстыратын Tapsyrma AI-платформасын жасадық.',
      },
      tags: ['Hackathon', 'Full-Stack', 'AI Integration', 'Teamwork'],
    },
  ] as CertificationItem[],

  gitTimeline: [
    {
      hash: 'f91a20e',
      date: { en: 'Dec 2026', ru: 'Дек 2026', kk: 'Жел 2026' },
      branch: 'HEAD -> main',
      tag: 'open-to-work',
      message: {
        en: 'feat(career): ready for Java Backend Internship (Astana / Remote)',
        ru: 'feat(career): готов к стажировке Java Backend (Астана / Удалённо)',
        kk: 'feat(career): Java Backend тағылымдамасына дайынмын (Астана / Қашықтан)',
      },
      details: {
        en: 'Deepening Spring Data JPA, Hibernate & Docker; 27 public repos on GitHub.',
        ru: 'Углубляю Spring Data JPA, Hibernate и Docker; 27 публичных репозиториев на GitHub.',
        kk: 'Spring Data JPA, Hibernate және Docker-ді тереңдетіп жатырмын; GitHub-та 27 ашық репозиторий.',
      },
    },
    {
      hash: 'e7c4b12',
      date: { en: 'Oct–Dec 2026', ru: 'Окт–Дек 2026', kk: 'Қаз–Жел 2026' },
      tag: 'a1qa',
      message: {
        en: 'feat(qa): completed 3-stage a1qa QA Automation Internship',
        ru: 'feat(qa): прошёл 3-этапную стажировку QA Automation в a1qa',
        kk: 'feat(qa): a1qa-да 3 кезеңдік QA Automation тағылымдамасын аяқтадым',
      },
      details: {
        en: 'Caught 95% of bugs (100% Critical & Major), 90% Stage 1 score, built automated UI tests.',
        ru: 'Нашёл 95% багов (100% Critical и Major), 90% на экзамене этапа 1, писал UI-автотесты.',
        kk: '95% ақау таптым (100% Critical/Major), 1-кезеңде 90% жинадым, UI автотесттерін жаздым.',
      },
    },
    {
      hash: 'c42d89a',
      date: { en: 'Nov 2026', ru: 'Ноя 2026', kk: 'Қар 2026' },
      tag: 'cisco',
      message: {
        en: 'chore(cert): earned Cisco Linux Essentials badge',
        ru: 'chore(cert): получил сертификат Cisco Linux Essentials',
        kk: 'chore(cert): Cisco Linux Essentials сертификатын алдым',
      },
      details: {
        en: 'Verified Linux CLI, permissions, process management, and shell fundamentals.',
        ru: 'Подтверждённые навыки Linux CLI, прав доступа, процессов и основ shell.',
        kk: 'Linux CLI, рұқсаттар, процестер және shell негіздері расталды.',
      },
    },
    {
      hash: '9b5e11c',
      date: { en: 'Sep 2026', ru: 'Сен 2026', kk: 'Қыр 2026' },
      tag: 'hackalem-ai',
      message: {
        en: 'feat(ai): shipped Tapsyrma at HackAlem AI Hackathon',
        ru: 'feat(ai): запустили Tapsyrma на HackAlem AI Hackathon',
        kk: 'feat(ai): HackAlem AI хакатонында Tapsyrma жобасын жасадық',
      },
      details: {
        en: 'FastAPI + React + TypeScript + OpenAI API platform connecting businesses with student devs.',
        ru: 'Платформа на FastAPI + React + TypeScript + OpenAI API для бизнеса и студентов.',
        kk: 'Бизнес пен студенттерге арналған FastAPI + React + TypeScript + OpenAI API платформасы.',
      },
    },
    {
      hash: 'a39f0d8',
      date: { en: 'May–Sep 2026', ru: 'Май–Сен 2026', kk: 'Мам–Қыр 2026' },
      message: {
        en: 'docs(teaching): Mathematics Teacher @ Abay Academy',
        ru: 'docs(teaching): преподаватель математики в Abay Academy',
        kk: 'docs(teaching): Abay Academy математика пәнінің мұғалімі',
      },
      details: {
        en: 'Taught UNT, RFMSh/BIL/NIS entrance prep & math olympiads online.',
        ru: 'Готовил школьников к ЕНТ, РФМШ/БИЛ/НИШ и олимпиадам онлайн.',
        kk: 'ҰБТ, РФММ/БИЛ/НЗМ емтихандары мен олимпиадаларға онлайн дайындадым.',
      },
    },
    {
      hash: '104a7e0',
      date: { en: 'Sep 2025', ru: 'Сен 2025', kk: 'Қыр 2025' },
      tag: 'v1.0-aitu',
      message: {
        en: 'init(aitu): started B.Sc. Computer Software Engineering @ AITU',
        ru: 'init(aitu): поступил на Software Engineering в Astana IT University',
        kk: 'init(aitu): Astana IT University Software Engineering бағдарламасына түстім',
      },
      details: {
        en: 'Academic GPA 3.33 / 4.0 · Social GPA 4.0 / 4.0 · Basketball, Volunteer, Chess.',
        ru: 'Academic GPA 3.33 / 4.0 · Social GPA 4.0 / 4.0 · Баскетбол, волонтёрство, шахматы.',
        kk: 'Academic GPA 3.33 / 4.0 · Social GPA 4.0 / 4.0 · Баскетбол, еріктілік, шахмат.',
      },
    },
  ] as GitCommitItem[],
};
