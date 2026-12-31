export type Lang = 'en' | 'ru' | 'kk';

export interface LocalizedText {
  en: string;
  ru: string;
  kk: string;
}

export const LANG_ORDER: Lang[] = ['en', 'ru', 'kk'];

export const LANG_META: Record<Lang, { id: Lang; shortLabel: string; nativeName: string; aliases: string[] }> = {
  en: { id: 'en', shortLabel: 'EN', nativeName: 'English', aliases: ['en', 'eng', 'english'] },
  ru: { id: 'ru', shortLabel: 'RU', nativeName: 'Русский', aliases: ['ru', 'rus', 'russian', 'рус', 'русский'] },
  kk: { id: 'kk', shortLabel: 'KZ', nativeName: 'Қазақша', aliases: ['kk', 'kz', 'kaz', 'kazakh', 'қаз', 'қазақша'] },
};

export function t(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export function resolveLang(input: string): Lang | null {
  const norm = input.trim().toLowerCase();
  for (const id of LANG_ORDER) {
    if (LANG_META[id].aliases.includes(norm)) return id;
  }
  return null;
}

export const UI = {
  pageTitle: {
    en: 'Adilzhan Kuandykov — Java Backend Developer',
    ru: 'Адильжан Куандыков — Java Backend разработчик',
    kk: 'Адильжан Куандыков — Java Backend әзірлеушісі',
  },
  nav: {
    projects: { en: 'Projects', ru: 'Проекты', kk: 'Жобалар' },
    experience: { en: 'Experience', ru: 'Опыт', kk: 'Тәжірибе' },
    about: { en: 'About', ru: 'Обо мне', kk: 'Мен туралы' },
    contact: { en: 'Contact', ru: 'Контакты', kk: 'Байланыс' },
    search: { en: 'Search', ru: 'Поиск', kk: 'Іздеу' },
    searchTitle: { en: 'Command Menu (Ctrl+K)', ru: 'Меню команд (Ctrl+K)', kk: 'Команда мәзірі (Ctrl+K)' },
    cliTitle: { en: 'Open Interactive Terminal (Ctrl+`)', ru: 'Открыть терминал (Ctrl+`)', kk: 'Терминалды ашу (Ctrl+`)' },
  },
  hero: {
    availability: {
      en: 'Open to Java Backend Internships · Astana / Remote',
      ru: 'Ищу стажировку Java Backend · Астана / Удалённо',
      kk: 'Java Backend тағылымдамасына ашықпын · Астана / Қашықтан',
    },
    greetingPrefix: {
      en: "Hi, I'm",
      ru: 'Привет, я',
      kk: 'Сәлем, мен',
    },
    fullName: {
      en: 'Adilzhan Kuandykov',
      ru: 'Адильжан Куандыков',
      kk: 'Адильжан Куандыков',
    },
    subtitleBeforeUni: {
      en: '2nd-year Software Engineering student at',
      ru: 'Студент 2 курса Software Engineering в',
      kk: 'Software Engineering мамандығының 2-курс студентімін',
    },
    subtitleAfterUni: {
      en: '. I build clean Java 17 backends, benchmark algorithms from scratch, and ship well-tested code.',
      ru: '. Разрабатываю чистый бэкенд на Java 17, пишу алгоритмы с бенчмарками с нуля и покрываю код автотестами.',
      kk: '. Java 17 тілінде таза бэкенд жазамын, алгоритмдерді нөлден жазып бенчмарк жасаймын және кодты автотесттермен тексеремін.',
    },
    viewProjects: { en: 'View Projects', ru: 'Смотреть проекты', kk: 'Жобаларды көру' },
    proofRepos: { en: '27 public repos', ru: '27 публичных репо', kk: '27 ашық репозиторий' },
    proofA1qa: { en: '95% bugs caught @ a1qa', ru: '95% багов найдено в a1qa', kk: 'a1qa-да 95% ақау табылды' },
  },
  projects: {
    eyebrow: { en: '01 / Projects', ru: '01 / Проекты', kk: '01 / Жобалар' },
    heading: { en: 'Selected Engineering Work', ru: 'Ключевые инженерные проекты', kk: 'Негізгі инженерлік жобалар' },
    subtitle: {
      en: 'Algorithms, zero-dependency data structures, OOP architecture, and an AI hackathon product — all focused on clarity and testability.',
      ru: 'Алгоритмы, структуры данных с нуля, ООП-архитектура и AI-платформа с хакатона — с фокусом на чистый код и тестируемость.',
      kk: 'Алгоритмдер, нөлден жазылған деректер құрылымдары, OOP архитектурасы және хакатондағы AI-жоба — барлығы таза код пен сенімді тестілеуге негізделген.',
    },
    allReposLink: { en: 'All repos on GitHub', ru: 'Все репо на GitHub', kk: 'GitHub-тағы барлық репо' },
    viewSource: { en: 'View Source', ru: 'Открыть код', kk: 'Кодты көру' },
    runMvn: { en: 'Run mvn test', ru: 'Запустить mvn test', kk: 'mvn test іске қосу' },
    hackathonNote: {
      en: 'HackAlem AI Hackathon · Team Build',
      ru: 'HackAlem AI Hackathon · Командный проект',
      kk: 'HackAlem AI Hackathon · Командалық жоба',
    },
    archiveBadge: {
      en: 'Open-Source Archive · 27 Public Repositories',
      ru: 'Open-Source архив · 27 публичных репозиториев',
      kk: 'Open-Source мұрағаты · 27 ашық репозиторий',
    },
    archiveHeading: {
      en: 'All GitHub Projects',
      ru: 'Все проекты на GitHub',
      kk: 'GitHub-тағы барлық жобалар',
    },
    filterPlaceholder: {
      en: 'Filter by repo, Java, Go...',
      ru: 'Поиск по названию, Java, Go...',
      kk: 'Атауы, Java, Go бойынша іздеу...',
    },
    clear: { en: 'clear', ru: 'сброс', kk: 'тазалау' },
    noMatches: {
      en: 'No public repositories matched',
      ru: 'Не найдено репозиториев по запросу',
      kk: 'Мына сұрау бойынша репозиторий табылмады:',
    },
    code: { en: 'Code', ru: 'Код', kk: 'Код' },
    liveDemo: { en: 'Live Demo', ru: 'Демо', kk: 'Тікелей демо' },
    showAllPrefix: { en: 'Show all', ru: 'Показать все', kk: 'Барлық' },
    showAllSuffix: { en: 'GitHub repositories', ru: 'репозиториев GitHub', kk: 'GitHub репозиторийін көрсету' },
    showFewer: { en: 'Show fewer repositories', ru: 'Свернуть список', kk: 'Тізімді жинау' },
  },
  experience: {
    eyebrow: { en: '02 / Experience', ru: '02 / Опыт', kk: '02 / Тәжірибе' },
    heading: {
      en: "Where I've Worked & Trained",
      ru: 'Опыт работы и стажировки',
      kk: 'Жұмыс және тағылымдама тәжірибесі',
    },
  },
  education: {
    label: { en: 'Education', ru: 'Образование', kk: 'Білім' },
    academicGpa: { en: 'Academic GPA', ru: 'Академический GPA', kk: 'Академиялық GPA' },
    socialGpa: { en: 'Social GPA', ru: 'Социальный GPA', kk: 'Әлеуметтік GPA' },
    campusLife: { en: 'Campus Life', ru: 'Студенческая жизнь', kk: 'Университет өмірі' },
    certsLabel: { en: 'Verified Certifications', ru: 'Подтверждённые сертификаты', kk: 'Расталған сертификаттар' },
    verify: { en: 'Verify', ru: 'Проверить', kk: 'Тексеру' },
  },
  about: {
    eyebrow: { en: '03 / About & Stack', ru: '03 / Обо мне и стек', kk: '03 / Мен туралы және стек' },
    heading: { en: 'Tools I Build With', ru: 'Технологии и подход', kk: 'Қолданатын технологияларым' },
    currentlyLearning: { en: 'CURRENTLY LEARNING', ru: 'СЕЙЧАС ИЗУЧАЮ', kk: 'ҚАЗІР ҮЙРЕНІП ЖАТЫРМЫН' },
  },
  contact: {
    eyebrow: { en: 'Available for Internships', ru: 'Открыт к стажировкам', kk: 'Тағылымдамаларға ашықпын' },
    heading: {
      en: "Let's build something solid together.",
      ru: 'Давайте создадим что-то надёжное вместе.',
      kk: 'Бірге сапалы жоба жасайық.',
    },
    body: {
      en: 'Looking for a Java Backend internship or junior role in Astana (on-site / hybrid) or remote. Always happy to talk Java, algorithms, testing, or interesting engineering problems.',
      ru: 'Ищу стажировку или позицию Junior Java Backend в Астане (офис / гибрид) или удалённо. Всегда рад обсудить Java, алгоритмы, тестирование и интересные инженерные задачи.',
      kk: 'Астанада (офис / гибрид) немесе қашықтан Java Backend тағылымдамасын не Junior позициясын іздеймін. Java, алгоритмдер, тестілеу және қызықты инженерлік міндеттерді талқылауға әрдайым дайынмын.',
    },
    linkedinCta: { en: 'Message on LinkedIn', ru: 'Написать в LinkedIn', kk: 'LinkedIn-де жазу' },
  },
  footer: {
    theme: { en: 'Theme:', ru: 'Тема:', kk: 'Тақырып:' },
    closeEsc: { en: 'Close (Esc)', ru: 'Закрыть (Esc)', kk: 'Жабу (Esc)' },
  },
  terminal: {
    readyHintBefore: {
      en: 'Interactive shell ready — click a pill below or type',
      ru: 'Интерактивный терминал готов — кликни по кнопке ниже или введи',
      kk: 'Интерактивті терминал дайын — төмендегі батырманы бас немесе жаз:',
    },
    placeholder: {
      en: 'try: mvn test, repos, help',
      ru: 'введи: mvn test, repos, help',
      kk: 'жаз: mvn test, repos, help',
    },
    runningTests: {
      en: 'Running tests...',
      ru: 'Запуск тестов...',
      kk: 'Тесттер орындалуда...',
    },
    resetTitle: { en: 'Reset terminal', ru: 'Сбросить терминал', kk: 'Терминалды тазалау' },
    expandTitle: { en: 'Expand terminal', ru: 'Развернуть терминал', kk: 'Терминалды үлкейту' },
    closeTitle: { en: 'Close expanded terminal', ru: 'Закрыть окно терминала', kk: 'Терминал терезесін жабу' },
    helpCommands: [
      { cmd: 'mvn test', desc: { en: 'Run animated JUnit 5 suite', ru: 'Запустить анимированные JUnit 5 тесты', kk: 'JUnit 5 тесттерін іске қосу' } },
      { cmd: 'repos [java|go|web]', desc: { en: 'Browse all 27 public GitHub repos', ru: 'Список всех 27 публичных репо GitHub', kk: 'Барлық 27 GitHub репозиторийін көру' } },
      { cmd: 'git log', desc: { en: 'Career & AITU commit graph', ru: 'Таймлайн опыта и AITU в виде git-графа', kk: 'Тәжірибе мен AITU хронологиясы' } },
      { cmd: 'java Adilzhan.java', desc: { en: 'Execute bio class', ru: 'Запустить Java-класс визитки', kk: 'Adilzhan.java класын орындау' } },
      { cmd: 'neofetch', desc: { en: 'Developer spec card', ru: 'Системная карточка разработчика', kk: 'Әзірлеуші туралы жүйелік ақпарат' } },
      { cmd: 'lang <en|ru|kz>', desc: { en: 'Switch site language live', ru: 'Переключить язык (en / ru / kz)', kk: 'Тілді ауыстыру (en / ru / kz)' } },
      { cmd: 'theme <name>', desc: { en: 'Switch color theme', ru: 'Сменить цветовую тему', kk: 'Түс тақырыбын ауыстыру' } },
      { cmd: 'sudo hire-me / sl / vim', desc: { en: 'Classic Unix easter eggs', ru: 'Пасхалки для технарей', kk: 'Техникалық пасхалкалар' } },
    ],
    jumpedTo: { en: '→ Jumped to', ru: '→ Переход к разделу:', kk: '→ Бөлімге өту:' },
    langSwitched: { en: 'Language switched to', ru: 'Язык переключён на', kk: 'Тіл ауыстырылды:' },
    langUsage: {
      en: 'Usage: lang <en | ru | kz>',
      ru: 'Использование: lang <en | ru | kz>',
      kk: 'Қолдану: lang <en | ru | kz>',
    },
    themeSwitched: { en: 'Switched palette to', ru: 'Тема изменена на', kk: 'Тақырып ауыстырылды:' },
    activeTheme: { en: 'Active theme:', ru: 'Текущая тема:', kk: 'Қазіргі тақырып:' },
    hireGranted: {
      en: '✓ Access granted — Ready for a Java Backend Internship!',
      ru: '✓ Доступ разрешён — готов к стажировке Java Backend!',
      kk: '✓ Рұқсат берілді — Java Backend тағылымдамасына дайынмын!',
    },
    blockedRm: {
      en: '[BLOCKED] Protected by 161+ JUnit 5 tests & Cisco Linux Essentials.',
      ru: '[ЗАБЛОКИРОВАНО] Защищено 161+ JUnit-тестами и сертификатом Cisco Linux Essentials.',
      kk: '[БҰҒАТТАЛДЫ] 161+ JUnit 5 тесті мен Cisco Linux Essentials қорғауында.',
    },
    sudoDenied: {
      en: 'Permission denied. (Hint: try `sudo hire-me`!)',
      ru: 'Недостаточно прав. (Подсказка: попробуй `sudo hire-me`!)',
      kk: 'Рұқсат жоқ. (Кеңес: `sudo hire-me` жазып көр!)',
    },
    notFound: { en: 'command not found:', ru: 'команда не найдена:', kk: 'команда табылмады:' },
    didYouMean: { en: 'Did you mean', ru: 'Возможно, вы имели в виду', kk: 'Мүмкін мынаны айтқыңыз келді ме:' },
    typeHelp: { en: 'Type help to see available commands.', ru: 'Введите help, чтобы увидеть список команд.', kk: 'Қолжетімді командалар үшін help жазыңыз.' },
    showingRepos: { en: 'Showing', ru: 'Показано', kk: 'Көрсетілді:' },
    ofRepos: { en: 'of', ru: 'из', kk: '/' },
    publicRepos: { en: 'public repos', ru: 'публичных репо', kk: 'ашық репозиторий' },
    moreReposHint: {
      en: 'more. Try `repos go`, `repos pattern`, or scroll to Projects.',
      ru: 'ещё. Попробуй `repos go`, `repos pattern` или прокрути к разделу Проекты.',
      kk: 'тағы бар. `repos go`, `repos pattern` жазып көр немесе Жобалар бөліміне өт.',
    },
    vimHint: {
      en: 'Classic trap! Type :q! + Enter (or press Esc) to exit.',
      ru: 'Классическая ловушка! Введи :q! и нажми Enter (или Esc), чтобы выйти.',
      kk: 'Классикалық тұзақ! Шығу үшін :q! жазып Enter (немесе Esc) бас.',
    },
    vimEscaped: {
      en: 'Escaped Vim cleanly. Respect.',
      ru: 'Успешный выход из Vim. Респект.',
      kk: 'Vim-нен сәтті шықтың. Жарайсың!',
    },
    trainMsg: {
      en: 'Choo choo! You meant `ls`, right?',
      ru: 'Чух-чух! Ты же хотел написать `ls`, правда?',
      kk: 'Чух-чух! `ls` жазғың келген шығар, иә?',
    },
  },
  commandMenu: {
    placeholder: {
      en: 'Jump to section, run a command, switch language or theme...',
      ru: 'Перейти к разделу, запустить команду, сменить язык или тему...',
      kk: 'Бөлімге өту, команда орындау, тіл не тақырып ауыстыру...',
    },
    noResults: { en: 'No results for', ru: 'Ничего не найдено по запросу', kk: 'Нәтиже табылмады:' },
    groups: {
      Navigate: { en: 'Navigate', ru: 'Навигация', kk: 'Навигация' },
      Terminal: { en: 'Terminal', ru: 'Терминал', kk: 'Терминал' },
      Language: { en: 'Language', ru: 'Язык', kk: 'Тіл' },
      Themes: { en: 'Themes', ru: 'Темы', kk: 'Тақырыптар' },
      Links: { en: 'Links', ru: 'Ссылки', kk: 'Сілтемелер' },
    },
  },
} as const;
