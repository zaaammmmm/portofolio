import type { Lang } from '../i18n/ui';
import {
  ALL_COMMITTEE_ROWS_EN,
  ARCHIVE_HIGHLIGHTS_EN,
  CERT_EN,
  COMMITTEE_EN,
  KEY_PILLARS_EN,
  ORG_EN,
  PROFILE_EN,
  PROJECT_EN,
  TECHNICAL_ROLES_EN,
  TIMELINE_BLOCKS_EN,
  TOOL_GROUP_HEADINGS_EN,
} from './master-portfolio.en';

export type ProjectPart = 'bagian-1' | 'bagian-2' | 'bagian-3' | 'bagian-4';

export interface ProjectEntry {
  no: number;
  id: string;
  title: string;
  category: string;
  part: ProjectPart;
  featured?: boolean;
  role?: string;
  commits?: string;
  metricA?: { value: string; label: string };
  metricB?: { value: string; label: string };
  metricC?: { value: string; label: string };
  award?: string;
  status?: string;
  summary: string;
  highlights?: string[];
  tech: string[];
  demoUrl?: string;
  repoUrl?: string;
  secondaryRepoUrl?: string;
  image?: string;
  note?: string;
}

export interface OrganizationEntry {
  level: 'SMP' | 'SMA' | 'Kuliah' | 'KKN';
  institution: string;
  role: string;
  period: string;
  points: string[];
  featured?: boolean;
  badgeCode: string;
  accent: string;
}

export interface CommitteeEntry {
  institution: 'SMAN 3 Palu' | 'UIN Sunan Kalijaga Yogyakarta';
  year: string;
  role: string;
  event: string;
  featured?: boolean;
  badgeCode: string;
  accent: string;
}

export interface CertificateEntry {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  year: string;
  credentialNo: string;
  image: string;
}

export const PROFILE = {
  name: 'Ahmad Zamroni Trikarta',
  shortName: 'AHMAD ZAMRONI TRIKARTA',
  eyebrow: 'SOFTWARE ENGINEERING & CREATIVE TECH',
  year: '2026',
  roleTags: ['Software Engineer', 'Full-Stack & AI', 'System Architect'],
  bioParagraphs: [
    'Mahasiswa Informatika UIN Sunan Kalijaga Yogyakarta. Saya membangun layanan autentikasi SSO kampus (My-SUKA), aplikasi web dan mobile (SISKA, TERAS SC, Posify), serta sistem AI dan RAG yang dipakai langsung di lapangan.',
    'Di luar pengembangan software, saya juga mengerjakan game 3D Unity, proyek IoT, dan digitalisasi UMKM saat KKN 120 Magelang, serta aktif memimpin Departemen SDM HMPS Informatika dan kesekretariatan PERMADANI.',
  ],
  education: [
    {
      institution: 'UIN Sunan Kalijaga Yogyakarta',
      program: 'S1 Informatika',
      period: '2023 – Sekarang',
      code: 'UIN',
      accent: '#0f766e',
    },
    {
      institution: 'SMA Negeri 3 Palu',
      program: 'Pendidikan Menengah Atas · Ketua MPK (2021/2022)',
      period: '2020 – 2023',
      code: 'SMA3',
      accent: '#1d4ed8',
    },
  ],
  location: 'Yogyakarta, Indonesia',
  email: 'ahmadtrikarta5@gmail.com',
  githubHandle: 'github.com/zaaammmmm',
  githubUrl: 'https://github.com/zaaammmmm/',
  linkedinHandle: 'Ahmad Zamroni Trikarta',
  linkedinUrl: 'https://www.linkedin.com/in/ahmad-zamroni-trikarta',
  instagramHandle: '@ahmadtrykarta',
  instagramUrl: 'https://www.instagram.com/ahmadtrykarta/',
  portrait: '/profile/profile-resume.webp',
  cutout: '/profile/home.webp',
  sectionPhotos: {
    home: '/profile/home.webp',
    about: '/profile/about.webp',
    skills: '/profile/skills.webp',
    experience: '/profile/experience.webp',
    projects: '/profile/projects.webp',
  },
} as const;

export const KEY_PILLARS = [
  {
    title: 'Arsitektur Sistem & SSO',
    body: 'Merancang central identity directory, kontrak SSO v1.1 lintas microapp, RBAC, audit logging, dan deployment Docker/Caddy.',
  },
  {
    title: 'Full-Stack & Offline-First PWA',
    body: 'Mengembangkan aplikasi web dan mobile end-to-end dengan Next.js, FastAPI, Flutter, Supabase/PostgreSQL, Firestore, dan IndexedDB.',
  },
  {
    title: 'Integrasi AI, Data & IoT',
    body: 'Membangun chatbot AI RAG/LLM, evaluasi kode berbasis Gemini API, inferensi ONNX, pipeline scraping, serta monitoring IoT ESP32/MQTT.',
  },
  {
    title: 'Kepemimpinan & Eksekusi Produk',
    body: 'Memimpin proyek lintas branch GitHub, mengkoordinasikan SDM di HMPS Informatika, serta memimpin kepanitiaan skala nasional.',
  },
] as const;

export const TECHNICAL_ROLES = [
  {
    title: 'Backend, Security & Infra',
    bullets: [
      'REST API Python (FastAPI) & Node.js (Express)',
      'SQL, PostgreSQL, PostGIS, MongoDB, Firestore, Redis',
      'SSO/OAuth/JWT, Argon2id, Supabase RLS, CSRF/RSC hardening',
      'Docker Compose, Caddy Reverse Proxy & E2E/Unit Test',
    ],
  },
  {
    title: 'Full-Stack, AI & Mobile',
    bullets: [
      'TypeScript, React, Next.js, Vite, Astro, Tailwind CSS',
      'Flutter & Dart (Riverpod, GoRouter, Maps) + PWA/IndexedDB',
      'AI RAG, OpenAI/Gemini LLM, ONNX & RapidFuzz',
      'Realtime WebSocket (Socket.IO) & VS Code Extension',
    ],
  },
  {
    title: 'Game, Creative & Kepemimpinan',
    bullets: [
      'Game VR/AR & 3D (Godot 4.6 OpenXR PICO 4, Unity C#, AI State Machine)',
      'Creative Coding 3D (Processing) & Visual Branding UMKM',
      'Dokumentasi Media KKN 120 (After Movie & Bumper)',
      'Kepemimpinan Organisasi, SDM & Manajemen Acara',
    ],
  },
] as const;

export const TOOL_GROUPS = [
  {
    heading: 'Bahasa & Framework Utama',
    items: [
      { label: 'TypeScript', code: 'TS', bg: '#3178C6', fg: '#FFFFFF' },
      { label: 'Python', code: 'PY', bg: '#3776AB', fg: '#FFD43B' },
      { label: 'Next.js', code: 'NX', bg: '#111827', fg: '#FFFFFF' },
      { label: 'React', code: 'RE', bg: '#0EA5E9', fg: '#FFFFFF' },
      { label: 'FastAPI', code: 'FA', bg: '#059669', fg: '#FFFFFF' },
      { label: 'Flutter', code: 'FL', bg: '#02569B', fg: '#FFFFFF' },
      { label: 'Unity C#', code: 'U3D', bg: '#1F2937', fg: '#FFFFFF' },
      { label: 'Godot / VR', code: 'GD', bg: '#478CBF', fg: '#FFFFFF' },
    ],
  },
  {
    heading: 'Database, Cloud & Infra',
    items: [
      { label: 'PostgreSQL', code: 'PG', bg: '#336791', fg: '#FFFFFF' },
      { label: 'Supabase', code: 'SB', bg: '#15803D', fg: '#FFFFFF' },
      { label: 'Firebase', code: 'FB', bg: '#EA580C', fg: '#FFFFFF' },
      { label: 'Docker', code: 'DK', bg: '#2563EB', fg: '#FFFFFF' },
      { label: 'GitHub', code: 'GH', bg: '#18181B', fg: '#FFFFFF' },
      { label: 'MongoDB', code: 'MG', bg: '#166534', fg: '#FFFFFF' },
    ],
  },
  {
    heading: 'AI, IoT & Creative Media',
    items: [
      { label: 'AI / LLM', code: 'AI', bg: '#4F46E5', fg: '#FFFFFF' },
      { label: 'ONNX', code: 'OX', bg: '#0F766E', fg: '#FFFFFF' },
      { label: 'ESP32', code: 'IOT', bg: '#B45309', fg: '#FFFFFF' },
      { label: 'Processing', code: 'P3', bg: '#1D4ED8', fg: '#FFFFFF' },
      { label: 'Tailwind', code: 'TW', bg: '#0284C7', fg: '#FFFFFF' },
      { label: 'Media/Design', code: 'UI', bg: '#BE123C', fg: '#FFFFFF' },
    ],
  },
] as const;

export const ORGANIZATIONS: OrganizationEntry[] = [
  {
    level: 'Kuliah',
    institution: 'HMPS Informatika UIN Sunan Kalijaga',
    role: 'Koordinator Departemen SDM (2024/2025) & Staf SDM (2023/2024)',
    period: '2023 – 2025',
    badgeCode: 'HMPS',
    accent: '#0284c7',
    featured: true,
    points: [
      'Mengkoordinasikan Departemen SDM, mengelola anggota, serta menyusun dan menjalankan program kerja internal.',
      'Monitoring kegiatan dan pengembangan sumber daya mahasiswa Informatika dalam dua periode kepengurusan.',
    ],
  },
  {
    level: 'Kuliah',
    institution: 'PERMADANI UIN Sunan Kalijaga',
    role: 'Sekretaris 1 (2024/2025) & Sekretaris 2 (2023/2024)',
    period: '2023 – 2025',
    badgeCode: 'PRMD',
    accent: '#0f766e',
    featured: true,
    points: [
      'Menjalankan administrasi utama organisasi KIP-K, surat-menyurat, dokumentasi, dan pengelolaan agenda.',
      'Mengawal koordinasi administratif lintas pengurus dalam dua periode kepengurusan.',
    ],
  },
  {
    level: 'SMA',
    institution: 'MPK SMAN 3 Palu',
    role: 'Ketua MPK (2021/2022) & Staf Komisi A (2020/2021)',
    period: '2020 – 2022',
    badgeCode: 'MPK',
    accent: '#1d4ed8',
    featured: true,
    points: [
      'Memimpin organisasi MPK, memimpin rapat, mengkoordinasikan anggota, serta menjalankan fungsi representasi dan pengawasan internal.',
    ],
  },
  {
    level: 'Kuliah',
    institution: 'Study Club Informatika UIN Sunan Kalijaga',
    role: 'Public Relations (Humas)',
    period: '2025 – Sekarang',
    badgeCode: 'SC',
    accent: '#2563eb',
    featured: true,
    points: [
      'Menjalankan peran Hubungan Masyarakat (Humas) pada komunitas Study Club Informatika UIN Sunan Kalijaga.',
    ],
  },
  {
    level: 'KKN',
    institution: 'KKN 120 UIN Sunan Kalijaga (Dusun Tempak Kulon, Magelang)',
    role: 'Divisi Publikasi, Dekorasi & Dokumentasi (PDD)',
    period: '2026',
    badgeCode: 'KKN',
    accent: '#059669',
    points: [
      'Publikasi & konten digital kegiatan, dokumentasi foto/video arsip visual, desain banner/logo/UMKM, serta produksi After Movie & Bumper.',
    ],
  },
  {
    level: 'SMA',
    institution: 'Dewan Ambalan Pramuka SMAN 3 Palu',
    role: 'Sekretaris Putra',
    period: '2021/2022',
    badgeCode: 'DA',
    accent: '#b45309',
    featured: true,
    points: [
      'Administrasi Dewan Ambalan, dokumentasi kegiatan, pengelolaan agenda, dan koordinasi kegiatan kepramukaan.',
    ],
  },
  {
    level: 'SMP',
    institution: 'SMPN 1 Sigi',
    role: 'Sekretaris MPK (2019/2020) & Sekretaris OSIS (2018/2019)',
    period: '2018 – 2020',
    badgeCode: 'OSIS',
    accent: '#475569',
    points: [
      'Administrasi OSIS & MPK, surat-menyurat, dokumentasi, pengelolaan agenda, serta pengurus aktif Pramuka dan Paskibra (2018–2020).',
    ],
  },
];

export const COMMITTEES: CommitteeEntry[] = [
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2024',
    role: 'Koordinator Acara',
    event: 'UINIC 6.0 Nasional (UIN Informatics Competition)',
    featured: true,
    badgeCode: 'UINIC',
    accent: '#2563eb',
  },
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2024',
    role: 'Ketua Panitia',
    event: 'Seminar Career Preparation Nasional HMPS Informatika',
    featured: true,
    badgeCode: 'SEM',
    accent: '#0f766e',
  },
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2024–2025',
    role: 'Divisi PDD & Kakak Pembimbing (Kabim)',
    event: 'INFONIC - Introduction for Informatics (2 Periode)',
    featured: true,
    badgeCode: 'INFO',
    accent: '#d97706',
  },
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2025',
    role: 'Staf Divisi Acara & Humas/PDD',
    event: 'UINIC 7.0 Nasional & SPORTIF HMPS Informatika',
    featured: true,
    badgeCode: 'UIN7',
    accent: '#7c3aed',
  },
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2023–2024',
    role: 'Sekretaris II & Sekretaris Panitia',
    event: 'Mubes IV & Mubes V PERMADANI Sunan Kalijaga',
    featured: true,
    badgeCode: 'MUBES',
    accent: '#059669',
  },
  {
    institution: 'SMAN 3 Palu',
    year: '2020–2022',
    role: 'Ketua Panitia, Presidium Tetap & Koorlap',
    event: 'Ramadhan Fest, MPLS, Mubes/Raker (2 Periode) & FEDUS Nasional',
    featured: true,
    badgeCode: 'SMANTI',
    accent: '#b45309',
  },
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2024 & 2025',
    role: 'Divisi Acara & Presidium Tetap',
    event: 'Rapat Kerja HMPS Informatika (2 Periode)',
    badgeCode: 'RAKER',
    accent: '#334155',
  },
  {
    institution: 'UIN Sunan Kalijaga Yogyakarta',
    year: '2024',
    role: 'Divisi Logistik',
    event: 'PBAK FST UIN Sunan Kalijaga',
    badgeCode: 'PBAK',
    accent: '#475569',
  },
  {
    institution: 'Digital Future Leaders 3.0 × UNDP Indonesia',
    year: '2026',
    role: 'Pemateri Workshop · Ethical AI Use',
    event: 'Workshop "Pakai AI, Pakai Hati" (11 Des 2026 · Zoom)',
    featured: true,
    badgeCode: 'DFL',
    accent: '#059669',
  },
];

export const ALL_COMMITTEE_ROWS: Array<{
  year: string;
  institution: string;
  role: string;
  event: string;
}> = [
  { year: '2020', institution: 'SMAN 3 Palu', role: 'Ketua Panitia', event: 'Ramadhan Fest' },
  { year: '2021', institution: 'SMAN 3 Palu', role: 'Kakak Pembimbing (Kabim)', event: 'Masa Pengenalan Lingkungan Sekolah (MPLS)' },
  { year: '2021–2022', institution: 'SMAN 3 Palu', role: 'Presidium Tetap', event: 'Mubes dan Rapat Kerja (dua periode)' },
  { year: '2022', institution: 'SMAN 3 Palu', role: 'Koordinator Lapangan', event: 'Masa Pengenalan Lingkungan Sekolah (MPLS)' },
  { year: '2022', institution: 'SMAN 3 Palu', role: 'Koordinator Lapangan', event: 'FEDUS (Festival Education Smanti) Nasional' },
  { year: '2023', institution: 'UIN Sunan Kalijaga', role: 'Sekretaris II', event: 'Mubes IV PERMADANI Sunan Kalijaga (organisasi KIP-K)' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Divisi Acara & Presidium Tetap', event: 'Rapat Kerja HMPS Informatika' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Ketua Panitia', event: 'Seminar Career Preparation Nasional HMPS Informatika' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Divisi Logistik', event: 'PBAK FST UIN Sunan Kalijaga' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Divisi PDD & Kabim', event: 'INFONIC - Introduction for Informatics, HMPS Informatika' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Koordinator Acara', event: 'UINIC 6.0 (UIN Informatics Competition) Nasional' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Sekretaris Panitia', event: 'Mubes V PERMADANI Sunan Kalijaga (organisasi KIP-K)' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'Divisi Acara & Presidium Tetap', event: 'Rapat Kerja HMPS Informatika' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'Divisi PDD & Kabim', event: 'INFONIC - Introduction for Informatics, HMPS Informatika' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'Staf Divisi Acara', event: 'UINIC 7.0 (UIN Informatics Competition) Nasional' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'Divisi Humas & PDD', event: 'SPORTIF (Sport and Art Informatics), HMPS Informatika' },
  { year: '2026', institution: 'Digital Future Leaders 3.0 × UNDP Indonesia', role: 'Pemateri Workshop', event: 'Workshop "Pakai AI, Pakai Hati" - Ethical AI Use (Daring via Zoom)' },
];

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: 'cert-uinic-8',
    title: 'Best Favorite - Web Dev UINIC 8.0',
    subtitle: 'Tim TWONCE · Karya: DEEN-Islamic Interactive Learning Platform',
    issuer: 'HMPS Informatika UIN Sunan Kalijaga',
    year: '2026',
    credentialNo: '1296.1030/B-1/UINIC/HMPS-IT/UIN-SK/XI/2026',
    image: '/certificates/lomba/best.webp',
  },
  {
    id: 'cert-workshop-ai',
    title: 'Pemateri Workshop "Pakai AI, Pakai Hati"',
    subtitle: 'Ethical AI Use · Full-Stack, Backend & Identity Systems',
    issuer: 'Digital Future Leaders 3.0 × UNDP Indonesia',
    year: '2026',
    credentialNo: 'DFL-3.0 / UNDP Indonesia',
    image: '/certificates/workshop/pemateri.webp',
  },
  {
    id: 'cert-kkn-120',
    title: 'Divisi PDD - KKN 120 Tempak Kulon',
    subtitle: 'Publikasi, Dekorasi & Dokumentasi · Magelang',
    issuer: 'LPPM UIN Sunan Kalijaga Yogyakarta',
    year: '2026',
    credentialNo: 'KKN-120 / Tempak Kulon',
    image: '/certificates/kkn/kkn.webp',
  },
  {
    id: 'cert-koor-sdm',
    title: 'Koordinator Dept. Sumber Daya Mahasiswa',
    subtitle: 'Kabinet Aksata Swatika · Periode 2025',
    issuer: 'HMPS Informatika UIN Sunan Kalijaga',
    year: '2025',
    credentialNo: '275/A-1/HMPS-IT/UIN-SK/XII/2025',
    image: '/certificates/hmps/koor-sdm.webp',
  },
  {
    id: 'cert-infonic-2025',
    title: 'Panitia - INFONIC 2025 (PDD & Kabim)',
    subtitle: 'Staff Divisi PDD & Kabim · Introduction to Future of Informatics 2025',
    issuer: 'HMPS Informatika UIN Sunan Kalijaga',
    year: '2025',
    credentialNo: '032/SERT/PAN-OSJUR/HMIT/I/2026',
    image: '/certificates/hmps/infonic-2025.webp',
  },
  {
    id: 'cert-uinic-6',
    title: 'Panitia - UI & UX Competition UINIC 6.0',
    subtitle: 'Koordinator Acara · UINIC 6.0 2024',
    issuer: 'HMPS Informatika UIN Sunan Kalijaga',
    year: '2025',
    credentialNo: '003/A-1/HMPS-IT/UIN-SK/II/2025',
    image: '/certificates/hmps/uinic6.webp',
  },
  {
    id: 'cert-staf-sdm',
    title: 'Staff Dept. Sumber Daya Mahasiswa',
    subtitle: 'Kabinet Aswatha Sanwahita · Tahun 2024',
    issuer: 'HMPS Informatika UIN Sunan Kalijaga',
    year: '2025',
    credentialNo: '002/A-1/HMPS-IT/UIN-SK/II/2025',
    image: '/certificates/hmps/staf-sdm.webp',
  },
  {
    id: 'cert-permadani-sekre1',
    title: 'Sekretaris 1 - PERMADANI UIN Sunan Kalijaga',
    subtitle: 'Pengurus Organisasi Mahasiswa KIP-K · 2024/2025',
    issuer: 'PERMADANI UIN Sunan Kalijaga',
    year: '2025',
    credentialNo: 'PERMADANI · 2024/2025',
    image: '/certificates/permadani/sekre1.webp',
  },
  {
    id: 'cert-permadani-sekre2',
    title: 'Sekretaris 2 - PERMADANI UIN Sunan Kalijaga',
    subtitle: 'Pengurus Organisasi Mahasiswa KIP-K · 2023/2024',
    issuer: 'PERMADANI UIN Sunan Kalijaga',
    year: '2024',
    credentialNo: 'PERMADANI · 2023/2024',
    image: '/certificates/permadani/sekre2.webp',
  },
  {
    id: 'cert-sma-mpk',
    title: 'Ketua MPK - SMA Negeri 3 Palu',
    subtitle: 'Majelis Perwakilan Kelas · Periode 2021/2022',
    issuer: 'SMA Negeri 3 Palu',
    year: '2022',
    credentialNo: 'MPK SMAN 3 Palu · 2021/2022',
    image: '/certificates/sma/mpk.webp',
  },
  {
    id: 'cert-sma-pramuka',
    title: 'Dewan Ambalan - Sekretaris Putra',
    subtitle: 'Gerakan Pramuka Gugus Depan SMAN 3 Palu',
    issuer: 'SMA Negeri 3 Palu',
    year: '2022',
    credentialNo: 'Dewan Ambalan · 2021/2022',
    image: '/certificates/sma/pramuka.webp',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    no: 30,
    id: 'my-suka',
    title: 'My-SUKA',
    category: 'Campus Super App / Identity & System Integration',
    part: 'bagian-1',
    featured: true,
    role: 'Backend, Identity/SSO & Infra Engineer',
    commits: '19/59 commit · 3 branch',
    metricA: { value: '19/59', label: 'Commit GitHub' },
    metricB: { value: '6 Apps', label: 'SSO v1.1.0' },
    metricC: { value: 'Docker', label: '+ Caddy Infra' },
    summary:
      'Layanan digital kampus terintegrasi untuk civitas akademika UIN Sunan Kalijaga Yogyakarta dengan central identity directory dan kontrak SSO v1.1 lintas 6 microapp kampus.',
    highlights: [
      'Membangun identity-server (Central Identity Directory) dan portal-api dengan kontrak My-SUKA SSO v1.1.0.',
      'Hardening keamanan microapp, audit controls, dan alur login CAPTCHA dengan audio synthesis (formant/coarticulation) serta countdown timer.',
      'Integrasi SSO lintas 6 microapp kampus (SISKA, TERAS SC, CampusFix, SUKA-Ketemu, Box-Archive, PaaS) dan perbaikan panel Identity Provider.',
      'Konfigurasi deployment produksi/LAN menggunakan Docker Compose dan Caddy reverse proxy.',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'SQLAlchemy', 'Argon2id', 'Redis', 'OAuth / PyJWT', 'Next.js', 'TypeScript', 'Docker', 'Caddy'],
    demoUrl: 'https://mysuka.web.id/',
    repoUrl: 'https://github.com/Wissasono11/My-SUKA',
    secondaryRepoUrl: 'https://github.com/zaaammmmm/SUPERSUKA',
    image: '/projects/my-suka.webp',
  },
  {
    no: 29,
    id: 'siska',
    title: 'SISKA',
    category: 'Information System / AI / Security',
    part: 'bagian-1',
    featured: true,
    role: 'Project Manager & Lead Full-Stack / Security Engineer',
    commits: '43/74 commit · 7 branch',
    metricA: { value: '43/74', label: 'Commit (7 Branch)' },
    metricB: { value: 'SSO', label: 'My-SUKA Auth' },
    metricC: { value: 'AI RAG', label: '+ Security Rules' },
    summary:
      'Sistem Pengaduan Kekerasan Seksual di lingkungan UIN Sunan Kalijaga Yogyakarta yang terintegrasi dengan SSO kampus My-SUKA.',
    highlights: [
      'Pengelolaan proyek serta pengembangan full-stack dan hardening keamanan aplikasi.',
      'Integrasi autentikasi My-SUKA SSO (sso-start), proteksi RSC middleware, dan CSRF whitelist untuk domain Vercel.',
      'Masking identifier sensitif dan pengembangan UI admin audit log.',
      'Pengembangan fitur chat dan penghapusan percakapan, perbaikan dokumen PDF (pdfjs-dist), rute AI/RAG, serta test suite Firebase rules.',
    ],
    tech: ['Next.js', 'TypeScript', 'React', 'Firebase / Firestore', 'Redis', 'Zustand', 'Tailwind CSS', 'PDF.js'],
    demoUrl: 'https://siska-theta.vercel.app/siska',
    repoUrl: 'https://github.com/zaaammmmm/SISKA',
    image: '/projects/siska.webp',
  },
  {
    no: 31,
    id: 'posify',
    title: 'Posify',
    category: 'HealthTech / Digital Posyandu / AI',
    part: 'bagian-2',
    featured: true,
    role: 'Lead Full-Stack & AI Engineer',
    commits: '25/29 commit · 86% kontribusi',
    metricA: { value: '86%', label: 'Kontribusi (25/29)' },
    metricB: { value: 'PWA v2', label: 'Klinis & Imunisasi' },
    metricC: { value: 'AI RAG', label: 'Stage 4 Chat' },
    summary:
      'Platform digital berbasis PWA untuk pengelolaan layanan klinis, imunisasi, dan pelaporan operasional Posyandu.',
    highlights: [
      'Membangun modul klinis inti, validasi imunisasi, workflow operasional, pelaporan, serta fitur follow-up dan privacy consent.',
      'Hardening keamanan, authorization check, dan identitas berbasis role serta redesign UI.',
      'Implementasi AI RAG chat (stage 4) beserta validasi keamanan payload AI.',
      'Pembaruan PWA cache v2, demo dataset seeder, dan rebranding Posify.',
    ],
    tech: ['Next.js', 'TypeScript', 'React', 'Firebase / Firestore', 'Recharts', 'Framer Motion', 'Tailwind CSS', 'PWA', 'AI RAG'],
    demoUrl: 'https://posify.web.id/',
    repoUrl: 'https://github.com/zaaammmmm/Digital-Posyandu',
    image: '/projects/posify.webp',
  },
  {
    no: 4,
    id: 'teras-sc',
    title: 'TERAS SC',
    category: 'Information System / Room Reservation',
    part: 'bagian-1',
    featured: true,
    role: 'Lead Full-Stack Developer',
    commits: '52/61 commit · 85% kontribusi',
    metricA: { value: '85%', label: 'Kontribusi (52/61)' },
    metricB: { value: 'SSO v1.1', label: 'SsoHandoff Auth' },
    metricC: { value: 'MERN', label: '+ Audit Logging' },
    summary:
      'Sistem reservasi ruangan Student Center UIN Sunan Kalijaga Yogyakarta yang terintegrasi dengan ekosistem autentikasi kampus My-SUKA.',
    highlights: [
      'Membangun backend reservasi ruangan (Express, Mongoose/MongoDB), autentikasi, manajemen booking, dan seeder.',
      'Modernisasi UI frontend (React, Vite, Tailwind CSS) untuk halaman publik, user, dan dashboard admin.',
      'Konfigurasi database, CORS, dan deployment Vercel.',
      'Implementasi integrasi My-SUKA SSO v1.1 (SsoHandoff, rute /terassc/sso-start, manajemen sesi, dan audit logging).',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB (Mongoose)', 'JOSE/JWT', 'Vercel'],
    demoUrl: 'https://terassc.vercel.app/terassc',
    repoUrl: 'https://github.com/zaaammmmm/TERAS-SC',
    secondaryRepoUrl: 'https://github.com/zaaammmmm/uml-terassc',
    image: '/projects/teras-sc.webp',
  },
  {
    no: 28,
    id: 'deen',
    title: 'Deen',
    category: 'EdTech / Gamification / AI',
    part: 'bagian-2',
    featured: true,
    role: 'Backend & AI Engineer',
    commits: '36/81 commit · 3 branch',
    metricA: { value: '36/81', label: 'Commit GitHub' },
    metricB: { value: 'UINIC 8.0', label: 'Best Favorite' },
    metricC: { value: 'Ziya AI', label: 'LLM + Retriever' },
    award: 'Best Favorite Web Development - UINIC 8.0 Nasional 2026',
    summary:
      'Aplikasi pembelajaran Islam berbasis gamifikasi untuk santri TPA yang dilengkapi asisten AI Ziya.',
    highlights: [
      'Membangun REST API backend dan sinkronisasi database Firestore.',
      'Implementasi autentikasi, fitur forget-password mailer (nodemailer), edit profil, dan upload avatar (cloudinary).',
      'Pengembangan logika gamifikasi, perbaikan ranking/leaderboard XP, dan penulisan unit test (vitest).',
      'Integrasi AI chatbot Ziya (LLM orchestrator, retriever, knowledge base, prompt) serta widget chat dan optimasi SEO frontend.',
    ],
    tech: ['TypeScript', 'Next.js (API)', 'Firebase Firestore', 'OpenAI LLM', 'Cloudinary', 'Nodemailer', 'Vitest', 'React', 'Vite', 'Tailwind CSS'],
    demoUrl: 'https://web-deen.vercel.app/',
    repoUrl: 'https://github.com/arhmath/Deen-Project',
    image: '/projects/deen.webp',
  },
  {
    no: 33,
    id: 'lokara',
    title: 'Lokara',
    category: 'CivicTech / Digital Twin / AI',
    part: 'bagian-2',
    featured: true,
    role: 'Backend, AI Service & Full-Stack Engineer',
    commits: '14/24 commit · 4 branch',
    metricA: { value: '14/24', label: 'Commit (4 Branch)' },
    metricB: { value: 'ONNX', label: 'AI & RapidFuzz' },
    metricC: { value: '5 Suite', label: 'E2E & Security Test' },
    status: 'On-going - Web Development Polytechnic Computer Club',
    summary:
      'Platform pelaporan fasilitas publik dan 3D Digital Twin Kota Palu (“Lapor, pantau, selesaikan”) untuk proyek Web Development Polytechnic Computer Club.',
    highlights: [
      'Membangun backend REST API (lokara/), autentikasi JWT/RBAC, blur privasi foto, spesifikasi OpenAPI, dan kebijakan supabase/rls.sql + storage keys.',
      'Mengembangkan ai_service dengan integrasi model ONNX, trainer offline (train_onnx.py), cek kualitas foto, dan deteksi duplikat (RapidFuzz).',
      'Mengintegrasikan alur kerja admin, statistik publik, seeder, dan transisi UI frontend di branch development dan main.',
      'Menulis 5 suite pengujian: E2E API, autentikasi & keamanan, privasi laporan, AI fallback, serta admin workflow.',
    ],
    tech: ['Python', 'PostgreSQL', 'PostGIS', 'Supabase RLS & Storage', 'PyJWT', 'ONNX', 'RapidFuzz', 'React', 'TypeScript', 'Vite', 'MapLibre GL', 'Three.js / R3F', 'GSAP', 'Tailwind CSS', 'Docker Compose'],
    demoUrl: 'https://lokara.web.id/',
    repoUrl: 'https://github.com/arhmath/Lokara',
    secondaryRepoUrl: 'https://github.com/zaaammmmm/lokara-ai',
    image: '/projects/lokara.webp',
  },
  {
    no: 3,
    id: 'kopkas',
    title: 'KOPKAS',
    category: 'Software / Information System',
    part: 'bagian-1',
    role: 'Full-Stack / Backend & State Developer',
    commits: '30/98 commit di repository tim',
    summary:
      'Platform pelaporan dan aspirasi digital (“berani bicara, kami siap mendengar”) dengan fitur pengelolaan laporan, lampiran dokumen, dan komunikasi.',
    highlights: [
      'Setup autentikasi user menggunakan Supabase Auth.',
      'Perancangan relasi foreign key database (reports, chats, report_update, users) dan storage bucket untuk file pendukung (JPG/PDF).',
      'Integrasi data laporan pada dashboard user dan admin (dashboard, profil, daftar laporan).',
      'Implementasi global state menggunakan Zustand serta fitur chat.',
    ],
    tech: ['Next.js', 'TypeScript', 'React', 'Supabase', 'TanStack Table', 'Zustand', 'RSuite', 'Tailwind CSS'],
    demoUrl: 'https://kopkas.vercel.app/',
    repoUrl: 'https://github.com/zaaammmmm/KOPKAS',
    secondaryRepoUrl: 'https://github.com/zaaammmmm/project-kopkas',
  },
  {
    no: 1,
    id: 'ada-titik',
    title: 'Ada Titik',
    category: 'Software Engineering / Mobile Development',
    part: 'bagian-3',
    role: 'Lead Mobile Developer',
    commits: '35/37 commit',
    summary:
      'Platform pemetaan kebutuhan bantuan/donasi secara real-time yang mempertemukan kebutuhan masyarakat dengan donatur atau komunitas melalui informasi berbasis lokasi.',
    highlights: [
      'Konsep utama: pemetaan titik kebutuhan bantuan, verifikasi titik, urgency filtering, status titik (Open, Pending, Resolved, Dismissed), dan notifikasi real-time.',
      'Komponen utama: Home, Community, Chat, Profile, Add Titik, Donation Points, integrasi lokasi & Google Maps untuk role Komunitas dan Donatur.',
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Supabase', 'PostgreSQL', 'Node.js/Express', 'Google Maps'],
    repoUrl: 'https://github.com/zaaammmmm/ada-titik',
  },
  {
    no: 32,
    id: 'bukuqu',
    title: 'BukuQu',
    category: 'Business Technology / PWA',
    part: 'bagian-3',
    role: 'Solo Full-Stack / Frontend & PWA Developer',
    commits: '7/7 commit',
    status: 'Prototype / MVP',
    summary:
      'Aplikasi buku pencatatan digital mobile-first dan local-first untuk membantu UMKM mencatat operasional dan keuangan secara offline pada satu perangkat utama.',
    highlights: [
      'Membangun seluruh arsitektur aplikasi offline-first menggunakan IndexedDB dan dukungan PWA (manifest.webmanifest, offline.html).',
      'Implementasi alur onboarding, pencatatan pengeluaran, daftar belanja, custom item prices, notification reminders, dan encrypted backup.',
      'Penulisan unit test logika akuntansi (tests/accounting.test.ts).',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'IndexedDB', 'PWA'],
    demoUrl: 'https://bukuqu-seven.vercel.app/',
    repoUrl: 'https://github.com/zaaammmmm/BukuQu',
    image: '/projects/bukuqu.webp',
  },
  {
    no: 35,
    id: 'repomind',
    title: 'RepoMind',
    category: 'Developer Tools / AI Evaluation / VS Code Extension',
    part: 'bagian-2',
    role: 'Solo Tooling & AI Eval Developer',
    commits: '9/9 commit',
    summary:
      'Monorepo developer tool dan ekstensi VS Code (packages/core, packages/eval, packages/extension) dengan indeksasi SQLite dan evaluasi skor LLM berbasis Gemini API.',
    tech: ['TypeScript', 'Node.js', 'better-sqlite3', 'VS Code Extension API', 'Gemini API', 'Vitest', 'fast-check'],
    repoUrl: 'https://github.com/zaaammmmm/repomind',
  },
  {
    no: 2,
    id: 'village-quiz',
    title: 'Village Quiz - Buzzer & Display',
    category: 'Realtime Web Application',
    part: 'bagian-3',
    summary:
      'Sistem buzzer kuis berbasis local Wi-Fi. Smartphone peserta digunakan sebagai tombol buzzer dan sistem display menampilkan pemenang serta scoreboard secara realtime.',
    highlights: [
      'Buzzer smartphone via local Wi-Fi, komunikasi realtime Socket.IO, team/color identification, winner display, sound feedback, live scoreboard, podium, ranking, fullscreen display, dan PWA.',
    ],
    tech: ['Node.js', 'Express', 'Socket.IO', 'PWA', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    no: 9,
    id: 'anies',
    title: 'ANIES',
    category: 'Web Development / API Integration',
    part: 'bagian-3',
    role: 'Solo Frontend Developer',
    commits: '7/7 commit',
    summary:
      'Aplikasi web katalog anime (“anime list terlengkap”) yang mengonsumsi data eksternal dari Jikan API untuk pencarian dan penelusuran informasi anime.',
    tech: ['React', 'Vite', 'JavaScript', 'TypeScript', 'Axios', 'React Router', 'Jikan API'],
    demoUrl: 'https://anies1.netlify.app/',
    repoUrl: 'https://github.com/zaaammmmm/ANIES',
    secondaryRepoUrl: 'https://github.com/zaaammmmm/api-jikan',
  },
  {
    no: 34,
    id: 'justfriend',
    title: 'JustFriend',
    category: 'Creative Web Development',
    part: 'bagian-3',
    role: 'Solo Frontend Developer',
    commits: '6/6 commit',
    status: 'Dalam pengembangan',
    summary: 'Proyek web interaktif bertema sahabat/pertemanan (“since 2017”).',
    tech: ['Astro', 'TypeScript', 'GSAP', 'Lenis', 'Sharp'],
    repoUrl: 'https://github.com/zaaammmmm/justfriend',
  },
  {
    no: 16,
    id: 'buku-saku-digital',
    title: 'Buku Saku Digital Pramuka',
    category: 'Educational Technology',
    part: 'bagian-3',
    role: 'Solo Mobile Developer',
    commits: '2/2 commit',
    summary: 'Project digitalisasi materi Pramuka dalam bentuk aplikasi mobile buku saku digital (digital publication, information design, educational media).',
    tech: ['Flutter', 'Dart'],
    repoUrl: 'https://github.com/zaaammmmm/buku-saku-digital',
  },
  {
    no: 39,
    id: 'sqlite-flutter-ppb',
    title: 'Student Data Manager (SQLite Offline)',
    category: 'Mobile App (Multi-Platform)',
    part: 'bagian-3',
    role: 'Solo Mobile Developer',
    commits: '9 commit',
    summary:
      'Aplikasi manajemen data mahasiswa multi-platform berbasis Flutter dengan penyimpanan SQLite lokal offline (sqflite & sqflite_common_ffi_web) serta CRUD penuh di Android, iOS, Web, dan Desktop.',
    highlights: [
      'Penyimpanan lokal offline menggunakan SQLite lokal dan setup ffi_web untuk target browser.',
      'Operasi Create, Read, Update, dan Delete data mahasiswa (nama, NIM, jurusan) lintas Android, Linux, macOS, Windows, dan Web.',
    ],
    tech: ['Flutter', 'Dart', 'SQLite', 'Offline-First'],
    repoUrl: 'https://github.com/zaaammmmm/sqlite-flutter-ppb',
  },
  {
    no: 40,
    id: 'crud-api-flutter',
    title: 'Student REST CRUD Client (Flutter + PHP)',
    category: 'Mobile App / REST API',
    part: 'bagian-3',
    role: 'Solo Mobile Developer',
    summary:
      'Aplikasi klien Flutter multi-platform untuk operasi CRUD data mahasiswa yang tersinkronisasi realtime dengan endpoint REST API PHP berformat JSON.',
    highlights: [
      'Integrasi HTTP client (http) ke backend PHP REST API (GET, POST, PUT, DELETE JSON).',
      'Mendukung build Android, iOS, Web, dan Desktop dari satu codebase Flutter.',
    ],
    tech: ['Flutter', 'Dart', 'PHP API', 'REST JSON'],
    repoUrl: 'https://github.com/zaaammmmm/CRUD-API-flutter',
  },
  {
    no: 37,
    id: 'simulator-aot-vr',
    title: 'ODM Gear AOT VR Simulator',
    category: 'VR / Game Development',
    part: 'bagian-4',
    role: 'Solo VR & Game Developer',
    commits: 'v1.0.0 OpenXR · PICO 4 & Desktop',
    image: '/projects/odm-gear-vr.webp',
    summary:
      'Simulasi VR interaktif manuver Omni-Directional Mobility (ODM) Gear (Attack on Titan) berbasis Godot Engine 4.6.3 & OpenXR 1.1 untuk PICO 4 (PICO OS 5), dilengkapi mode Desktop Fallback Windows/Linux.',
    highlights: [
      'Mekanik dual-hook grapple physics ke batang pohon raksasa atau tubuh Titan, dorongan gas ODM, serta tebasan tengkuk (nape) merah Titan.',
      'Dibangun dengan Godot 4.6.3 (GL Compatibility / OpenGL ES 3) + OpenXR 1.1 tanpa dependensi SDK PICO OS 6, menghasilkan rilis APK native odm-gear-aot-vr.apk v1.0.0.',
      'Dilengkapi 3 level kesulitan, Titan 3D animasi, audio prosedural, serta mode Desktop Fallback untuk pengujian tanpa headset VR.',
    ],
    tech: ['Godot 4.6', 'GDScript', 'OpenXR 1.1', 'PICO 4 VR'],
    demoUrl: 'https://github.com/zaaammmmm/SimulatorAOT-VR/releases/tag/v1.0.0',
    repoUrl: 'https://github.com/zaaammmmm/SimulatorAOT-VR',
  },
  {
    no: 38,
    id: 'ar-poker-hand',
    title: 'AR Multi-Image Poker Recognizer',
    category: 'Augmented Reality / Game Dev',
    part: 'bagian-4',
    role: 'Solo AR Developer',
    summary:
      'Aplikasi Augmented Reality Unity C# berbasis multi-image tracking untuk mengenali kombinasi kartu remi fisik, mengevaluasi poker hand secara realtime, dan merender efek teks 3D.',
    highlights: [
      'Implementasi MultipleImagesTrackinManager.cs untuk pelacakan multi-marker kartu secara simultan.',
      'Evaluasi aturan kombinasi poker realtime (PokerHandARController.cs) dan visual feedback (PokerTextFX.cs).',
    ],
    tech: ['Unity', 'C#', 'Augmented Reality', 'Image Tracking'],
    repoUrl: 'https://github.com/zaaammmmm/AR-2',
  },
  {
    no: 11,
    id: 'smart-water-filter',
    title: 'Smart Water Filter',
    category: 'IoT / Smart System',
    part: 'bagian-4',
    commits: '3/5 commit di repo ESP32',
    image: '/projects/smartwaterfilter.webp',
    summary:
      'Sistem penyaringan air pintar dengan monitoring kekeruhan air (TDS) & ultrasonik berbasis ESP32 via Wi-Fi, dashboard Python, dan prototipe fisik 5 tahap filtrasi.',
    highlights: [
      'Prototipe fisik 5 tahap filtrasi (busa filter, arang, batu kerikil, pasir putih, kapas) dipamerkan pada UINIC 7.0.',
      'Integrasi sensor TDS (ppm kekeruhan) dan sensor ultrasonik menggunakan mikrokontroler ESP32 via Wi-Fi.',
      'Pengembangan UI dashboard monitoring berbasis Python serta refactoring & packaging executable (.exe) di repo ESP32.',
    ],
    tech: ['Python', 'ESP32', 'IoT'],
    repoUrl: 'https://github.com/zaaammmmm/Smart-Water-Filter-ESP32',
    secondaryRepoUrl: 'https://github.com/zaaammmmm/smart-water-filter',
  },
  {
    no: 12,
    id: 'misteri-kkn',
    title: 'Misteri KKN: Desa Terkutuk',
    category: 'Game Development',
    part: 'bagian-4',
    role: 'Solo Game Developer',
    commits: '8/8 commit',
    image: '/projects/misterikkn.webp',
    summary:
      'Game horror 3D first-person berlatar desa terpencil dan atmosfer KKN dengan protagonis Azzam, eksplorasi 11 area dunia, sistem flashlight & sanity, serta Ghost AI 9 state.',
    highlights: [
      'Struktur scene lengkap: Intro → MainMenu → Chapter1 (Sebelum Kegelapan) → Loading → Gameplay → Ending → MainMenu.',
      'Player system (walk 2.2, sprint 4, crouch 1.2, stamina drain 22), flashlight reload 2.2s tanpa item dengan flicker/noise trigger.',
      'Ghost AI 9 state: Patrol → Investigate → Chase → Search → Stalk → Fake Retreat → Ambush → Cooldown → Attacking, plus Sanity & JumpscareManager.',
    ],
    tech: ['Unity', 'C#', 'PC', 'AI State Machine'],
    repoUrl: 'https://github.com/zaaammmmm/misteri-kkn',
  },
  {
    no: 13,
    id: 'web-misteri-kkn',
    title: 'Website Showcase Misteri KKN',
    category: 'Web Development',
    part: 'bagian-4',
    summary:
      'Website promosi interaktif bergaya cinematic dark horror untuk memperkenalkan cerita, karakter, environment, fitur, galeri, dan system requirements game Misteri KKN: Desa Terkutuk.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    no: 36,
    id: 'mqtt-iot-monitor',
    title: 'MQTT IoT Monitor',
    category: 'IoT / Desktop Application',
    part: 'bagian-4',
    role: 'Solo Developer',
    commits: '7/7 commit',
    summary:
      'Aplikasi desktop untuk monitoring data perangkat IoT secara realtime melalui protokol MQTT lengkap dengan visualisasi grafik.',
    tech: ['Python', 'Paho-MQTT', 'CustomTkinter', 'Matplotlib'],
    repoUrl: 'https://github.com/zaaammmmm/mqtt-iot-project',
  },
  {
    no: 10,
    id: 'processing-3d',
    title: '3D Processing - processing.pde',
    category: 'Creative Coding',
    part: 'bagian-4',
    summary:
      'Project creative coding dan visualisasi grafis 3D programatik serta interaktif menggunakan Processing dengan file utama processing.pde.',
    tech: ['Processing', '3D Graphics'],
    repoUrl: 'https://github.com/zaaammmmm/project-3d-model',
  },
  {
    no: 14,
    id: 'website-kkn-120',
    title: 'Website KKN 120',
    category: 'Web Development / KKN Documentation',
    part: 'bagian-4',
    summary:
      'Website untuk memperkenalkan dan mendokumentasikan kegiatan KKN 120 UIN Sunan Kalijaga Yogyakarta di Dusun Tempak Kulon, Desa Tempak, Candimulyo, Magelang (2026).',
    tech: ['Web Development', 'KKN 120'],
  },
  {
    no: 15,
    id: 'website-surat-interaktif',
    title: 'Website Surat/Kado Interaktif',
    category: 'Interactive Web',
    part: 'bagian-3',
    summary:
      'Website digital berbentuk surat/kado interaktif dengan fokus visual pada center-focused card yang estetik, personal, dan bebas header pengganggu.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    no: 8,
    id: 'crawling-algoritma',
    title: 'Crawling → Scrapping → Preprocessing → Algoritma',
    category: 'Data / Data Mining',
    part: 'bagian-2',
    summary:
      'Pipeline pengolahan data end-to-end: Crawling → Scrapping → Data Collection → Cleaning → Preprocessing → Feature Preparation → Algorithm → Analysis/Result.',
    tech: ['Data Acquisition', 'Web Crawling', 'Web Scraping', 'Preprocessing', 'Algorithm'],
  },
  {
    no: 7,
    id: 'sistem-procurement-ai',
    title: 'Sistem Procurement AI',
    category: 'AI / Information System',
    part: 'bagian-2',
    summary: 'Sistem procurement yang mengintegrasikan pendekatan Artificial Intelligence untuk mendukung proses pengadaan dan pengambilan keputusan.',
    tech: ['Artificial Intelligence', 'Information System', 'Decision Support'],
    note: 'Ringkasan arsip - detail lanjutan merujuk dokumentasi project asli.',
  },
  {
    no: 5,
    id: 'sistem-manajemen-risiko',
    title: 'Sistem Manajemen Risiko',
    category: 'Information System',
    part: 'bagian-1',
    summary: 'Project sistem informasi yang berfokus pada pengelolaan dan manajemen risiko (risk management, system design, data management).',
    tech: ['Information System', 'Risk Management', 'System Design'],
    note: 'Ringkasan arsip - detail lanjutan merujuk dokumentasi project asli.',
  },
  {
    no: 6,
    id: 'sistem-indomaret',
    title: 'Sistem Indomaret',
    category: 'Information System',
    part: 'bagian-1',
    summary: 'Project sistem informasi dan simulasi proses bisnis yang berkaitan dengan operasional ritel Indomaret.',
    tech: ['Information System', 'Business Process', 'System Analysis'],
    note: 'Ringkasan arsip - detail lanjutan merujuk dokumentasi project asli.',
  },
  {
    no: 17,
    id: 'sticky-notes',
    title: 'Sticky Notes',
    category: 'Productivity / Software',
    part: 'bagian-3',
    summary: 'Project aplikasi produktivitas Sticky Notes.',
    tech: ['Productivity', 'Software'],
    note: 'Ringkasan arsip - detail fitur/teknologi merujuk dokumentasi asli.',
  },
  {
    no: 18,
    id: 'digitalisasi-umkm',
    title: 'Digitalisasi UMKM',
    category: 'Community Technology',
    part: 'bagian-4',
    summary:
      'Pendampingan digitalisasi UMKM door-to-door: pembuatan/perbaikan logo, Google Maps, QRIS, serta edukasi dan konsultasi sertifikasi halal.',
    tech: ['Digital Identity', 'Google Maps', 'QRIS', 'Halal Education'],
  },
  {
    no: 19,
    id: 'after-movie-kkn',
    title: 'After Movie KKN 120',
    category: 'Creative Media',
    part: 'bagian-4',
    summary:
      'Produksi video dokumenter ±5 menit berkonsep “3 Speaker × In-Frame × Cinematic Footage” tanpa voice-over untuk mengabadikan kegiatan KKN 120.',
    tech: ['Video Production', 'Cinematic Editing', 'Storytelling'],
  },
  {
    no: 20,
    id: 'motion-graphic-kkn',
    title: 'Motion Graphic / Bumper KKN',
    category: 'Creative Media',
    part: 'bagian-4',
    summary:
      'Produksi motion graphic opening/closing, logo, judul, identitas KKN, dan transisi visual sinematik untuk kebutuhan dokumentasi KKN.',
    tech: ['Motion Graphic', 'Visual Identity', 'Transition'],
  },
  {
    no: 21,
    id: 'berbagi-sayur-segar',
    title: 'Berbagi Sayur Segar',
    category: 'Community Project',
    part: 'bagian-4',
    summary: 'Program sosial KKN berupa distribusi sayuran segar dan keterlibatan langsung bersama masyarakat setempat.',
    tech: ['Social Impact', 'Community Engagement', 'Volunteer'],
  },
  {
    no: 22,
    id: 'anti-bullying',
    title: 'Anti-Bullying (SDN Tempak 1)',
    category: 'Education / Community Project',
    part: 'bagian-4',
    summary: 'Program edukasi kesadaran sosial dan pembangunan karakter anti-bullying bagi siswa SDN Tempak 1.',
    tech: ['Education', 'Character Building', 'Student Engagement'],
  },
  {
    no: 23,
    id: 'rdn',
    title: 'RDN (SMA 1 Candimulyo)',
    category: 'Education / Community Project',
    part: 'bagian-4',
    summary: 'Program/kegiatan KKN 120 yang dilaksanakan bersama siswa di SMA 1 Candimulyo.',
    tech: ['Community Project', 'Education'],
    note: 'Ringkasan arsip - detail rincian kegiatan merujuk dokumentasi asli.',
  },
  {
    no: 24,
    id: 'snack-mbak-dah',
    title: 'Snack Mbak Dah',
    category: 'Branding / Visual Design',
    part: 'bagian-4',
    summary:
      'Identitas visual UMKM bertagline “Tradisional • Lezat • Hangat” mencakup logo, banner, sticker, dan materi promosi berkarakter homemade premium clean.',
    tech: ['Logo', 'Banner', 'Sticker', 'UMKM Branding'],
  },
  {
    no: 25,
    id: 'ok-sehat-kripik',
    title: 'OK SEHAT KRIPIK',
    category: 'Branding / Visual Design',
    part: 'bagian-4',
    summary:
      'Branding UMKM pangan lokal dengan karakter sederhana, sehat, rumahan, autentik, dan jujur-mencakup logo, sticker, banner, dan packaging identity.',
    tech: ['Logo', 'Packaging Identity', 'Banner', 'Sticker'],
  },
  {
    no: 26,
    id: 'identitas-posko-kkn',
    title: 'Identitas Visual Posko KKN',
    category: 'Branding / Design',
    part: 'bagian-4',
    summary:
      'Perancangan identitas visual resmi Posko KKN Dusun Tempak Kulon UIN Sunan Kalijaga Yogyakarta 2026 (banner posko, integrasi logo, dokumentasi visual).',
    tech: ['Visual Identity', 'Banner Design', 'Documentation'],
  },
  {
    no: 27,
    id: 'memorial-kkn',
    title: 'Memorial / Kenang-Kenangan KKN',
    category: 'Visual Design',
    part: 'bagian-4',
    summary: 'Desain visual kenang-kenangan KKN berkonsep “Kenangan yang Tertinggal…” dengan gaya warm, elegant, dan emotional.',
    tech: ['Visual Design', 'Editorial Layout'],
  },
];

export const ARCHIVE_HIGHLIGHTS: string[] = [
  'Best Favorite Web Development - UINIC 8.0 Nasional 2026 (Tim TWONCE · Deen)',
  'Backend, Identity/SSO v1.1 & Infra Engineer - My-SUKA Campus Super App (19/59 commit)',
  'PM & Lead Full-Stack/Security Engineer - SISKA UIN Sunan Kalijaga (43/74 commit, 7 branch)',
  'Lead Full-Stack & AI Engineer - Posify Digital Posyandu PWA + AI RAG (86% kontribusi)',
  'Lead Full-Stack Developer - TERAS SC Room Reservation + My-SUKA SSO (85% kontribusi)',
  'Backend & AI Service (ONNX + RapidFuzz + PostGIS) - Lokara 3D Digital Twin Kota Palu',
  'Lead Mobile Developer Flutter - Ada Titik Pemetaan Donasi Real-time (35/37 commit)',
  'Solo Developer - RepoMind VS Code Extension & LLM Eval (Gemini API + SQLite)',
  'Solo PWA Developer - BukuQu Local-First UMKM Bookkeeping (IndexedDB + Encrypted Backup)',
  'Solo Game Developer - Misteri KKN: Desa Terkutuk (Unity 3D C#, 9-state Ghost AI)',
  'Solo VR Developer - ODM Gear AOT VR Simulator (Godot 4.6 + OpenXR 1.1, PICO 4 VR)',
  'Koordinator Departemen SDM - HMPS Informatika UIN Sunan Kalijaga (2024/2025)',
  'Sekretaris 1 - PERMADANI UIN Sunan Kalijaga (2024/2025)',
  'Koordinator Acara - UINIC 6.0 Nasional (2024) & Ketua Panitia Seminar Career Preparation',
  'Ketua MPK - SMA Negeri 3 Palu (2021/2022) & Koorlap FEDUS Nasional (2022)',
  'Divisi PDD KKN 120 Tempak Kulon (2026) - Digitalisasi UMKM, Media & After Movie',
  'Pemateri Workshop "Pakai AI, Pakai Hati" - Ethical AI Use (Digital Future Leaders 3.0 × UNDP Indonesia, 2026)',
  'Total 40 Proyek Terdokumentasi di 10+ Domain (Software, AI, VR/Game, IoT, Web, Mobile, UMKM)',
];

export const ECOSYSTEM_BADGES = [
  { name: 'UIN Sunan Kalijaga', tag: 'Campus' },
  { name: 'My-SUKA SSO v1.1', tag: 'Identity' },
  { name: 'HMPS Informatika', tag: 'Org' },
  { name: 'PERMADANI', tag: 'KIP-K' },
  { name: 'KKN 120 Magelang', tag: 'Community' },
  { name: 'UINIC 8.0 Best Fav', tag: 'Award' },
  { name: 'FastAPI + Python', tag: 'Backend' },
  { name: 'Next.js + TypeScript', tag: 'Frontend' },
  { name: 'PostgreSQL + PostGIS', tag: 'Database' },
  { name: 'Supabase RLS', tag: 'Auth/DB' },
  { name: 'Firebase Firestore', tag: 'Realtime' },
  { name: 'Docker + Caddy', tag: 'Infra' },
  { name: 'OpenAI & Gemini AI', tag: 'LLM/RAG' },
  { name: 'ONNX + RapidFuzz', tag: 'ML/AI' },
  { name: 'Flutter + Dart', tag: 'Mobile' },
  { name: 'Godot + OpenXR', tag: 'VR / 3D' },
  { name: 'Unity 3D + C#', tag: 'Game/AR' },
  { name: 'ESP32 + MQTT', tag: 'IoT' },
  { name: 'Three.js + MapLibre', tag: '3D/GIS' },
] as const;

export const TIMELINE_BLOCKS = [
  {
    period: '2018–2020',
    place: 'SMPN 1 Sigi',
    items: [
      'Sekretaris OSIS (2018/2019)',
      'Sekretaris MPK (2019/2020)',
      'Pengurus Aktif Pramuka dan Paskibra (2018–2020)',
    ],
  },
  {
    period: '2020–2022',
    place: 'SMA Negeri 3 Palu',
    items: [
      'Staf Komisi A MPK (2020/2021) → Ketua MPK (2021/2022)',
      'Dewan Ambalan - Sekretaris Putra (2021/2022)',
      'Ketua Panitia Ramadhan Fest (2020) & Kabim MPLS (2021)',
      'Presidium Tetap Mubes dan Rapat Kerja (2021–2022)',
      'Koordinator Lapangan MPLS & FEDUS Nasional (2022)',
    ],
  },
  {
    period: '2023',
    place: 'UIN Sunan Kalijaga Yogyakarta',
    items: [
      'Staf Departemen SDM HMPS Informatika (2023/2024)',
      'Sekretaris 2 PERMADANI (2023/2024) & Sekretaris II Mubes IV PERMADANI',
    ],
  },
  {
    period: '2024',
    place: 'UIN Sunan Kalijaga Yogyakarta',
    items: [
      'Koordinator Departemen SDM HMPS Informatika (2024/2025)',
      'Sekretaris 1 PERMADANI (2024/2025) & Sekretaris Panitia Mubes V PERMADANI',
      'Koordinator Acara UINIC 6.0 & Ketua Panitia Seminar Career Preparation Nasional',
      'Divisi Acara & Presidium Tetap Raker HMPS, Logistik PBAK FST, PDD & Kabim INFONIC',
    ],
  },
  {
    period: '2025',
    place: 'UIN Sunan Kalijaga Yogyakarta',
    items: [
      'Melanjutkan kepengurusan HMPS Informatika (Koor SDM) & PERMADANI (Sekretaris 1)',
      'Public Relations (Humas) - Study Club Informatika UIN Sunan Kalijaga',
      'Staf Divisi Acara UINIC 7.0, Raker HMPS (Divisi Acara & Presidium Tetap)',
      'Divisi PDD & Kabim INFONIC, Divisi Humas & PDD SPORTIF',
    ],
  },
  {
    period: '2026',
    place: 'KKN 120 & Proyek Digital Nasional',
    items: [
      'PDD KKN 120 Tempak Kulon - Digitalisasi UMKM, Branding, After Movie & Bumper',
      'Best Favorite Web Development UINIC 8.0 Nasional (Deen) & Pengembang My-SUKA, SISKA, Posify, Lokara, BukuQu, RepoMind',
      'Pemateri Workshop "Pakai AI, Pakai Hati" (Ethical AI Use) - Digital Future Leaders 3.0 × UNDP Indonesia',
    ],
  },
] as const;

export function getPortfolioData(lang: Lang) {
  if (lang === 'id') {
    return {
      PROFILE,
      KEY_PILLARS,
      TECHNICAL_ROLES,
      TOOL_GROUPS,
      ORGANIZATIONS,
      COMMITTEES,
      ALL_COMMITTEE_ROWS,
      CERTIFICATES,
      PROJECTS,
      ARCHIVE_HIGHLIGHTS,
      ECOSYSTEM_BADGES,
      TIMELINE_BLOCKS,
    };
  }

  return {
    PROFILE: {
      ...PROFILE,
      eyebrow: PROFILE_EN.eyebrow,
      bioParagraphs: PROFILE_EN.bioParagraphs,
      education: PROFILE.education.map((edu, idx) => ({
        ...edu,
        program: PROFILE_EN.educationPrograms[idx] ?? edu.program,
        period: PROFILE_EN.educationPeriods[idx] ?? edu.period,
      })),
    },
    KEY_PILLARS: KEY_PILLARS_EN,
    TECHNICAL_ROLES: TECHNICAL_ROLES_EN,
    TOOL_GROUPS: TOOL_GROUPS.map((group, idx) => ({
      ...group,
      heading: TOOL_GROUP_HEADINGS_EN[idx] ?? group.heading,
    })),
    ORGANIZATIONS: ORGANIZATIONS.map((org) => ({
      ...org,
      ...(ORG_EN[org.badgeCode] ?? {}),
    })),
    COMMITTEES: COMMITTEES.map((c, idx) => ({
      ...c,
      ...(COMMITTEE_EN[idx] ?? {}),
    })),
    ALL_COMMITTEE_ROWS: ALL_COMMITTEE_ROWS_EN,
    CERTIFICATES: CERTIFICATES.map((cert) => ({
      ...cert,
      ...(CERT_EN[cert.id] ?? {}),
    })),
    PROJECTS: PROJECTS.map((proj) => ({
      ...proj,
      ...(PROJECT_EN[proj.id] ?? {}),
    })),
    ARCHIVE_HIGHLIGHTS: ARCHIVE_HIGHLIGHTS_EN,
    ECOSYSTEM_BADGES,
    TIMELINE_BLOCKS: TIMELINE_BLOCKS_EN,
  };
}
