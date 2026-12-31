import { LocalizedText } from './i18n';

export type RepoCategory =
  | 'Algorithms & DSA'
  | 'Design Patterns'
  | 'Go & Backend'
  | 'Web & Demos';

export interface GitHubRepoItem {
  name: string;
  title: LocalizedText;
  description: LocalizedText;
  language: 'Java' | 'Go' | 'TypeScript' | 'JavaScript' | 'HTML' | 'Markdown';
  category: RepoCategory;
  url: string;
  liveUrl?: string;
  featured?: boolean;
  highlight?: LocalizedText;
}

export const REPO_CATEGORIES: ('All' | RepoCategory)[] = [
  'All',
  'Algorithms & DSA',
  'Design Patterns',
  'Go & Backend',
  'Web & Demos',
];

export const REPO_CATEGORY_LABELS: Record<'All' | RepoCategory, LocalizedText> = {
  All: { en: 'All', ru: 'Все', kk: 'Барлығы' },
  'Algorithms & DSA': { en: 'Algorithms & DSA', ru: 'Алгоритмы и DSA', kk: 'Алгоритмдер және DSA' },
  'Design Patterns': { en: 'Design Patterns', ru: 'Паттерны GoF', kk: 'Жобалау паттерндері' },
  'Go & Backend': { en: 'Go & Backend', ru: 'Go и Backend', kk: 'Go және Backend' },
  'Web & Demos': { en: 'Web & Demos', ru: 'Веб и демо', kk: 'Веб және демо' },
};

export const LANGUAGE_COLORS: Record<GitHubRepoItem['language'], string> = {
  Java: '#fb923c',
  Go: '#38bdf8',
  TypeScript: '#60a5fa',
  JavaScript: '#fbbf24',
  HTML: '#f472b6',
  Markdown: '#a1a1aa',
};

export const GITHUB_REPOS: GitHubRepoItem[] = [
  {
    name: 'loandesk',
    title: {
      en: 'LoanDesk (Go Concurrency)',
      ru: 'LoanDesk (Конкурентность на Go)',
      kk: 'LoanDesk (Go конкуренттілігі)',
    },
    description: {
      en: 'Concurrent library book-lending CLI & six Go concurrency exercises tested with worker pools and go test -race.',
      ru: 'Многопоточная CLI-утилита выдачи книг и 6 задач на конкурентность в Go с worker pool и проверкой через go test -race.',
      kk: 'Worker pool және go test -race арқылы тексерілген кітапханалық CLI жүйесі және Go конкуренттілігі бойынша 6 тапсырма.',
    },
    language: 'Go',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/loandesk',
    highlight: {
      en: 'Worker pools · -race tested',
      ru: 'Worker pools · -race тесты',
      kk: 'Worker pools · -race тест',
    },
  },
  {
    name: 'divide-and-conquer-algorithms',
    title: {
      en: 'Divide & Conquer Algorithms',
      ru: 'Алгоритмы «Разделяй и властвуй»',
      kk: '«Бөл де биле» алгоритмдері',
    },
    description: {
      en: 'Java 17 MergeSort, QuickSort, and QuickSelect with JUnit 5 tests, performance benchmarks, recursion depth analysis, and plots.',
      ru: 'MergeSort, QuickSort и QuickSelect на Java 17 с JUnit 5 тестами, бенчмарками, анализом глубины рекурсии и графиками.',
      kk: 'Java 17-дегі MergeSort, QuickSort және QuickSelect: JUnit 5 тесттері, өнімділік бенчмарктары, рекурсия тереңдігін талдау және графиктер.',
    },
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/divide-and-conquer-algorithms',
    highlight: {
      en: 'JUnit 5 · Benchmarks',
      ru: 'JUnit 5 · Бенчмарки',
      kk: 'JUnit 5 · Бенчмарктар',
    },
  },
  {
    name: 'edit-distance-kmp',
    title: {
      en: 'Edit Distance & KMP Search',
      ru: 'Редакционное расстояние и KMP',
      kk: 'Редакциялық қашықтық және KMP',
    },
    description: {
      en: 'Dynamic programming Edit Distance (3 variants) plus Naive and Knuth-Morris-Pratt string search with 14 JUnit 5 tests, CSV metrics, and report.',
      ru: 'Динамическое программирование (3 варианта Edit Distance) + наивный поиск и алгоритм KMP с 14 JUnit 5 тестами, CSV-метриками и отчётом.',
      kk: 'Динамикалық бағдарламалау (Edit Distance 3 нұсқасы), қарапайым және KMP іздеуі: 14 JUnit 5 тесті, CSV метрикалары және есеп.',
    },
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/edit-distance-kmp',
    highlight: {
      en: '14 JUnit tests · Report',
      ru: '14 JUnit тестов · Отчёт',
      kk: '14 JUnit тесті · Есеп',
    },
  },
  {
    name: 'graph-algorithms-benchmark',
    title: {
      en: 'Graph Algorithms Benchmark',
      ru: 'Бенчмарк графовых алгоритмов',
      kk: 'Граф алгоритмдерінің бенчмаркі',
    },
    description: {
      en: 'DSU, Kruskal, Prim, Kosaraju, iterative Tarjan, Kahn topological sort, and DAG shortest paths with 104 JUnit 5 tests & GitHub Actions CI.',
      ru: 'DSU, Краскал, Прим, Косарайю, итеративный Тарьян, топологическая сортировка Кана и кратчайшие пути в DAG со 104 JUnit 5 тестами и CI.',
      kk: 'DSU, Краскал, Прим, Косарайю, итеративті Тарьян, Кан сұрыптауы және DAG ең қысқа жолдары — 104 JUnit 5 тесті және GitHub Actions CI.',
    },
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/graph-algorithms-benchmark',
    featured: true,
    highlight: {
      en: '104 JUnit tests · CI',
      ru: '104 JUnit теста · CI',
      kk: '104 JUnit тесті · CI',
    },
  },
  {
    name: 'data-structures-from-scratch',
    title: {
      en: 'Data Structures from Scratch',
      ru: 'Структуры данных с нуля',
      kk: 'Нөлден жазылған деректер құрылымдары',
    },
    description: {
      en: 'Zero-dependency DynamicArray, MyLinkedList, and MinHeap in Java 17 with operation counters, JOL memory analysis, and 30 JUnit 5 tests.',
      ru: 'DynamicArray, MyLinkedList и MinHeap на чистой Java 17 без java.util со счётчиками операций, JOL-анализом памяти и 30 тестами.',
      kk: 'java.util қолданбай Java 17-де жазылған DynamicArray, MyLinkedList және MinHeap: операция санағыштары, JOL жады талдауы және 30 тест.',
    },
    language: 'Java',
    category: 'Algorithms & DSA',
    url: 'https://github.com/adilzhandev/data-structures-from-scratch',
    featured: true,
    highlight: {
      en: 'JOL memory · 30 tests',
      ru: 'JOL память · 30 тестов',
      kk: 'JOL жады · 30 тест',
    },
  },
  {
    name: 'school-management-system',
    title: {
      en: 'School Management System',
      ru: 'Система управления школой',
      kk: 'Мектепті басқару жүйесі',
    },
    description: {
      en: 'Pure Java 17 console platform uniting six GoF design patterns (Factory, Builder, Facade, Decorator, Strategy, Observer) with 13 test suites.',
      ru: 'Консольная платформа на чистой Java 17, объединяющая 6 паттернов GoF (Factory, Builder, Facade, Decorator, Strategy, Observer) и 13 сьютов тестов.',
      kk: 'Таза Java 17-де 6 GoF паттернін (Factory, Builder, Facade, Decorator, Strategy, Observer) біріктіретін консольдік жүйе және 13 тест сьюты.',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/school-management-system',
    featured: true,
    highlight: {
      en: '6 GoF patterns · Team of 3',
      ru: '6 паттернов GoF · Команда',
      kk: '6 GoF паттерні · Команда',
    },
  },
  {
    name: 'discover-kazakhstan',
    title: {
      en: 'Discover Kazakhstan',
      ru: 'Discover Kazakhstan (Туризм)',
      kk: 'Discover Kazakhstan (Саяхат сайты)',
    },
    description: {
      en: 'Multi-page responsive travel website showcasing destinations across Kazakhstan, built with HTML, CSS, and Bootstrap.',
      ru: 'Многостраничный адаптивный туристический сайт о достопримечательностях Казахстана на HTML, CSS и Bootstrap.',
      kk: 'Қазақстанның көрікті жерлерін таныстыратын HTML, CSS және Bootstrap-та жасалған көп бетті адаптивті саяхат сайты.',
    },
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/discover-kazakhstan',
    liveUrl: 'https://adilzhandev.github.io/discover-kazakhstan/',
    highlight: { en: 'Live Demo', ru: 'Живое демо', kk: 'Тікелей демо' },
  },
  {
    name: 'backend-learning',
    title: {
      en: 'Backend Learning Log',
      ru: 'Журнал изучения Backend',
      kk: 'Backend оқу журналы',
    },
    description: {
      en: 'Structured backend engineering log covering fundamentals, Java, Spring Boot, MongoDB, Node.js, and Go with runnable examples.',
      ru: 'Структурированный конспект и запускаемые примеры по базам бэкенда, Java, Spring Boot, MongoDB, Node.js и Go.',
      kk: 'Backend негіздері, Java, Spring Boot, MongoDB, Node.js және Go бойынша құрылымды жазбалар мен іске қосылатын мысалдар.',
    },
    language: 'Java',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/backend-learning',
    highlight: { en: 'Multi-stack notes', ru: 'Конспект и код', kk: 'Көп стекті код' },
  },
  {
    name: 'spring-boot-learning',
    title: {
      en: 'Spring Boot Learning',
      ru: 'Практика Spring Boot',
      kk: 'Spring Boot тәжірибесі',
    },
    description: {
      en: 'Step-by-step Spring Boot practice covering REST APIs, Spring Data JPA, Security, automated testing, and Docker.',
      ru: 'Пошаговая практика по Spring Boot: REST API, Spring Data JPA, Security, автоматизированное тестирование и Docker.',
      kk: 'Spring Boot бойынша кезең-кезеңімен тәжірибе: REST API, Spring Data JPA, Security, автотестілеу және Docker.',
    },
    language: 'Java',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/spring-boot-learning',
  },
  {
    name: 'strategy-pattern-navigation',
    title: {
      en: 'Strategy Pattern — Navigation',
      ru: 'Паттерн Strategy — Навигация',
      kk: 'Strategy паттерні — Навигация',
    },
    description: {
      en: 'Java 17 navigation system with car, walking, and cycling route estimation and runtime strategy switching.',
      ru: 'Навигационная система на Java 17 с расчётом маршрута для авто, пешком и велосипеда с переключением стратегии в рантайме.',
      kk: 'Авто, жаяу және велосипед бағыттарын есептеп, стратегияны орындалу кезінде ауыстыратын Java 17 навигация жүйесі.',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/strategy-pattern-navigation',
  },
  {
    name: 'facade-pattern-order-processing',
    title: {
      en: 'Facade Pattern — Order Processing',
      ru: 'Паттерн Facade — Заказы',
      kk: 'Facade паттерні — Тапсырыс өңдеу',
    },
    description: {
      en: 'Java 17 Facade pattern implementation coordinating independent subsystems with transactional rollback support.',
      ru: 'Реализация паттерна Facade на Java 17 для координации независимых подсистем обработки заказов с откатом транзакций.',
      kk: 'Тәуелсіз ішкі жүйелерді үйлестіріп, транзакцияны кері қайтаруды (rollback) қолдайтын Java 17 Facade паттерні.',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/facade-pattern-order-processing',
  },
  {
    name: 'bridge-pattern-shapes-renderers',
    title: {
      en: 'Bridge Pattern — Shapes & Renderers',
      ru: 'Паттерн Bridge — Фигуры и рендер',
      kk: 'Bridge паттерні — Пішіндер мен рендер',
    },
    description: {
      en: 'Java 17 Shape × Renderer decoupling with runtime renderer switching and an extensible AsciiRenderer.',
      ru: 'Разделение абстракции и реализации (Shape × Renderer) на Java 17 со сменой рендерера в рантайме и расширением AsciiRenderer.',
      kk: 'Java 17-де Shape × Renderer байланысын бөлу, рендерерді рантаймда ауыстыру және кеңейтілетін AsciiRenderer.',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/bridge-pattern-shapes-renderers',
  },
  {
    name: 'factory-pattern-logistics',
    title: {
      en: 'Factory & Abstract Factory',
      ru: 'Factory Method и Abstract Factory',
      kk: 'Factory Method және Abstract Factory',
    },
    description: {
      en: 'Java 17 Factory Method for road and sea logistics paired with Abstract Factory for Windows and macOS UI components.',
      ru: 'Factory Method для наземной и морской логистики + Abstract Factory для UI-компонентов Windows и macOS на Java 17.',
      kk: 'Java 17-де авто және теңіз логистикасына арналған Factory Method пен Windows/macOS UI-ға арналған Abstract Factory.',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/factory-pattern-logistics',
  },
  {
    name: 'builder-pattern-pc-configurator',
    title: {
      en: 'Builder Pattern — PC Configurator',
      ru: 'Паттерн Builder — Конфигуратор ПК',
      kk: 'Builder паттерні — ДК конфигураторы',
    },
    description: {
      en: 'Step-by-step PC configuration in Java 17 with Gaming and Office builders, validation rules, and reusable construction logic.',
      ru: 'Пошаговая сборка ПК на Java 17 с Gaming и Office билдерами, правилами валидации и переиспользуемой логикой.',
      kk: 'Gaming және Office билдерлерімен, валидация ережелерімен ДК-ны кезең-кезеңімен құрастыратын Java 17 жобасы.',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/builder-pattern-pc-configurator',
  },
  {
    name: 'visitor-pattern-filesystem',
    title: {
      en: 'Visitor Pattern — Virtual Filesystem',
      ru: 'Паттерн Visitor — Файловая система',
      kk: 'Visitor паттерні — Файлдық жүйе',
    },
    description: {
      en: 'In-memory hierarchical file system in Java 17 with three independent operations implemented cleanly as visitors.',
      ru: 'Иерархическая файловая система в памяти на Java 17 с тремя независимыми операциями через паттерн Visitor.',
      kk: 'Жадыдағы иерархиялық файлдық жүйе және Visitor паттерні арқылы іске асырылған үш тәуелсіз операция (Java 17).',
    },
    language: 'Java',
    category: 'Design Patterns',
    url: 'https://github.com/adilzhandev/visitor-pattern-filesystem',
  },
  {
    name: 'golang-learning',
    title: {
      en: 'Go Learning Lab',
      ru: 'Практика по Go (Golang)',
      kk: 'Go (Golang) зертханасы',
    },
    description: {
      en: 'Hands-on Go modules exploring structs, interfaces, goroutines, channels, net/http APIs, and unit testing.',
      ru: 'Практические модули на Go: структуры, интерфейсы, горутины, каналы, net/http API и юнит-тестирование.',
      kk: 'Go тіліндегі тәжірибе: құрылымдар, интерфейстер, горутиналар, арналар, net/http API және юнит-тестілеу.',
    },
    language: 'Go',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/golang-learning',
  },
  {
    name: 'ap1-assignment1',
    title: {
      en: 'Go CLI Exercises (AP1)',
      ru: 'CLI-задачи на Go (AP1)',
      kk: 'Go CLI тапсырмалары (AP1)',
    },
    description: {
      en: 'Advanced Programming 1 assignment in Go featuring modular CLI problem-solving tasks.',
      ru: 'Учебное задание по курсу Advanced Programming 1 на Go с модульными CLI-задачами.',
      kk: 'Advanced Programming 1 курсы бойынша Go тілінде жазылған модульдік CLI тапсырмалары.',
    },
    language: 'Go',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/ap1-assignment1',
  },
  {
    name: 'java-learning',
    title: {
      en: 'Core Java Lab',
      ru: 'Практика Core Java',
      kk: 'Core Java тәжірибесі',
    },
    description: {
      en: 'Core Java exercises covering OOP, collections, generics, streams, exception handling, concurrency, and testing.',
      ru: 'Задачи по Core Java: ООП, коллекции, дженерики, Stream API, исключения, многопоточность и тестирование.',
      kk: 'Core Java тапсырмалары: OOP, коллекциялар, дженериктер, Stream API, қателерді өңдеу, көпағындылық және тестілеу.',
    },
    language: 'Java',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/java-learning',
  },
  {
    name: 'nodejs-learning',
    title: {
      en: 'Node.js & Express Lab',
      ru: 'Практика Node.js и Express',
      kk: 'Node.js және Express зертханасы',
    },
    description: {
      en: 'Backend practice with Node.js modules, async/await, Express REST APIs, database integration, auth, and testing.',
      ru: 'Бэкенд-практика на Node.js: модули, async/await, Express REST API, работа с БД, авторизация и тесты.',
      kk: 'Node.js бэкенд тәжірибесі: модульдер, async/await, Express REST API, дерекқор, аутентификация және тестілеу.',
    },
    language: 'JavaScript',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/nodejs-learning',
  },
  {
    name: 'mongodb-learning',
    title: {
      en: 'MongoDB Practice',
      ru: 'Практика по MongoDB',
      kk: 'MongoDB тәжірибесі',
    },
    description: {
      en: 'Document database exercises covering CRUD operations, queries, indexing, aggregation pipelines, and schema design.',
      ru: 'Упражнения по документоориентированной БД MongoDB: CRUD, запросы, индексы, aggregation pipeline и проектирование схем.',
      kk: 'MongoDB дерекқоры бойынша жаттығулар: CRUD, сұраныстар, индекстер, aggregation pipeline және схема жобалау.',
    },
    language: 'JavaScript',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/mongodb-learning',
  },
  {
    name: 'backend-fundamentals',
    title: {
      en: 'Backend Fundamentals Notes',
      ru: 'Основы Backend (Конспект)',
      kk: 'Backend негіздері (Конспект)',
    },
    description: {
      en: 'Engineering notes on HTTP, REST API design, authentication, OpenAPI, Postman workflows, databases, and security.',
      ru: 'Инженерные заметки по HTTP, проектированию REST API, аутентификации, OpenAPI, Postman, базам данных и безопасности.',
      kk: 'HTTP, REST API жобалау, аутентификация, OpenAPI, Postman, дерекқорлар және қауіпсіздік туралы инженерлік жазбалар.',
    },
    language: 'Markdown',
    category: 'Go & Backend',
    url: 'https://github.com/adilzhandev/backend-fundamentals',
  },
  {
    name: 'adilzhandev.github.io',
    title: {
      en: 'CLI Developer Portfolio',
      ru: 'CLI Портфолио разработчика',
      kk: 'CLI Әзірлеуші портфолиосы',
    },
    description: {
      en: 'This site — modern dark-minimal React + TypeScript portfolio with a live interactive Hero Terminal and ⌘K command menu.',
      ru: 'Этот сайт — современное тёмное минималистичное портфолио на React + TypeScript с живым терминалом и меню ⌘K.',
      kk: 'Осы сайт — React + TypeScript-те жасалған интерактивті терминалы мен ⌘K мәзірі бар заманауи портфолио.',
    },
    language: 'TypeScript',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/adilzhandev.github.io',
    liveUrl: 'https://adilzhandev.github.io/',
    highlight: { en: 'Live Site', ru: 'Этот сайт', kk: 'Осы сайт' },
  },
  {
    name: 'form-validation',
    title: {
      en: 'Interactive Form Validation',
      ru: 'Интерактивная валидация форм',
      kk: 'Формаларды интерактивті тексеру',
    },
    description: {
      en: 'Responsive contact and registration forms with HTML5 validation, Bootstrap 5, real-time feedback, and password matching.',
      ru: 'Адаптивные формы контактов и регистрации с HTML5-валидацией, Bootstrap 5, мгновенными подсказками и проверкой паролей.',
      kk: 'HTML5 валидациясы, Bootstrap 5, нақты уақыттағы кері байланыс және құпиясөзді салыстыратын адаптивті формалар.',
    },
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/form-validation',
    liveUrl: 'https://adilzhandev.github.io/form-validation/',
  },
  {
    name: 'javascript-dom-basics',
    title: {
      en: 'JavaScript DOM & Events',
      ru: 'JavaScript DOM и события',
      kk: 'JavaScript DOM және оқиғалар',
    },
    description: {
      en: 'Interactive web exercises demonstrating vanilla JavaScript DOM manipulation, dynamic styling, and event handling.',
      ru: 'Интерактивные веб-задачи на чистом JavaScript: работа с DOM, динамическое изменение стилей и обработка событий.',
      kk: 'Таза JavaScript-тегі DOM басқару, динамикалық стильдеу және оқиғаларды өңдеу бойынша интерактивті веб-жаттығулар.',
    },
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/javascript-dom-basics',
    liveUrl: 'https://adilzhandev.github.io/javascript-dom-basics/',
  },
  {
    name: 'jquery-animations',
    title: {
      en: 'jQuery Animations & Mini-App',
      ru: 'jQuery анимации и мини-проект',
      kk: 'jQuery анимациялары және мини-жоба',
    },
    description: {
      en: 'Interactive jQuery selectors, visual effects, DOM manipulation, and a bouncing-ball animation mini-project.',
      ru: 'Селекторы и визуальные эффекты jQuery, манипуляции с DOM и мини-проект с анимацией прыгающего мяча.',
      kk: 'jQuery селекторлары, визуалды эффектілер, DOM басқару және секіретін доп анимациясы бар мини-жоба.',
    },
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/jquery-animations',
    liveUrl: 'https://adilzhandev.github.io/jquery-animations/',
  },
  {
    name: 'flexbox-grid-portfolio',
    title: {
      en: 'Flexbox & CSS Grid Layout',
      ru: 'Вёрстка на Flexbox и CSS Grid',
      kk: 'Flexbox және CSS Grid беттеуі',
    },
    description: {
      en: 'Responsive personal website built from scratch with plain HTML, CSS Flexbox, and CSS Grid without frameworks.',
      ru: 'Адаптивный персональный сайт, свёрстанный с нуля на чистом HTML, CSS Flexbox и CSS Grid без фреймворков.',
      kk: 'Фреймворксіз таза HTML, CSS Flexbox және CSS Grid арқылы нөлден жасалған адаптивті жеке веб-сайт.',
    },
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/flexbox-grid-portfolio',
    liveUrl: 'https://adilzhandev.github.io/flexbox-grid-portfolio/',
  },
  {
    name: 'html-css-basics',
    title: {
      en: 'HTML & CSS Web Pages',
      ru: 'Веб-страницы на HTML и CSS',
      kk: 'HTML және CSS веб-беттері',
    },
    description: {
      en: 'Four responsive web pages featuring a personal profile, div-based layout, tribute page, and interactive feedback form.',
      ru: 'Четыре адаптивные веб-страницы: личный профиль, блочная вёрстка, трибьют-страница и форма обратной связи.',
      kk: 'Төрт адаптивті веб-бет: жеке профиль, блоктық беттеу, трибьют-бет және интерактивті кері байланыс формасы.',
    },
    language: 'HTML',
    category: 'Web & Demos',
    url: 'https://github.com/adilzhandev/html-css-basics',
    liveUrl: 'https://adilzhandev.github.io/html-css-basics/',
  },
];
