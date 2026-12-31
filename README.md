# Adilzhan Kuandykov (`@adilzhandev`) — Portfolio

Modern dark-minimal portfolio website with an interactive Hero Terminal & `⌘K` Command Menu — built for **Adilzhan Kuandykov**, 2nd-year Software Engineering student at Astana IT University & Java Backend Intern Candidate.

## Highlights

- **Modern Dark Minimal Design:** Clean editorial typography (`Plus Jakarta Sans` + `Inter` + `JetBrains Mono`), airy layout, Projects, Experience, Education, Certifications, and Tech Stack — immediately readable by recruiters and engineers alike.
- **Interactive Hero Terminal & Expandable CLI Modal (`Ctrl+\``):**
  - Clickable command chips (`mvn test`, `git log`, `neofetch`, `sudo hire-me`, `theme`, `help`)
  - Animated `mvn test` runner showcasing 147+ JUnit tests & a1qa 95% bug-detection audit
  - Virtual filesystem (`ls`, `cd`, `cat`, `tree`, `grep`), `Tab` autocomplete, command history, and fuzzy typo suggestions
  - Easter eggs: `sudo hire-me`, `sudo rm -rf /`, `sl`, `vim`
- **Command Menu (`Ctrl+K` / `⌘K`):** Jump to any section, run terminal commands, or switch between 5 color themes (`Obsidian Minimal`, `Catppuccin Mocha`, `Tokyo Night`, `Gruvbox Dark`, `Matrix Green`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Customizing Content

Update all profile details, projects, or add your Email / Telegram / CV PDF URL in a single file: `src/data/profile.ts`.
