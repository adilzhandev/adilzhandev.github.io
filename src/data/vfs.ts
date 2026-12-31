import { PROFILE } from './profile';
import { Lang, t, UI } from './i18n';

export type FileId =
  | 'README.md'
  | 'src/Adilzhan.java'
  | 'src/Experience.log'
  | 'src/Education.md'
  | 'src/Skills.json'
  | 'src/Certs.md'
  | 'projects/graph-algorithms.md'
  | 'projects/data-structures.md'
  | 'projects/school-management.md'
  | 'projects/tapsyrma-ai.md'
  | 'contact.sh';

export interface VirtualFileMeta {
  id: FileId;
  name: string;
  dir: '' | 'src' | 'projects';
  lang: 'markdown' | 'java' | 'log' | 'json' | 'bash';
  badge: string;
  summary: string;
}

export const VIRTUAL_FILES: VirtualFileMeta[] = [
  { id: 'README.md', name: 'README.md', dir: '', lang: 'markdown', badge: 'MD', summary: 'Overview & highlights' },
  { id: 'src/Adilzhan.java', name: 'Adilzhan.java', dir: 'src', lang: 'java', badge: 'JAVA', summary: 'Java 17 bio class' },
  { id: 'src/Experience.log', name: 'Experience.log', dir: 'src', lang: 'log', badge: 'LOG', summary: 'a1qa & Abay Academy' },
  { id: 'src/Education.md', name: 'Education.md', dir: 'src', lang: 'markdown', badge: 'MD', summary: 'Astana IT University' },
  { id: 'src/Skills.json', name: 'Skills.json', dir: 'src', lang: 'json', badge: 'JSON', summary: 'Tech stack & learning' },
  { id: 'src/Certs.md', name: 'Certs.md', dir: 'src', lang: 'markdown', badge: 'CERT', summary: 'Cisco & HackAlem AI' },
  { id: 'projects/graph-algorithms.md', name: 'graph-algorithms.md', dir: 'projects', lang: 'markdown', badge: 'PRJ', summary: '104 JUnit tests, CI' },
  { id: 'projects/data-structures.md', name: 'data-structures.md', dir: 'projects', lang: 'markdown', badge: 'PRJ', summary: 'JOL analysis, 30 tests' },
  { id: 'projects/school-management.md', name: 'school-management.md', dir: 'projects', lang: 'markdown', badge: 'PRJ', summary: '6 GoF design patterns' },
  { id: 'projects/tapsyrma-ai.md', name: 'tapsyrma-ai.md', dir: 'projects', lang: 'markdown', badge: 'AI', summary: 'HackAlem AI Hackathon' },
  { id: 'contact.sh', name: 'contact.sh', dir: '', lang: 'bash', badge: 'SH', summary: 'Links & availability' },
];

export const VFS_DIRS = ['', 'src', 'projects'] as const;
export type VfsDir = (typeof VFS_DIRS)[number];

export function normalizeVfsPath(cwd: VfsDir, rawTarget: string): string {
  const target = rawTarget.trim().replace(/\/+$/, '');
  if (!target || target === '~' || target === '~/portfolio' || target === '/') {
    return '';
  }

  let baseParts: string[] = [];
  let targetParts: string[] = [];

  if (target.startsWith('~/portfolio/')) {
    targetParts = target.slice('~/portfolio/'.length).split('/');
  } else if (target.startsWith('~/')) {
    targetParts = target.slice(2).split('/');
  } else if (target.startsWith('/')) {
    targetParts = target.slice(1).split('/');
  } else {
    baseParts = cwd ? cwd.split('/') : [];
    targetParts = target.split('/');
  }

  const stack = [...baseParts];
  for (const part of targetParts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      stack.pop();
    } else {
      stack.push(part);
    }
  }
  return stack.join('/');
}

export function resolveFileId(cwd: VfsDir, rawTarget: string): FileId | null {
  const normalized = normalizeVfsPath(cwd, rawTarget).toLowerCase();
  if (!normalized) return null;

  const exact = VIRTUAL_FILES.find((f) => f.id.toLowerCase() === normalized);
  if (exact) return exact.id;

  const clean = rawTarget.trim().toLowerCase().replace(/^\.\//, '');
  const byName = VIRTUAL_FILES.find(
    (f) =>
      f.name.toLowerCase() === clean ||
      f.name.toLowerCase().replace(/\.[^.]+$/, '') === clean ||
      f.id.toLowerCase().replace(/\.[^.]+$/, '') === clean ||
      f.id.toLowerCase().includes(clean)
  );
  return byName ? byName.id : null;
}

export function listDirEntries(dir: VfsDir): { name: string; type: 'dir' | 'file'; fileId?: FileId; size: string; desc: string }[] {
  if (dir === '') {
    return [
      { name: 'README.md', type: 'file', fileId: 'README.md', size: '2.4K', desc: 'Portfolio overview' },
      { name: 'src/', type: 'dir', size: '4.0K', desc: 'Java bio, experience, education, skills, certs' },
      { name: 'projects/', type: 'dir', size: '4.0K', desc: 'Featured engineering projects' },
      { name: 'contact.sh', type: 'file', fileId: 'contact.sh', size: '1.1K', desc: 'Links & availability' },
    ];
  }
  return VIRTUAL_FILES.filter((f) => f.dir === dir).map((f) => ({
    name: f.name,
    type: 'file',
    fileId: f.id,
    size: f.lang === 'java' ? '2.8K' : '1.9K',
    desc: f.summary,
  }));
}

export function getPlaintextFileContent(fileId: FileId, lang: Lang = 'en'): string {
  switch (fileId) {
    case 'README.md':
      return [
        `# ${t(UI.hero.fullName, lang)} (@${PROFILE.handle})`,
        `${t(PROFILE.role, lang)} · ${PROFILE.university}`,
        `${t(PROFILE.workPreference, lang)}`,
        '',
        t(PROFILE.aboutParagraphs[0], lang),
        '',
        `Email:    ${PROFILE.links.email}`,
        `Phone:    ${PROFILE.links.phone}`,
        `GitHub:   ${PROFILE.links.github}`,
        `LinkedIn: ${PROFILE.links.linkedin}`,
      ].join('\n');

    case 'src/Adilzhan.java':
      return [
        'package dev.adilzhan.portfolio;',
        '',
        'import java.util.List;',
        '',
        'public class Adilzhan {',
        `    String name = "${t(UI.hero.fullName, lang)}";`,
        `    String role = "${t(PROFILE.role, lang)}";`,
        '    String university = "Astana IT University";',
        `    String location = "${t(PROFILE.location, lang)}";`,
        '    boolean openToWork = true;',
        '',
        '    List<String> coreStack = List.of(',
        '        "Java 17", "Spring Boot", "OOP", "SQL",',
        '        "PostgreSQL", "JUnit 5", "Maven", "Git", "Linux"',
        '    );',
        '',
        '    List<String> currentlyLearning = List.of(',
        '        "Spring Data JPA", "Hibernate", "Docker"',
        '    );',
        '}',
      ].join('\n');

    case 'src/Experience.log':
      return PROFILE.experience
        .map((exp) =>
          [
            `[${t(exp.dates, lang)}] ${t(exp.role, lang)} @ ${exp.company} (${t(exp.type, lang)})`,
            ...exp.highlights.map((h) => `  - ${t(h, lang)}`),
          ].join('\n')
        )
        .join('\n\n');

    case 'src/Education.md':
      return [
        `# ${PROFILE.university}`,
        `${t(PROFILE.degree, lang)} (${t(PROFILE.studyDates, lang)})`,
        `Academic GPA: ${PROFILE.gpa}`,
        `Social GPA:   ${PROFILE.socialGpa}`,
        `Activities:   ${PROFILE.activities.map((a) => t(a, lang)).join(', ')}`,
      ].join('\n');

    case 'src/Skills.json': {
      const obj: Record<string, string[]> = {};
      for (const g of PROFILE.skillGroups) {
        obj[g.key] = g.items;
      }
      return JSON.stringify(obj, null, 2);
    }

    case 'src/Certs.md':
      return PROFILE.certifications
        .map((c) =>
          [
            `• ${c.name} — ${c.issuer} (${t(c.issued, lang)})`,
            c.credentialId ? `  ID:  ${c.credentialId}` : null,
            `  URL: ${c.credentialUrl}`,
            `  ${t(c.summary, lang)}`,
          ]
            .filter(Boolean)
            .join('\n')
        )
        .join('\n\n');

    case 'contact.sh':
      return [
        '#!/usr/bin/env bash',
        `# ${t(UI.hero.fullName, lang)} (@${PROFILE.handle})`,
        `echo "Status:   ${t(PROFILE.workPreference, lang)}"`,
        `echo "Email:    ${PROFILE.links.email}"`,
        `echo "Phone:    ${PROFILE.links.phone}"`,
        `echo "GitHub:   ${PROFILE.links.github}"`,
        `echo "LinkedIn: ${PROFILE.links.linkedin}"`,
      ].join('\n');

    default: {
      const project = PROFILE.projects.find((p) => p.fileId === fileId);
      if (!project) return '';
      return [
        `# ${t(project.name, lang)}`,
        `${t(project.context, lang)}`,
        '',
        t(project.description, lang),
        '',
        ...project.highlights.map((h) => `  • ${t(h, lang)}`),
        '',
        `Stack:  ${project.stack.join(' · ')}`,
        project.githubUrl ? `GitHub: ${project.githubUrl}` : '',
      ]
        .filter((line) => line !== undefined)
        .join('\n');
    }
  }
}

export function generateAsciiTree(): string {
  return [
    '~/portfolio',
    '├── README.md',
    '├── src/',
    '│   ├── Adilzhan.java',
    '│   ├── Experience.log',
    '│   ├── Education.md',
    '│   ├── Skills.json',
    '│   └── Certs.md',
    '├── projects/',
    '│   ├── graph-algorithms.md',
    '│   ├── data-structures.md',
    '│   ├── school-management.md',
    '│   └── tapsyrma-ai.md',
    '└── contact.sh',
    '',
    '2 directories, 11 files',
  ].join('\n');
}
