import { PROFILE } from './profile';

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
  accentVar: string;
  summary: string;
}

export const VIRTUAL_FILES: VirtualFileMeta[] = [
  {
    id: 'README.md',
    name: 'README.md',
    dir: '',
    lang: 'markdown',
    badge: 'MD',
    accentVar: '--accent-blue',
    summary: 'Overview, neofetch card & quick highlights',
  },
  {
    id: 'src/Adilzhan.java',
    name: 'Adilzhan.java',
    dir: 'src',
    lang: 'java',
    badge: 'JAVA',
    accentVar: '--accent-peach',
    summary: 'Java 17 bio class, story & currently learning',
  },
  {
    id: 'src/Experience.log',
    name: 'Experience.log',
    dir: 'src',
    lang: 'log',
    badge: 'LOG',
    accentVar: '--accent-green',
    summary: 'a1qa QA Automation Intern & Abay Academy',
  },
  {
    id: 'src/Education.md',
    name: 'Education.md',
    dir: 'src',
    lang: 'markdown',
    badge: 'MD',
    accentVar: '--accent-sky',
    summary: 'Astana IT University, GPA & languages',
  },
  {
    id: 'src/Skills.json',
    name: 'Skills.json',
    dir: 'src',
    lang: 'json',
    badge: 'JSON',
    accentVar: '--accent-yellow',
    summary: 'Backend stack, testing, CS fundamentals & learning',
  },
  {
    id: 'src/Certs.md',
    name: 'Certs.md',
    dir: 'src',
    lang: 'markdown',
    badge: 'CERT',
    accentVar: '--accent-mauve',
    summary: 'Cisco Linux Essentials & HackAlem AI',
  },
  {
    id: 'projects/graph-algorithms.md',
    name: 'graph-algorithms.md',
    dir: 'projects',
    lang: 'markdown',
    badge: 'PRJ',
    accentVar: '--accent-peach',
    summary: '104 JUnit tests, 100k-node DAG & CI',
  },
  {
    id: 'projects/data-structures.md',
    name: 'data-structures.md',
    dir: 'projects',
    lang: 'markdown',
    badge: 'PRJ',
    accentVar: '--accent-peach',
    summary: 'Zero-dep Java collections & JOL analysis',
  },
  {
    id: 'projects/school-management.md',
    name: 'school-management.md',
    dir: 'projects',
    lang: 'markdown',
    badge: 'PRJ',
    accentVar: '--accent-peach',
    summary: 'Pure Java 17 app with 6 GoF design patterns',
  },
  {
    id: 'projects/tapsyrma-ai.md',
    name: 'tapsyrma-ai.md',
    dir: 'projects',
    lang: 'markdown',
    badge: 'AI',
    accentVar: '--accent-teal',
    summary: 'HackAlem AI Hackathon full-stack platform',
  },
  {
    id: 'contact.sh',
    name: 'contact.sh',
    dir: '',
    lang: 'bash',
    badge: 'SH',
    accentVar: '--accent-teal',
    summary: 'GitHub, LinkedIn & internship availability',
  },
];

export const VFS_DIRS = ['', 'src', 'projects'] as const;
export type VfsDir = (typeof VFS_DIRS)[number];

export function getFileMeta(id: FileId): VirtualFileMeta {
  return VIRTUAL_FILES.find((f) => f.id === id) ?? VIRTUAL_FILES[0];
}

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

  // Exact path match (case-insensitive)
  const exact = VIRTUAL_FILES.find((f) => f.id.toLowerCase() === normalized);
  if (exact) return exact.id;

  // Basename or stem match (e.g., "Adilzhan.java", "skills", "graph-algorithms", "tapsyrma")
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
      { name: 'README.md', type: 'file', fileId: 'README.md', size: '2.4K', desc: 'Portfolio overview & neofetch' },
      { name: 'src/', type: 'dir', size: '4.0K', desc: 'Java bio, experience, education, skills, certs' },
      { name: 'projects/', type: 'dir', size: '4.0K', desc: '4 featured engineering projects' },
      { name: 'contact.sh', type: 'file', fileId: 'contact.sh', size: '1.1K', desc: 'Links & internship availability' },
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

export function getPlaintextFileContent(fileId: FileId): string {
  switch (fileId) {
    case 'README.md':
      return [
        `# ${PROFILE.fullName} (@${PROFILE.handle})`,
        `${PROFILE.headline}`,
        `Location: ${PROFILE.location} (${PROFILE.workPreference})`,
        '',
        PROFILE.aboutParagraphs[0],
        '',
        'Highlights:',
        ...PROFILE.aboutBullets.map((b) => `  • ${b}`),
        '',
        `Currently learning: ${PROFILE.currentlyLearning.join(', ')}`,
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
        '    String name = "Adilzhan Kuandykov";',
        '    String role = "Java Backend Developer";',
        '    String university = "Astana IT University (2nd Year SE)";',
        '    String location = "Astana, Kazakhstan";',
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
        '',
        '    public static void main(String[] args) {',
        '        System.out.println("Open to Java Backend internships in Astana or remote!");',
        '        System.out.println("GitHub: https://github.com/adilzhandev");',
        '    }',
        '}',
      ].join('\n');

    case 'src/Experience.log':
      return PROFILE.experience
        .map((exp) =>
          [
            `[${exp.dates}] ${exp.role} @ ${exp.company} (${exp.type} · ${exp.location})`,
            ...exp.highlights.map((h) => `  - ${h}`),
            `  Skills: ${exp.skills.join(', ')}`,
          ].join('\n')
        )
        .join('\n\n');

    case 'src/Education.md':
      return [
        `# ${PROFILE.university}`,
        `${PROFILE.degree} (${PROFILE.studyDates})`,
        `Academic GPA: ${PROFILE.gpa}`,
        `Social GPA:   ${PROFILE.socialGpa}`,
        `Activities:   ${PROFILE.activities.join(', ')}`,
        '',
        'Languages:',
        ...PROFILE.languages.map((l) => `  - ${l.name}: ${l.level}`),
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
            `• ${c.name} — ${c.issuer} (${c.issued})`,
            c.credentialId ? `  ID:  ${c.credentialId}` : null,
            `  URL: ${c.credentialUrl}`,
            `  ${c.summary}`,
          ]
            .filter(Boolean)
            .join('\n')
        )
        .join('\n\n');

    case 'contact.sh':
      return [
        '#!/usr/bin/env bash',
        `# Contact ${PROFILE.fullName} (@${PROFILE.handle})`,
        `echo "Status:   Open to Java Backend Internships (${PROFILE.workPreference})"`,
        `echo "GitHub:   ${PROFILE.links.github}"`,
        `echo "LinkedIn: ${PROFILE.links.linkedin}"`,
        PROFILE.links.email ? `echo "Email:    ${PROFILE.links.email}"` : '# Tip: add email/telegram in src/data/profile.ts',
      ].join('\n');

    default: {
      const project = PROFILE.projects.find((p) => p.fileId === fileId);
      if (!project) return '';
      return [
        `# ${project.name}`,
        `${project.context}`,
        '',
        project.description,
        '',
        'Key Engineering Highlights:',
        ...project.highlights.map((h) => `  • ${h}`),
        '',
        `Tech Stack: ${project.stack.join(' · ')}`,
        project.githubUrl ? `GitHub:     ${project.githubUrl}` : '',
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
