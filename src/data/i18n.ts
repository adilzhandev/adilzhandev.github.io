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
    helpHint: {
      en: 'Click any command below to run it immediately:',
      ru: 'Кликни по любой команде ниже, чтобы сразу её запустить:',
      kk: 'Кез келген команданы бассаң, бірден орындалады:',
    },
    helpGroups: {
      profile: { en: 'About Adilzhan', ru: 'Информация обо мне', kk: 'Мен туралы ақпарат' },
      backend: { en: 'Backend & Engineering', ru: 'Бэкенд и инженерные фишки', kk: 'Бэкенд және инженерлік' },
      system: { en: 'Shell & Easter Eggs', ru: 'Терминал и пасхалки', kk: 'Терминал және пасхалкалар' },
    },
    helpProfile: [
      { cmd: 'summary', desc: { en: 'Full mini-resume in one screen (alias: cv)', ru: 'Мини-резюме обо мне за 1 команду (алиас: cv)', kk: 'Бір экрандағы шағын түйіндеме (cv)' } },
      { cmd: 'about', desc: { en: 'Who I am, AITU & engineering approach', ru: 'Обо мне, AITU и подход к разработке', kk: 'Мен туралы, AITU және тәсілім' } },
      { cmd: 'skills', desc: { en: 'Tech stack & what I am learning now', ru: 'Стек технологий и что изучаю сейчас', kk: 'Технологиялар стегі және қазір оқып жүргенім' } },
      { cmd: 'exp', desc: { en: 'Experience at a1qa & Abay Academy', ru: 'Опыт в a1qa и Abay Academy', kk: 'a1qa және Abay Academy тәжірибесі' } },
      { cmd: 'edu', desc: { en: 'Astana IT University, GPA & languages', ru: 'Astana IT University, GPA и языки', kk: 'Astana IT University, GPA және тілдер' } },
      { cmd: 'projects', desc: { en: 'Top 4 flagship projects with GitHub links', ru: '4 главных проекта со ссылками на GitHub', kk: 'GitHub сілтемелерімен 4 негізгі жоба' } },
      { cmd: 'repos', desc: { en: 'All 27 public GitHub repos (repos go / java)', ru: 'Все 27 публичных репо (repos go / java)', kk: 'Барлық 27 GitHub репо (repos go / java)' } },
      { cmd: 'certs', desc: { en: 'Cisco Linux Essentials & HackAlem AI badges', ru: 'Сертификаты Cisco Linux и HackAlem AI', kk: 'Cisco Linux және HackAlem AI сертификаттары' } },
      { cmd: 'contact', desc: { en: 'LinkedIn, GitHub & internship availability', ru: 'LinkedIn, GitHub и статус поиска стажировки', kk: 'LinkedIn, GitHub және тағылымдама мәртебесі' } },
      { cmd: 'facts', desc: { en: 'Chess, basketball, olympiad math & life', ru: 'Личные факты: шахматы, баскетбол, олимпиады', kk: 'Жеке фактілер: шахмат, баскетбол, олимпиада' } },
    ],
    helpBackend: [
      { cmd: 'api', desc: { en: 'HTTP 200 JSON profile response (curl api/me)', ru: 'Ответ REST API в JSON (curl api/me)', kk: 'REST API JSON жауабы (curl api/me)' } },
      { cmd: 'spring', desc: { en: 'Boot AdilzhanApplication (Spring Boot)', ru: 'Анимированный запуск Spring Boot профиля', kk: 'Spring Boot профилін іске қосу анимациясы' } },
      { cmd: 'docker ps', desc: { en: 'Running "containers" of my current focus', ru: 'Запущенные «контейнеры» моих активностей', kk: 'Қазіргі бағыттарым «контейнерлер» түрінде' } },
      { cmd: 'mvn test', desc: { en: 'Run animated 161+ JUnit 5 & a1qa suite', ru: 'Анимированный прогон 161+ JUnit 5 тестов', kk: '161+ JUnit 5 тестін іске қосу' } },
      { cmd: 'git log', desc: { en: 'Career & AITU timeline as a commit graph', ru: 'Таймлайн карьеры и AITU как граф коммитов', kk: 'Тәжірибе мен AITU коммит графы' } },
      { cmd: 'neofetch', desc: { en: 'ASCII Java card & system summary', ru: 'Визитка в стиле Linux neofetch', kk: 'Linux neofetch стиліндегі визит карта' } },
    ],
    helpSystem: [
      { cmd: 'lang ru', desc: { en: 'Switch language live (lang en / ru / kz)', ru: 'Сменить язык (lang en / ru / kz)', kk: 'Тілді ауыстыру (lang en / ru / kz)' } },
      { cmd: 'theme', desc: { en: 'Switch color palette (6 themes, incl. light)', ru: 'Сменить тему (6 тем, включая светлую)', kk: 'Түс тақырыбын ауыстыру (6 тақырып, ашық бар)' } },
      { cmd: 'cursor off', desc: { en: 'Toggle graph cursor trail (cursor on/off)', ru: 'Вкл/выкл графовый след курсора (cursor on/off)', kk: 'Курсор граф ізін қосу/өшіру (cursor on/off)' } },
      { cmd: 'goto projects', desc: { en: 'Scroll page to any section', ru: 'Прокрутить страницу к разделу', kk: 'Бетті кез келген бөлімге жылжыту' } },
      { cmd: 'ls', desc: { en: 'Explore virtual files (ls, cd, cat, tree, grep)', ru: 'Виртуальная ФС (ls, cd, cat, tree, grep)', kk: 'Виртуалды ФЖ (ls, cd, cat, tree, grep)' } },
      { cmd: 'sudo hire-me', desc: { en: 'Easter eggs: sudo hire-me, sl, vim, sudo rm -rf /', ru: 'Пасхалки: sudo hire-me, sl, vim, sudo rm -rf /', kk: 'Пасхалкалар: sudo hire-me, sl, vim, sudo rm -rf /' } },
    ],
    factsTitle: {
      en: '5 Quick Facts About Adilzhan',
      ru: '5 фактов об Адильжане',
      kk: 'Адильжан туралы 5 факт',
    },
    facts: [
      {
        en: '♟️ Plays Chess and trains with the Astana IT University Basketball Club.',
        ru: '♟️ Играет в шахматы и состоит в баскетбольном клубе Astana IT University.',
        kk: '♟️ Шахмат ойнайды және Astana IT University баскетбол клубының мүшесі.',
      },
      {
        en: '🤝 Holds a perfect 4.0 / 4.0 Social GPA as an active university volunteer.',
        ru: '🤝 Имеет максимальный Social GPA 4.0 / 4.0 за активное волонтёрство в вузе.',
        kk: '🤝 Университеттегі белсенді еріктілік үшін 4.0 / 4.0 Social GPA иегері.',
      },
      {
        en: '📐 Taught online mathematics at Abay Academy — prepping students for UNT, RFMSh, BIL, NIS & olympiads.',
        ru: '📐 Преподавал математику в Abay Academy — готовил к ЕНТ, РФМШ, БИЛ, НИШ и олимпиадам.',
        kk: '📐 Abay Academy-де математикадан сабақ беріп, ҰБТ, РФММ, БИЛ, НЗМ және олимпиадаларға дайындады.',
      },
      {
        en: '🐛 Caught 95% of bugs (100% of Critical & Major) in a1qa’s 3-stage QA automation program without AI crutches.',
        ru: '🐛 Нашёл 95% багов (100% Critical и Major) на стажировке a1qa и защитил live-coding без AI.',
        kk: '🐛 a1qa тағылымдамасында 95% ақау (100% Critical/Major) тауып, AI-сыз live-coding қорғады.',
      },
      {
        en: '🌍 Trilingual communicator: Kazakh (Native), Russian (Native), English (Professional).',
        ru: '🌍 Свободно говорит на 3 языках: казахский, русский и профессиональный английский.',
        kk: '🌍 3 тілде еркін сөйлейді: қазақ, орыс және кәсіби ағылшын тілі.',
      },
    ],
    dockerRows: [
      {
        name: 'aitu-se-2yr',
        status: 'Up (healthy)',
        desc: {
          en: 'B.Sc. Software Engineering · GPA 3.33 / Social 4.0',
          ru: 'Бакалавриат SE @ AITU · GPA 3.33 / Social 4.0',
          kk: 'Software Engineering @ AITU · GPA 3.33 / Social 4.0',
        },
      },
      {
        name: 'java-backend',
        status: 'Up (healthy)',
        desc: {
          en: 'Java 17 · Spring Boot · SQL · JUnit 5 · 27 repos',
          ru: 'Java 17 · Spring Boot · SQL · JUnit 5 · 27 репо',
          kk: 'Java 17 · Spring Boot · SQL · JUnit 5 · 27 репо',
        },
      },
      {
        name: 'learning-now',
        status: 'Up (building)',
        desc: {
          en: 'Spring Data JPA · Hibernate · Docker',
          ru: 'Spring Data JPA · Hibernate · Docker',
          kk: 'Spring Data JPA · Hibernate · Docker',
        },
      },
      {
        name: 'career-status',
        status: 'Up (open)',
        desc: {
          en: 'Open to Java Backend Internship · Astana / Remote',
          ru: 'Ищу стажировку Java Backend · Астана / Удалённо',
          kk: 'Java Backend тағылымдамасына ашық · Астана / Қашықтан',
        },
      },
    ],
    summaryHeader: {
      en: 'MINI-RESUME · ADILZHAN KUANDYKOV',
      ru: 'МИНИ-РЕЗЮМЕ · АДИЛЬЖАН КУАНДЫКОВ',
      kk: 'ШАҒЫН ТҮЙІНДЕМЕ · АДИЛЬЖАН КУАНДЫКОВ',
    },
    copyLinkedin: { en: 'Copy LinkedIn', ru: 'Копировать LinkedIn', kk: 'LinkedIn көшіру' },
    copied: { en: 'Copied!', ru: 'Скопировано!', kk: 'Көшірілді!' },
    seeAll27: {
      en: 'Run `repos` to browse all 27 public GitHub repositories.',
      ru: 'Введи `repos`, чтобы увидеть все 27 публичных репозиториев GitHub.',
      kk: 'Барлық 27 GitHub репозиторийін көру үшін `repos` жаз.',
    },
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
