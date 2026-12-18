import type {
  CertificateEntry,
  CommitteeEntry,
  OrganizationEntry,
  ProjectEntry,
} from './master-portfolio';

export const PROFILE_EN = {
  eyebrow: 'SOFTWARE ENGINEERING & CREATIVE TECH',
  bioParagraphs: [
    'Informatics undergraduate at UIN Sunan Kalijaga Yogyakarta. I engineer campus SSO authentication systems (My-SUKA), full-stack web and mobile apps (SISKA, TERAS SC, Posify), and AI/RAG pipelines built for real-world deployment.',
    'Beyond production web and backend systems, I build Godot OpenXR VR experiences, 3D Unity games & AR apps, IoT monitoring tools, and MSME digitalization programs (KKN 120 Magelang), while leading the HR Department at HMPS Informatics and serving as Secretary of PERMADANI.',
  ],
  educationPeriods: ['2023 – Present', '2020 – 2023'] as const,
  educationPrograms: [
    'B.Sc. in Informatics',
    'Senior High School · Student Council Assembly Chair (2021/2022)',
  ] as const,
};

export const KEY_PILLARS_EN = [
  {
    title: 'Systems Architecture & SSO',
    body: 'Designing central identity directories, SSO v1.1 contracts across microapps, RBAC, audit logging, and Docker/Caddy deployments.',
  },
  {
    title: 'Full-Stack & Offline-First PWA',
    body: 'Building end-to-end web and mobile apps with Next.js, FastAPI, Flutter, Supabase/PostgreSQL, Firestore, and IndexedDB.',
  },
  {
    title: 'AI, Data & IoT Integration',
    body: 'Engineering AI RAG/LLM assistants, Gemini-based code evaluation, ONNX inference, data scraping pipelines, and ESP32/MQTT telemetry.',
  },
  {
    title: 'Leadership & Product Execution',
    body: 'Leading multi-branch engineering delivery, coordinating student HR programs at HMPS Informatics, and directing national events.',
  },
] as const;

export const TECHNICAL_ROLES_EN = [
  {
    title: 'Backend, Security & Infra',
    bullets: [
      'Python (FastAPI) & Node.js (Express) REST APIs',
      'SQL, PostgreSQL, PostGIS, MongoDB, Firestore, Redis',
      'SSO/OAuth/JWT, Argon2id, Supabase RLS, CSRF/RSC hardening',
      'Docker Compose, Caddy Reverse Proxy & E2E/Unit Testing',
    ],
  },
  {
    title: 'Full-Stack, AI & Mobile',
    bullets: [
      'TypeScript, React, Next.js, Vite, Astro, Tailwind CSS',
      'Flutter & Dart (Riverpod, GoRouter, Maps) + PWA/IndexedDB',
      'AI RAG, OpenAI/Gemini LLMs, ONNX & RapidFuzz',
      'Realtime WebSocket (Socket.IO) & VS Code Extensions',
    ],
  },
  {
    title: 'Game, VR & Leadership',
    bullets: [
      'VR & 3D Game Dev (Godot 4.6 OpenXR PICO 4, Unity C#, AI State Machine)',
      '3D Creative Coding (Processing) & MSME Visual Branding',
      'KKN 120 Media Production (After Movie & Motion Bumpers)',
      'Organizational Leadership, HR & Large-Scale Event Management',
    ],
  },
] as const;

export const TOOL_GROUP_HEADINGS_EN = [
  'Core Languages & Frameworks',
  'Database, Cloud & Infrastructure',
  'AI, IoT & Creative Media',
] as const;

export const ORG_EN: Record<string, Partial<OrganizationEntry>> = {
  HMPS: {
    role: 'Head of HR Department (2024/2025) & HR Staff (2023/2024)',
    points: [
      'Coordinated the HR department, managed student members, and directed internal development programs.',
      'Monitored community initiatives and Informatics student talent development across two executive terms.',
    ],
  },
  PRMD: {
    role: 'General Secretary I (2024/2025) & Secretary II (2023/2024)',
    points: [
      'Directed core KIP-K organization administration, official correspondence, documentation, and event schedules.',
      'Aligned cross-division administrative workflows throughout two consecutive terms.',
    ],
  },
  MPK: {
    institution: 'Student Assembly (MPK) SMAN 3 Palu',
    role: 'Assembly President (2021/2022) & Commission A Staff (2020/2021)',
    points: [
      'Led the student legislative assembly, chaired plenary meetings, coordinated commissions, and oversaw internal governance.',
    ],
  },
  SC: {
    institution: 'Informatics Study Club UIN Sunan Kalijaga',
    role: 'Public Relations',
    period: '2025 – Present',
    points: [
      'Managed external communications and community outreach for Informatics Study Club UIN Sunan Kalijaga.',
    ],
  },
  KKN: {
    institution: 'KKN 120 UIN Sunan Kalijaga (Tempak Kulon, Magelang)',
    role: 'Publication, Decoration & Documentation (PDD) Division',
    points: [
      'Directed digital publications, visual archives, MSME logos/banners, and documentary After Movie & Bumper production.',
    ],
  },
  DA: {
    institution: 'Scout Executive Board (Dewan Ambalan) SMAN 3 Palu',
    role: 'Boys Division Secretary',
    points: [
      'Managed administrative records, event documentation, scheduling, and scouting program coordination.',
    ],
  },
  OSIS: {
    institution: 'SMPN 1 Sigi',
    role: 'Assembly Secretary (2019/2020) & OSIS Secretary (2018/2019)',
    points: [
      'Handled student council & assembly administration, correspondence, and active Scout & Flag Corps duties (2018–2020).',
    ],
  },
};

export const COMMITTEE_EN: Partial<CommitteeEntry>[] = [
  { role: 'Event Coordinator', event: 'UINIC 6.0 National (UIN Informatics Competition)' },
  { role: 'Event Chair', event: 'National Career Preparation Seminar - HMPS Informatics' },
  { role: 'PDD Division & Mentor (Kabim)', event: 'INFONIC - Introduction for Informatics (2 Terms)' },
  { role: 'Event & PR/Media Staff', event: 'UINIC 7.0 National & SPORTIF HMPS Informatics' },
  { role: 'Secretary II & Committee Secretary', event: 'Mubes IV & V PERMADANI Sunan Kalijaga' },
  { role: 'Event Chair, Presidium & Field Coord.', event: 'Ramadhan Fest, MPLS, General Assembly (2 Terms) & FEDUS National' },
  { role: 'Event Division & Permanent Presidium', event: 'HMPS Informatics Annual Working Meeting (2 Terms)' },
  { role: 'Logistics Division', event: 'PBAK Faculty of Science & Technology UIN Sunan Kalijaga' },
  { role: 'Workshop Speaker · Ethical AI Use', event: 'Workshop "Use AI, Use Heart" (Dec 11, 2026 · Zoom)' },
];

export const ALL_COMMITTEE_ROWS_EN: Array<{ year: string; institution: string; role: string; event: string }> = [
  { year: '2020', institution: 'SMAN 3 Palu', role: 'Event Chair', event: 'Ramadhan Fest' },
  { year: '2021', institution: 'SMAN 3 Palu', role: 'Student Mentor (Kabim)', event: 'New Student Orientation (MPLS)' },
  { year: '2021–2022', institution: 'SMAN 3 Palu', role: 'Permanent Presidium', event: 'General Assembly & Working Meeting (2 terms)' },
  { year: '2022', institution: 'SMAN 3 Palu', role: 'Field Coordinator', event: 'New Student Orientation (MPLS)' },
  { year: '2022', institution: 'SMAN 3 Palu', role: 'Field Coordinator', event: 'FEDUS (Festival Education Smanti) National' },
  { year: '2023', institution: 'UIN Sunan Kalijaga', role: 'Secretary II', event: 'Mubes IV PERMADANI Sunan Kalijaga (KIP-K)' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Event Div. & Permanent Presidium', event: 'HMPS Informatics Working Meeting' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Event Chair', event: 'National Career Preparation Seminar - HMPS Informatics' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Logistics Division', event: 'PBAK FST UIN Sunan Kalijaga' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'PDD Division & Mentor', event: 'INFONIC - Introduction for Informatics, HMPS Informatics' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Event Coordinator', event: 'UINIC 6.0 (UIN Informatics Competition) National' },
  { year: '2024', institution: 'UIN Sunan Kalijaga', role: 'Committee Secretary', event: 'Mubes V PERMADANI Sunan Kalijaga (KIP-K)' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'Event Div. & Permanent Presidium', event: 'HMPS Informatics Working Meeting' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'PDD Division & Mentor', event: 'INFONIC - Introduction for Informatics, HMPS Informatics' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'Event Division Staff', event: 'UINIC 7.0 (UIN Informatics Competition) National' },
  { year: '2025', institution: 'UIN Sunan Kalijaga', role: 'PR & PDD Division', event: 'SPORTIF (Sport and Art Informatics), HMPS Informatics' },
  { year: '2026', institution: 'Digital Future Leaders 3.0 × UNDP Indonesia', role: 'Workshop Speaker', event: 'Workshop "Pakai AI, Pakai Hati" - Ethical AI Use (Zoom)' },
];

export const CERT_EN: Record<string, Partial<CertificateEntry>> = {
  'cert-uinic-8': {
    title: 'Best Favorite - Web Dev UINIC 8.0',
    subtitle: 'Team TWONCE · Project: DEEN-Islamic Interactive Learning Platform',
    issuer: 'HMPS Informatics UIN Sunan Kalijaga',
  },
  'cert-workshop-ai': {
    title: 'Workshop Speaker "Use AI, Use Heart"',
    subtitle: 'Ethical AI Use · Full-Stack, Backend & Identity Systems',
    issuer: 'Digital Future Leaders 3.0 × UNDP Indonesia',
  },
  'cert-kkn-120': {
    title: 'PDD Division - KKN 120 Tempak Kulon',
    subtitle: 'Publication, Decoration & Documentation · Magelang',
    issuer: 'LPPM UIN Sunan Kalijaga Yogyakarta',
  },
  'cert-koor-sdm': {
    title: 'Head of Human Resources Department',
    subtitle: 'Aksata Swatika Cabinet · 2025 Term',
    issuer: 'HMPS Informatics UIN Sunan Kalijaga',
  },
  'cert-infonic-2025': {
    title: 'Committee - INFONIC 2025 (PDD & Mentor)',
    subtitle: 'Staff of PDD Division & Mentor (Kabim) · Introduction to Future of Informatics 2025',
    issuer: 'HMPS Informatics UIN Sunan Kalijaga',
  },
  'cert-uinic-6': {
    title: 'Committee - UI & UX Competition UINIC 6.0',
    subtitle: 'Event Coordinator · UINIC 6.0 2024',
    issuer: 'HMPS Informatics UIN Sunan Kalijaga',
  },
  'cert-staf-sdm': {
    title: 'Staff of Human Resources Department',
    subtitle: 'Aswatha Sanwahita Cabinet · 2024',
    issuer: 'HMPS Informatics UIN Sunan Kalijaga',
  },
  'cert-permadani-sekre1': {
    title: 'Secretary I - PERMADANI UIN Sunan Kalijaga',
    subtitle: 'KIP-K Student Organization Board · 2024/2025',
    issuer: 'PERMADANI UIN Sunan Kalijaga',
  },
  'cert-permadani-sekre2': {
    title: 'Secretary II - PERMADANI UIN Sunan Kalijaga',
    subtitle: 'KIP-K Student Organization Board · 2023/2024',
    issuer: 'PERMADANI UIN Sunan Kalijaga',
  },
  'cert-sma-mpk': {
    title: 'Student Assembly President (MPK) - SMAN 3 Palu',
    subtitle: 'Majelis Perwakilan Kelas · 2021/2022 Term',
    issuer: 'SMA Negeri 3 Palu',
  },
  'cert-sma-pramuka': {
    title: 'Scout Executive Board - Boys Secretary',
    subtitle: 'Gerakan Pramuka Front Group SMAN 3 Palu',
    issuer: 'SMA Negeri 3 Palu',
  },
};

export const PROJECT_EN: Record<string, Partial<ProjectEntry>> = {
  'my-suka': {
    role: 'Backend, Identity/SSO & Infra Engineer',
    commits: '19/59 commits · 3 branches',
    metricA: { value: '19/59', label: 'GitHub Commits' },
    metricB: { value: '6 Apps', label: 'SSO v1.1.0' },
    metricC: { value: 'Docker', label: '+ Caddy Infra' },
    summary:
      'Integrated campus digital ecosystem for UIN Sunan Kalijaga featuring a central identity directory and SSO v1.1 contracts across 6 campus microapps.',
    highlights: [
      'Built identity-server (Central Identity Directory) and portal-api adhering to the My-SUKA SSO v1.1.0 specification.',
      'Hardened microapp security, audit controls, and CAPTCHA login flows with formant/coarticulation audio synthesis and countdown timers.',
      'Integrated SSO across 6 campus microapps (SISKA, TERAS SC, CampusFix, SUKA-Ketemu, Box-Archive, PaaS) and improved the IdP admin panel.',
      'Configured production/LAN deployment with Docker Compose and Caddy reverse proxy.',
    ],
  },
  siska: {
    role: 'Project Manager & Lead Full-Stack / Security Engineer',
    commits: '43/74 commits · 7 branches',
    metricA: { value: '43/74', label: 'Commits (7 Branches)' },
    metricB: { value: 'SSO', label: 'My-SUKA Auth' },
    metricC: { value: 'AI RAG', label: '+ Security Rules' },
    summary:
      'Campus sexual-violence reporting & case-handling system at UIN Sunan Kalijaga integrated with My-SUKA SSO.',
    highlights: [
      'Led project delivery, full-stack architecture, and end-to-end application security hardening.',
      'Implemented My-SUKA SSO (sso-start), RSC middleware protection, and CSRF whitelisting for Vercel domains.',
      'Added sensitive-identifier masking and built the admin audit-log interface.',
      'Built chat deletion, PDF rendering fixes (pdfjs-dist), AI/RAG endpoints, and Firebase security rules test suites.',
    ],
  },
  posify: {
    role: 'Lead Full-Stack & AI Engineer',
    commits: '25/29 commits · 86% share',
    metricA: { value: '86%', label: 'Share (25/29)' },
    metricB: { value: 'PWA v2', label: 'Clinical & Vaccine' },
    metricC: { value: 'AI RAG', label: 'Stage 4 Chat' },
    summary:
      'PWA-first community health (Posyandu) platform streamlining clinical records, immunization tracking, and reporting.',
    highlights: [
      'Engineered core clinical modules, immunization validation, operational workflows, reporting, follow-ups, and privacy consent.',
      'Hardened role-based authorization checks and redesigned the primary interface.',
      'Implemented Stage 4 AI RAG chat with payload security validation.',
      'Shipped PWA cache v2, demo dataset seeders, and the Posify rebrand.',
    ],
  },
  'teras-sc': {
    role: 'Lead Full-Stack Developer',
    commits: '52/61 commits · 85% share',
    metricA: { value: '85%', label: 'Share (52/61)' },
    metricB: { value: 'SSO v1.1', label: 'SsoHandoff Auth' },
    metricC: { value: 'MERN', label: '+ Audit Logging' },
    summary:
      'Student Center room-reservation system at UIN Sunan Kalijaga integrated with the My-SUKA campus SSO ecosystem.',
    highlights: [
      'Built room booking backend (Express, Mongoose/MongoDB), auth flows, schedule management, and database seeders.',
      'Modernized frontend UI (React, Vite, Tailwind CSS) across public, user, and admin dashboards.',
      'Configured production database, CORS policies, and Vercel deployment.',
      'Integrated My-SUKA SSO v1.1 (SsoHandoff, /terassc/sso-start route, session handling, and audit logging).',
    ],
  },
  deen: {
    role: 'Backend & AI Engineer',
    commits: '36/81 commits · 3 branches',
    metricA: { value: '36/81', label: 'GitHub Commits' },
    metricB: { value: 'UINIC 8.0', label: 'Best Favorite' },
    metricC: { value: 'Ziya AI', label: 'LLM + Retriever' },
    award: 'Best Favorite Web Development - UINIC 8.0 National 2026',
    summary:
      'Gamified Islamic learning web platform for TPA students powered by the Ziya AI assistant.',
    highlights: [
      'Built REST API endpoints and real-time Firestore database synchronization.',
      'Implemented auth, password-reset mailer (Nodemailer), profile editing, and avatar uploads (Cloudinary).',
      'Engineered XP gamification logic, leaderboard fixes, and unit tests (Vitest).',
      'Integrated Ziya AI chatbot (LLM orchestrator, retriever, knowledge base) plus SEO optimizations.',
    ],
  },
  lokara: {
    role: 'Backend, AI Service & Full-Stack Engineer',
    commits: '14/24 commits · 4 branches',
    metricA: { value: '14/24', label: 'Commits (4 Branches)' },
    metricB: { value: 'ONNX', label: 'AI & RapidFuzz' },
    metricC: { value: '5 Suites', label: 'E2E & Security Tests' },
    status: 'On-going - Web Development Polytechnic Computer Club',
    summary:
      'Public facility reporting & 3D Digital Twin platform for Palu City (“Report, monitor, resolve”) built for Web Development PCC.',
    highlights: [
      'Built REST API backend, JWT/RBAC auth, photo privacy blurring, OpenAPI specs, and Supabase RLS + storage policies.',
      'Created ai_service with ONNX inference, offline trainer (train_onnx.py), photo quality scoring, and RapidFuzz duplicate detection.',
      'Integrated admin workflows, public analytics, seeders, and frontend UI transitions.',
      'Authored 5 automated test suites: E2E API, security/auth, report privacy, AI fallback, and admin workflows.',
    ],
  },
  kopkas: {
    role: 'Full-Stack / Backend & State Developer',
    commits: '30/98 commits in team repo',
    summary:
      'Digital aspiration and reporting platform featuring structured case submissions, document attachments, and live chat.',
    highlights: [
      'Configured user authentication via Supabase Auth.',
      'Designed relational foreign keys (reports, chats, report_update, users) and storage buckets for JPG/PDF attachments.',
      'Connected report feeds across user and admin dashboards.',
      'Implemented Zustand global state and real-time chat modules.',
    ],
  },
  'ada-titik': {
    role: 'Lead Mobile Developer',
    commits: '35/37 commits',
    summary:
      'Real-time donation & aid mapping app connecting community needs with donors through location-aware discovery.',
    highlights: [
      'Core concept: aid point mapping, verification flows, urgency filters, status lifecycle (Open, Pending, Resolved, Dismissed), and live alerts.',
      'Key views: Home, Community, Chat, Profile, Add Point, and Google Maps integration for Community and Donor roles.',
    ],
  },
  bukuqu: {
    role: 'Solo Full-Stack / Frontend & PWA Developer',
    commits: '7/7 commits',
    summary:
      'Mobile-first, local-first digital bookkeeping PWA enabling MSMEs to record operations and finances offline on a single primary device.',
    highlights: [
      'Built full offline-first architecture with IndexedDB and PWA support (manifest.webmanifest, offline.html).',
      'Implemented onboarding, expense tracking, shopping lists, custom item pricing, reminders, and encrypted backups.',
      'Wrote unit tests for accounting calculations (tests/accounting.test.ts).',
    ],
  },
  repomind: {
    role: 'Solo Tooling & AI Eval Developer',
    commits: '9/9 commits',
    summary:
      'Developer-tool monorepo and VS Code extension (core, eval, extension) with SQLite code indexing and Gemini-based LLM scoring.',
  },
  'village-quiz': {
    title: 'Village Quiz - Buzzer & Display',
    summary:
      'Local Wi-Fi quiz buzzer platform using participants’ smartphones as buzzers paired with a real-time scoreboard display.',
    highlights: [
      'Local Wi-Fi phone buzzers, realtime Socket.IO sync, team color IDs, winner screen, sound cues, podium ranking, fullscreen display, and PWA.',
    ],
  },
  anies: {
    role: 'Solo Frontend Developer',
    commits: '7/7 commits',
    summary:
      'Anime discovery catalog consuming the Jikan REST API for fast search, filtering, and detail browsing.',
  },
  justfriend: {
    role: 'Solo Frontend Developer',
    commits: '6/6 commits',
    status: 'In development',
    summary: 'Interactive web experience celebrating friendship (“since 2017”).',
  },
  'buku-saku-digital': {
    title: 'Digital Scout Pocketbook',
    role: 'Solo Mobile Developer',
    commits: '2/2 commits',
    summary: 'Mobile pocketbook digitizing Indonesian Scouting handbooks for easy offline reference and structured reading.',
  },
  'sqlite-flutter-ppb': {
    commits: '9 commits',
    summary:
      'Multi-platform Flutter student management app backed by offline local SQLite storage (sqflite & ffi_web) supporting full CRUD across Android, iOS, Web, and Desktop.',
    highlights: [
      'Implemented offline SQLite local storage plus web FFI setup for cross-platform execution.',
      'Built Create, Read, Update, and Delete student record flows (name, ID, major) targeting Android, Linux, macOS, Windows, and Web.',
    ],
  },
  'crud-api-flutter': {
    summary:
      'Multi-platform Flutter student management client integrated with a PHP JSON REST API backend (GET/POST/PUT/DELETE) for real-time database sync.',
    highlights: [
      'Wired REST API requests (http) for real-time student record synchronization across Android, iOS, Web, and Desktop.',
    ],
  },
  'simulator-aot-vr': {
    commits: 'v1.0.0 OpenXR · PICO 4 & Desktop',
    summary:
      'Interactive VR Omni-Directional Mobility (ODM) Gear simulation inspired by Attack on Titan, built with Godot Engine 4.6.3 & OpenXR 1.1 for PICO 4 (PICO OS 5) plus Desktop Fallback.',
    highlights: [
      'Engineered dual-hook grapple physics onto giant trees and 3D animated Titans, gas boost propulsion, and weak-point nape slashing mechanics.',
      'Built on Godot 4.6.3 (GL Compatibility / OpenGL ES 3) + OpenXR 1.1 without proprietary PICO OS 6 SDK dependencies, shipping native PICO 4 APK v1.0.0.',
      'Added 3 difficulty levels, procedural audio, and Windows/Linux Desktop Fallback presets.',
    ],
  },
  'ar-poker-hand': {
    summary:
      'Unity C# Augmented Reality app using simultaneous multi-image tracking to detect physical playing cards, evaluate live poker hands, and render 3D visual effects.',
    highlights: [
      'Implemented MultipleImagesTrackinManager.cs for simultaneous multi-card AR marker tracking.',
      'Evaluated real-time poker hand combinations (PokerHandARController.cs) with dynamic 3D text FX (PokerTextFX.cs).',
    ],
  },
  'misteri-kkn': {
    role: 'Solo Game Developer',
    commits: '8/8 commits',
    summary:
      'First-person 3D horror game set in a rural KKN village following protagonist Azzam across 11 map areas, flashlight/sanity mechanics, and a 9-state Ghost AI.',
    highlights: [
      'Full scene flow: Intro -> MainMenu -> Chapter1 -> Loading -> Gameplay -> Ending -> MainMenu.',
      'Player controller (walk 2.2, sprint 4, crouch 1.2, stamina drain 22) and 2.2s flashlight recharge with flicker/noise triggers.',
      '9-state Ghost AI: Patrol -> Investigate -> Chase -> Search -> Stalk -> Fake Retreat -> Ambush -> Cooldown -> Attacking, plus Sanity & JumpscareManager.',
    ],
  },
  'web-misteri-kkn': {
    title: 'Misteri KKN Game Showcase Site',
    summary:
      'Atmospheric dark-horror showcase website presenting lore, characters, environments, features, gallery, and PC specs for Misteri KKN: Desa Terkutuk.',
  },
  'smart-water-filter': {
    commits: '3/5 commits in ESP32 repo',
    summary:
      'Smart water filtration prototype pairing ESP32 Wi-Fi telemetry (TDS turbidity & ultrasonic sensors), a Python monitoring dashboard, and a 5-stage physical filter column.',
    highlights: [
      'Physical 5-stage filtration prototype (filter foam, charcoal, gravel, white sand, cotton) showcased at UINIC 7.0.',
      'Real-time water turbidity (TDS ppm) and ultrasonic level sensing controlled over Wi-Fi with ESP32.',
      'Built the Python monitoring dashboard UI plus refactored & packaged a standalone Windows executable (.exe) in the ESP32 repository.',
    ],
  },
  'mqtt-iot-monitor': {
    commits: '7/7 commits',
    summary:
      'Desktop telemetry dashboard for real-time IoT device monitoring over MQTT with live data plotting.',
  },
  'processing-3d': {
    summary:
      'Procedural and interactive 3D graphics creative coding exploration built in Processing (processing.pde).',
  },
  'website-kkn-120': {
    title: 'KKN 120 Documentation Website',
    summary:
      'Community portal documenting KKN 120 UIN Sunan Kalijaga programs in Tempak Kulon, Candimulyo, Magelang (2026).',
  },
  'website-surat-interaktif': {
    title: 'Interactive Gift / Letter Web Experience',
    summary:
      'Minimal center-focused interactive digital letter/gift webpage designed without distracting chrome.',
  },
  'crawling-algoritma': {
    title: 'Crawling -> Scraping -> Preprocessing -> Algorithm',
    summary:
      'End-to-end data pipeline: Crawling -> Scraping -> Collection -> Cleaning -> Preprocessing -> Feature Prep -> Modeling -> Evaluation.',
  },
  'sistem-procurement-ai': {
    title: 'AI Procurement System',
    summary: 'Information system integrating Artificial Intelligence to assist procurement workflows and decision support.',
    note: 'Archive summary - full technical specification resides in the original project documentation.',
  },
  'sistem-manajemen-risiko': {
    title: 'Risk Management Information System',
    summary: 'Information system focused on structured risk assessment, tracking, and mitigation workflows.',
    note: 'Archive summary - full specification resides in the original project documentation.',
  },
  'sistem-indomaret': {
    title: 'Retail Operations System (Indomaret)',
    summary: 'Information system and business-process simulation modeling retail store operations.',
    note: 'Archive summary - full specification resides in the original project documentation.',
  },
  'sticky-notes': {
    summary: 'Lightweight productivity note-taking desktop/web application.',
    note: 'Archive summary - detailed features reside in original project notes.',
  },
  'digitalisasi-umkm': {
    title: 'MSME Digitalization Program',
    summary:
      'Door-to-door MSME empowerment: logo redesign, Google Maps listing, QRIS onboarding, and halal certification guidance.',
  },
  'after-movie-kkn': {
    summary:
      '~5-minute documentary film produced with a “3 Speakers x In-Frame x Cinematic Footage” structure capturing KKN 120 fieldwork.',
  },
  'motion-graphic-kkn': {
    summary:
      'Cinematic opening/closing bumpers, animated logos, and visual identity transitions for KKN 120 video documentation.',
  },
  'berbagi-sayur-segar': {
    title: 'Fresh Produce Community Drive',
    summary: 'Grassroots KKN social outreach distributing fresh produce directly to local residents.',
  },
  'anti-bullying': {
    summary: 'Social awareness and character-building anti-bullying workshop for elementary students at SDN Tempak 1.',
  },
  rdn: {
    summary: 'Youth outreach and student engagement session hosted at SMA 1 Candimulyo during KKN 120.',
    note: 'Archive summary - detailed activity report resides in KKN documentation.',
  },
  'snack-mbak-dah': {
    summary:
      'Clean homemade visual branding (“Tradisional • Lezat • Hangat”) covering logo, banners, stickers, and promotional assets.',
  },
  'ok-sehat-kripik': {
    summary:
      'Authentic local snack MSME brand system covering logo, sticker, banner, and packaging identity.',
  },
  'identitas-posko-kkn': {
    title: 'KKN Command Post Visual Identity',
    summary:
      'Official visual identity system for KKN 120 Tempak Kulon post (banners, emblem integration, and visual templates).',
  },
  'memorial-kkn': {
    title: 'KKN Memorial Visual Layout',
    summary: 'Warm editorial keepsake layout designed around the theme “Memories That Stay…”.',
  },
};

export const ARCHIVE_HIGHLIGHTS_EN: string[] = [
  'Best Favorite Web Development - UINIC 8.0 National 2026 (Team TWONCE · Deen)',
  'Backend, Identity/SSO v1.1 & Infra Engineer - My-SUKA Campus Super App (19/59 commits)',
  'PM & Lead Full-Stack/Security Engineer - SISKA UIN Sunan Kalijaga (43/74 commits, 7 branches)',
  'Lead Full-Stack & AI Engineer - Posify Digital Posyandu PWA + AI RAG (86% share)',
  'Lead Full-Stack Developer - TERAS SC Room Reservation + My-SUKA SSO (85% share)',
  'Backend & AI Service (ONNX + RapidFuzz + PostGIS) - Lokara 3D Digital Twin Palu City',
  'Lead Mobile Developer (Flutter) - Ada Titik Real-Time Aid Mapping (35/37 commits)',
  'Solo Developer - RepoMind VS Code Extension & LLM Eval (Gemini API + SQLite)',
  'Solo PWA Developer - BukuQu Local-First MSME Bookkeeping (IndexedDB + Encrypted Backup)',
  'Solo Game Developer - Misteri KKN: Desa Terkutuk (Unity 3D C#, 9-state Ghost AI)',
  'Solo VR Developer - ODM Gear AOT VR Simulator (Godot 4.6 + OpenXR 1.1, PICO 4 VR)',
  'Head of HR Department - HMPS Informatics UIN Sunan Kalijaga (2024/2025)',
  'General Secretary I - PERMADANI UIN Sunan Kalijaga (2024/2025)',
  'Event Coordinator - UINIC 6.0 National (2024) & Chair of National Career Preparation Seminar',
  'Student Assembly President (MPK) - SMAN 3 Palu (2021/2022) & FEDUS National Field Coordinator (2022)',
  'PDD Division KKN 120 Tempak Kulon (2026) - MSME Digitalization, Branding & After Movie',
  'Workshop Speaker "Use AI, Use Heart" - Ethical AI Use (Digital Future Leaders 3.0 × UNDP Indonesia, 2026)',
  '40 Documented Projects across 10+ Domains (Software, AI, VR/Game, IoT, Web, Mobile, MSME)',
];

export const TIMELINE_BLOCKS_EN = [
  {
    period: '2018–2020',
    place: 'SMPN 1 Sigi',
    items: [
      'Student Council (OSIS) Secretary (2018/2019)',
      'Student Assembly (MPK) Secretary (2019/2020)',
      'Active Scout & Flag Corps Organizer (2018–2020)',
    ],
  },
  {
    period: '2020–2022',
    place: 'SMA Negeri 3 Palu',
    items: [
      'Commission A Staff (2020/2021) -> Student Assembly (MPK) President (2021/2022)',
      'Scout Executive Board - Boys Secretary (2021/2022)',
      'Chair of Ramadhan Fest (2020) & MPLS Mentor (2021)',
      'Permanent Presidium for General Assembly & Working Meetings (2021–2022)',
      'Field Coordinator for MPLS & FEDUS National (2022)',
    ],
  },
  {
    period: '2023',
    place: 'UIN Sunan Kalijaga Yogyakarta',
    items: [
      'HR Department Staff - HMPS Informatics (2023/2024)',
      'Secretary II - PERMADANI (2023/2024) & Secretary II of Mubes IV PERMADANI',
    ],
  },
  {
    period: '2024',
    place: 'UIN Sunan Kalijaga Yogyakarta',
    items: [
      'Head of HR Department - HMPS Informatics (2024/2025)',
      'General Secretary I - PERMADANI (2024/2025) & Committee Secretary of Mubes V',
      'Event Coordinator of UINIC 6.0 & Chair of National Career Preparation Seminar',
      'Event Division & Presidium at HMPS Working Meeting, PBAK FST Logistics, PDD & Mentor at INFONIC',
    ],
  },
  {
    period: '2025',
    place: 'UIN Sunan Kalijaga Yogyakarta',
    items: [
      'Continued term as Head of HR (HMPS Informatics) & General Secretary I (PERMADANI)',
      'Public Relations - Informatics Study Club UIN Sunan Kalijaga',
      'Event Staff at UINIC 7.0 National & Permanent Presidium at HMPS Working Meeting',
      'PDD & Mentor at INFONIC; PR & Media Division at SPORTIF',
    ],
  },
  {
    period: '2026',
    place: 'KKN 120 & National Digital Projects',
    items: [
      'PDD Division KKN 120 Tempak Kulon - MSME Digitalization, Branding, After Movie & Bumpers',
      'Best Favorite Web Dev UINIC 8.0 National (Deen); engineered My-SUKA, SISKA, Posify, Lokara, BukuQu, RepoMind',
      'Workshop Speaker "Pakai AI, Pakai Hati" (Ethical AI Use) - Digital Future Leaders 3.0 × UNDP Indonesia',
    ],
  },
] as const;
