// All portfolio content lives here so it can be edited without touching layout code.

export const profile = {
  firstName: 'Steven',
  fullName: 'Steven Lenard E. Espaldon',
  shortName: 'Steven Espaldon',
  profession: 'Aspiring IT Support Specialist and Developer',
  github: 'https://github.com/Stevenlenard',
  repository: 'https://github.com/Stevenlenard/stevenlenard-portfolio',
  initials: 'SE',
  location: 'San Jose, Batangas, Philippines',
  email: 'nevetsespaldon@gmail.com',
  phones: ['0907 275 9542', '0968 673 8820'],
  photo: '/img/steven.png',
  roles: [
    'IT Support',
    'IT Student',
    'Flutter Developer',
    'IoT Builder',
    'Systems Integrator',
    "Dean's Lister",
  ],
  summary:
    "I'm a BSIT student at Batangas State University – Lipa who builds practical systems for real communities — GPS-tracked garbage trucks, sensor-driven smart bins, and a full rental management platform. I'm aiming for an IT Support role, where my hands-on work with hardware, software, and systems — plus a working student's customer-service patience — helps people get back to work fast.",
  credentials: ['Aspiring IT Support', "4× Dean's Lister", 'With Honors (SHS)', 'Working Student', 'BSIT 2023 – Present'],
}

export const stats = [
  { value: 4, suffix: '×', label: "Dean's List semesters" },
  { value: 3, suffix: '', label: 'Systems shipped' },
  { value: 20, suffix: '+', label: 'Tools & libraries used' },
  { value: 3, suffix: '', label: 'Platforms: mobile, web, IoT' },
]

export const marqueeTech = [
  'Flutter',
  'Dart',
  'Provider',
  'Firebase',
  'PHP',
  'MySQL',
  'ESP32',
  'Arduino C++',
  'HC-SR04',
  'JavaScript',
  'HTML / CSS',
  'Syncfusion Charts',
  'FL Chart',
  'flutter_map',
  'Google ML Kit',
  'BCrypt',
  'PDF & Excel',
  'XAMPP',
]

export const marqueeHighlights = [
  "Dean's Lister · 1st Yr, 1st Sem",
  "Dean's Lister · 2nd Yr, 2nd Sem",
  "Dean's Lister · 3rd Yr, 1st Sem",
  "Dean's Lister · 3rd Yr, 2nd Sem",
  'With Honors · Grade 12',
  'SC Demo · SM Lipa',
  'BatStateU · Lipa Campus',
]

export const storyCards = [
  {
    icon: '🎓',
    title: "Dean's Lister",
    body: 'Four semesters on the Dean’s List in the BSIT program — consistency over cramming.',
  },
  {
    icon: '🛠️',
    title: 'Builder at heart',
    body: 'From ultrasonic sensors to cross-platform dashboards, I like shipping things people actually use.',
  },
  {
    icon: '🤝',
    title: 'People first',
    body: 'Retail work at SM Lipa taught me patience, clear communication, and pride in a tidy, reliable job.',
  },
  {
    icon: '🌐',
    title: 'Full range',
    body: 'Hardware, firmware, backend APIs, databases, and mobile/web UI — I enjoy connecting all the layers.',
  },
]

export const timeline = [
  { year: '2023', label: 'Started BSIT at Batangas State University – Lipa', kind: 'school' },
  { year: '2024', label: "Dean's Lister · 1st & 2nd year", kind: 'award' },
  { year: '2025', label: 'SC Demo at SM Lipa (Jun – Aug)', kind: 'work' },
  { year: '2025', label: 'Smart Trash Bin & Garbage Truck Tracker', kind: 'build' },
  { year: '2026', label: "Smart Rental System · Dean's Lister 3rd year", kind: 'build' },
] as const

export const services = [
  {
    glyph: '🖥',
    title: 'IT Support',
    subtitle: 'Troubleshooting · Setup · Helpdesk',
    back: "The role I'm working toward: diagnosing hardware and software issues, setting up PCs, peripherals, and accounts, getting devices online, and explaining fixes in plain language — with the patience and courtesy I practiced serving customers every day.",
  },
  {
    glyph: '{ }',
    title: 'Mobile & Web Apps',
    subtitle: 'Flutter · Dart · Provider',
    back: 'Cross-platform apps for Android, web, and desktop from one codebase — responsive layouts, role-based portals, charts, maps, and offline-friendly state.',
  },
  {
    glyph: '⚡',
    title: 'IoT & Hardware',
    subtitle: 'ESP32 · Sensors · Arduino C++',
    back: 'Firmware that reads sensors, drives LED/alert states, and pushes live data over Wi-Fi to a server and dashboard.',
  },
  {
    glyph: '▦',
    title: 'Dashboards & Reports',
    subtitle: 'Analytics · PDF · Excel',
    back: 'Real-time metrics, interactive charts, and one-click PDF/Excel exports so admins can decide fast and keep records clean.',
  },
  {
    glyph: '☺',
    title: 'Customer Service',
    subtitle: 'Sales · Inventory · Reporting',
    back: 'Friendly, courteous service; stocking and inventory; accurate daily sales, delivery, and time reports; inviting product displays.',
  },
]

export const workflow = [
  { step: 'Listen', detail: 'Talk to the people who will use it — drivers, janitors, landlords, tenants — and write down the real problem.' },
  { step: 'Model', detail: 'Sketch roles, data, and flows. Decide what lives on the device, the server, and the database.' },
  { step: 'Build', detail: 'Ship the smallest working slice end to end, then layer in maps, charts, alerts, and reports.' },
  { step: 'Test', detail: 'Try it on real hardware and real phones. Measure, fix edge cases, and keep the UI forgiving.' },
  { step: 'Deliver', detail: 'Hand over with docs, exports, and a demo — and stay open to the feedback that comes after.' },
]

export type Project = {
  id: 'truck' | 'bin' | 'rental'
  title: string
  subtitle: string
  tags: string[]
  need: string
  built: string
  extra: string
  tech: string[]
  features?: { icon: string; title: string; body: string }[]
}

export const projects: Project[] = [
  {
    id: 'truck',
    title: 'Garbage Truck Tracking System',
    subtitle:
      'Mobile-based GIS garbage truck tracking and monitoring system with SMS notification and analytics',
    tags: ['Mobile + Web', 'Real-time GPS', 'Capstone'],
    need: 'Barangay waste teams need to see where trucks are, which areas are already collected, and what residents are reporting — without phone calls back and forth.',
    built:
      'A Flutter app for Android and the web. Drivers stream live GPS and trip status (start, pause, full, done) while admins, residents, and the public follow trucks on a live map with geofenced area detection, notifications, and complaints.',
    extra:
      'Route-history replay, PDF/Excel exports, role-based accounts, analytics, and a waste-estimation-by-area module for collection planning.',
    tech: ['Flutter / Dart', 'Firebase Realtime DB', 'PHP', 'MySQL', 'GPS & Maps', 'SMS'],
  },
  {
    id: 'bin',
    title: 'Smart Trash Bin with Level Monitoring',
    subtitle: 'IoT bin that reports its own fill level · Systems Integration & Architecture · BatStateU',
    tags: ['IoT', 'ESP32', 'Team project'],
    need: 'Checking bins by hand is slow, so bins overflow before anyone notices.',
    built:
      'An HC-SR04 ultrasonic sensor measures the empty depth of the bin. The ESP32 turns that into a fill percentage, lights a green, yellow, or red LED, and sends the status over Wi-Fi to a PHP server that stores it in MySQL and shows it on a live dashboard.',
    extra:
      'Admin and janitor roles, bin and janitor management, full-bin alerts, and downloadable reports.',
    tech: ['HC-SR04', 'ESP32', 'C++ (Arduino)', 'PHP', 'MySQL', 'JavaScript', 'HTML / CSS', 'XAMPP'],
  },
  {
    id: 'rental',
    title: 'Smart Rental Analytics & Automation Module',
    subtitle: 'Smart Rental Management System · enterprise-level web & mobile dashboard',
    tags: ['Flutter', 'Cross-platform', 'AI · OCR'],
    need: 'Landlords and property managers juggle units across cities, payments, contracts, and maintenance tickets in spreadsheets and chat threads — while tenants have no single place to see their lease or report a problem.',
    built:
      'A cross-platform Smart Rental Management System in Flutter with real-time financial analytics, AI-powered OCR document scanning, interactive property maps, automated PDF/Excel reporting, and role-based portals for Admins and Tenants.',
    extra:
      'Built with the Provider pattern, Syncfusion & FL Chart visualizations, Google ML Kit text recognition, OpenStreetMap via flutter_map, and BCrypt-secured multi-role authentication.',
    tech: [
      'Flutter',
      'Dart',
      'Provider',
      'Syncfusion Charts',
      'FL Chart',
      'Syncfusion Calendar',
      'flutter_map',
      'latlong2',
      'Google ML Kit OCR',
      'pdf / printing',
      'excel',
      'flutter_quill',
      'BCrypt',
      'shared_preferences',
      'responsive_builder',
      'google_fonts',
      'http',
    ],
    features: [
      { icon: '📊', title: 'Dashboard & Analytics', body: 'Occupancy, revenue, pending payments, and maintenance tickets with interactive financial and occupancy trend charts.' },
      { icon: '🏠', title: 'Property & Unit Management', body: 'Properties and units across BGC, Cebu, Davao, Baguio and more, each tracked as Available, Occupied, or Maintenance.' },
      { icon: '👥', title: 'Tenant Portal', body: 'Full tenant lifecycle from onboarding to renewal, plus a tenant app for contracts, payment history, and requests.' },
      { icon: '🤖', title: 'AI & OCR Scanner', body: 'Google ML Kit reads IDs, receipts, and agreements for faster encoding and verification.' },
      { icon: '🗺️', title: 'Interactive Map', body: 'Every rental property plotted on flutter_map for quick location lookup and routing.' },
      { icon: '📄', title: 'PDF & Excel Reports', body: 'Generate and print financial reports, lease agreements, and house rules.' },
      { icon: '💬', title: 'Chat & Complaints', body: 'Messaging and ticketing between admin and tenants for fast issue resolution.' },
      { icon: '📅', title: 'Calendar & Maintenance', body: 'Rent due dates, lease expirations, and scheduled maintenance on a Syncfusion calendar.' },
      { icon: '🔐', title: 'Role-Based Access', body: 'BCrypt-hashed authentication with separate UI and permissions for Admin and Tenant roles.' },
    ],
  },
]

export const stack = [
  { badge: 'Dart', name: 'Flutter (Dart)', use: 'Garbage Truck Tracker and Smart Rental System on Android, web, and desktop.' },
  { badge: '◇', name: 'Provider', use: 'State management across admin and tenant portals.' },
  { badge: '<?php', name: 'PHP', use: 'Smart bin dashboard and the tracker’s backend APIs.' },
  { badge: 'SQL', name: 'MySQL', use: 'Schemas, bin readings, trip logs, and reports.' },
  { badge: '🔥', name: 'Firebase', use: 'Realtime database for live truck GPS positions.' },
  { badge: 'C++', name: 'Arduino / ESP32', use: 'Ultrasonic sensor firmware with LED alerts and Wi-Fi.' },
  { badge: 'JS', name: 'JavaScript', use: 'Live dashboards, charts, and interactive UI.' },
  { badge: '</>', name: 'HTML & CSS', use: 'Responsive layouts and admin dashboards.' },
  { badge: '📈', name: 'Syncfusion & FL Chart', use: 'Financial and occupancy trend visualizations.' },
  { badge: 'ML', name: 'Google ML Kit', use: 'On-device OCR for IDs, receipts, and contracts.' },
  { badge: '⌖', name: 'flutter_map', use: 'OpenStreetMap property and route maps.' },
  { badge: '#', name: 'BCrypt', use: 'Password hashing for role-based access control.' },
]

export const orbit = [
  { label: 'BatStateU', note: 'Batangas State University – Lipa Campus · BSIT, 2023 – Present' },
  { label: 'SM Lipa', note: 'SC Demo · June – August 2025' },
  { label: 'Flutter', note: 'Primary framework for mobile & web systems' },
  { label: 'ESP32', note: 'Microcontroller behind the Smart Trash Bin' },
  { label: 'MySQL', note: 'Data layer for bins, trips, and reports' },
  { label: 'Firebase', note: 'Realtime GPS feed for the truck tracker' },
]

export const experience = [
  {
    period: 'Jun – Aug 2025',
    title: 'SC Demo (Sales & Product Demonstrator)',
    company: 'SM Lipa',
    location: 'Lipa City, Batangas',
    bullets: [
      'Provided excellent customer service with a positive, friendly, and courteous attitude toward customers and co-workers.',
      'Sold, stocked, and maintained product inventory to keep daily operations smooth.',
      'Prepared and submitted accurate daily sales reports, delivery reports, and daily time records.',
      'Kept assigned areas clean and organized; set up product displays to create an inviting shopping environment.',
    ],
    badges: ['🤝 Customer-first', '📋 Accurate reporting', '🧹 Visual merchandising'],
  },
  {
    period: '2023 – Present',
    title: 'BSIT Student & Developer',
    company: 'Batangas State University – Lipa',
    location: 'Lipa City, Batangas',
    bullets: [
      'Built a GIS garbage truck tracking system with live GPS, geofencing, SMS notifications, and analytics.',
      'Co-built an ESP32 smart trash bin with ultrasonic level monitoring and a PHP/MySQL dashboard.',
      'Developed a cross-platform Smart Rental Management System in Flutter with OCR, maps, and reporting.',
    ],
    badges: ["🎓 4× Dean's Lister", '🛠️ 3 systems built'],
  },
]

export const awards = [
  { date: '3rd Year · 2nd Sem', title: "Dean's Lister", org: 'Batangas State University – Lipa', icon: '🏅' },
  { date: '3rd Year · 1st Sem', title: "Dean's Lister", org: 'Batangas State University – Lipa', icon: '🏅' },
  { date: '2nd Year · 2nd Sem', title: "Dean's Lister", org: 'Batangas State University – Lipa', icon: '🏅' },
  { date: '1st Year · 1st Sem', title: "Dean's Lister", org: 'Batangas State University – Lipa', icon: '🏅' },
  { date: 'Grade 12', title: 'With Honors', org: 'Senior High School', icon: '🎖️' },
]

export const education = [
  {
    level: 'College',
    school: 'Batangas State University – Lipa Campus',
    program: 'Bachelor of Science in Information Technology',
    period: '2023 – Present',
    note: "4× Dean's Lister",
  },
  {
    level: 'Senior High School',
    school: 'Grade 12',
    program: 'Senior High School',
    period: 'Graduated',
    note: 'With Honors',
  },
]

export const softSkills = [
  'Technical troubleshooting',
  'Customer service',
  'Clear communication',
  'Inventory & reporting',
  'Teamwork',
  'Problem solving',
  'Time management',
  'Attention to detail',
]
