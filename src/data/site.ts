// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Faris Nasr',
  role: 'Computer science student · data, backend and web',
  location: 'Egypt',
  timezone: 'Africa/Cairo',
  email: 'fnasr0001@gmail.com',
  phone: '+20 101 571 9391',
  github: 'https://github.com/fnasr74',
  cv: '/Faris_Nasr_CV.pdf',
  available: true,
  intro:
    'Computer science student in Egypt. I clean and standardise data in Python, build Java systems on relational databases, and write firmware for small devices. After an IT internship at Ezz Elarab, I am looking for work in software development, data integration or frontend.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/fnasr74' },
    { label: 'Instagram', href: 'https://www.instagram.com/farisnasr74/' },
    { label: 'Email', href: 'mailto:fnasr0001@gmail.com' },
    { label: 'Phone', href: 'tel:+201015719391' },
  ],
  marquee: [
    'Python & data processing',
    'Java & JDBC',
    'SQL, MySQL & SQLite',
    'C/C++ on Arduino',
    'Next.js & Tailwind',
    'Webflow',
  ],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  gallery: string[]
  galleryAspect?: 'wide' | 'standard'
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  linkLabel?: string
  repo?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'vitals-monitor',
    title: 'Vitals Monitor',
    client: 'Self-initiated',
    category: 'Embedded system',
    year: '2026',
    cover: '/images/device.webp',
    gallery: ['/images/vitals-1.webp', '/images/vitals-2.webp'],
    tint: '#efe4d8',
    summary:
      'A battery-powered medical monitoring device that reads heart rate and body temperature and streams them to a phone app.',
    role: ['Firmware', 'Circuit assembly', 'Sensor integration'],
    deliverables: ['Arduino', 'C/C++', 'Heart-rate and temperature sensors', 'Real-time data processing'],
    body: [
      'The idea was small and concrete: a device you could hold that knows your pulse and your temperature, runs on a battery, and sends both numbers somewhere useful.',
      'I wrote the firmware in C/C++ for an Arduino, integrating a heart rate sensor and a temperature sensor, then built the system around a battery so it could work untethered. The interesting part is not the reading, it is the timing: sampling fast enough to be honest about a heartbeat while staying inside the power budget, and keeping the data steady as it moves.',
      'The device pairs with a mobile app that was developed separately. Everything is documented with photos and a demo video, because a prototype nobody can inspect is just a claim.',
    ],
    size: 'large',
  },
  {
    slug: 'dough-theory',
    title: 'Dough Theory',
    client: 'Concept project',
    category: 'Website',
    year: '2026',
    cover: '/images/dough.webp',
    gallery: ['/images/dough-1.webp', '/images/dough-2.webp'],
    tint: '#f2e2d3',
    summary:
      'A multi-page website concept for a donut restaurant, with a checkout page and a design-system page built in Next.js and Tailwind.',
    role: ['Frontend', 'Page structure', 'Design system', 'Git'],
    deliverables: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Checkout page', 'Design-system page'],
    link: 'https://dough-theory-website.vercel.app',
    linkLabel: 'Visit the live site',
    repo: 'https://github.com/fnasr74/dough-theory-website',
    body: [
      'A restaurant site needs two things at once: appetite and order. Dough Theory was a concept build to practise both — a multi-page frontend for a donut shop, from the first screen to the checkout.',
      'I built it in Next.js with TypeScript and Tailwind CSS. Beside the customer pages there is a design-system page, which keeps buttons, type, spacing and colour in one place instead of scattered across files. Version control ran through Git from the first commit.',
      'The checkout page is a page, not a payment integration. Still, building the flow end to end is where a layout stops being a picture and starts being a product.',
    ],
    size: 'small',
  },
  {
    slug: 'exam-manager',
    title: 'Exam Manager',
    client: 'Coursework',
    category: 'Java desktop app',
    year: '2026',
    cover: '/images/exam.webp',
    gallery: ['/images/exam-1.webp', '/images/exam-2.webp'],
    tint: '#dbe0f5',
    summary: 'A desktop quiz system with randomized questions pulled from a database, automated grading and a Java Swing interface.',
    role: ['Java', 'Swing UI', 'JDBC', 'Database design'],
    deliverables: ['Java Swing', 'JDBC', 'Relational schema', 'Automated grading'],
    body: [
      'A quiz application built in Java: the interface in Swing, the questions and answers in a relational database, and the two connected through JDBC.',
      'Questions are drawn at random from the database, so no two attempts look the same, and grading is automatic once the attempt is submitted. Building it meant thinking about the schema first and the screens second, which turned out to be the right order.',
      'It is the project where object-oriented design, database connectivity and a real user interface had to agree with each other instead of living in separate exercises.',
    ],
    size: 'small',
  },
  {
    slug: 'student-records',
    title: 'Student Management System',
    client: 'Coursework',
    category: 'Database application',
    year: '2025',
    cover: '/images/records.webp',
    gallery: ['/images/records-1.webp', '/images/records-2.webp'],
    tint: '#d9e6dc',
    summary: 'Full CRUD over a relational student database, with a JTable that stays in sync with every change.',
    role: ['Java', 'SQL', 'JDBC', 'JTable'],
    deliverables: ['Java', 'JDBC', 'CRUD operations', 'Relational schema'],
    body: [
      'A management application for student records: create, read, update and delete on top of a relational database, with every change reflected immediately in the table on screen.',
      'The work was mostly in the seams. Keeping the JTable synchronized with the underlying data, writing the SQL so that a delete does not orphan a record, and handling the exceptions that arrive when the database says no.',
      'It is a plain, useful kind of software: the sort of admin tool every school runs on, built once by hand so the mechanics are not a mystery.',
    ],
    size: 'small',
  },
  {
    slug: 'astra-orbital',
    title: 'ASTRA Orbital',
    client: 'Self-initiated',
    category: 'Python app',
    year: '2026',
    cover: '/images/astra.webp',
    gallery: ['/images/astra-1.webp', '/images/astra-2.webp'],
    tint: '#e6e3ec',
    summary:
      'A NASA-style mission console for a simulated spacewalk: live suit and body data, an AI crew-health monitor, and a saved incident report for every event.',
    role: ['Backend', 'Simulation model', 'Data store', 'Interface'],
    deliverables: ['Python standard library', 'SQLite', 'JavaScript', 'three.js', 'scikit-learn'],
    link: 'https://web-production-b2dbf973.up.railway.app',
    linkLabel: 'Visit the live site',
    repo: 'https://github.com/fnasr74/nasa-astra-orbital-eva-simulator',
    body: [
      'ASTRA Orbital is a single-file Python app that runs a live mission console for an astronaut outside a space station. It shows a 3D astronaut, real-time suit and body data, and a monitor that warns the crew before a problem becomes dangerous.',
      'The app simulates four mission events: a solar storm, a suit leak, a thermal spike and a nominal flight. It shows live telemetry for radiation dose, heart rate, suit pressure and skin temperature, and a crew-health monitor gives a health score and an alert risk for the next 30 seconds. Every reading is saved to SQLite, and each event writes an incident report.',
      'The interface is a glass mission-control layout with a header bar, data cards and a control bar, and the 3D astronaut has camera views for the full suit, the helmet, the chest panel and the wrist ring. The app needs no database server and no build step: one command starts it and opens the browser.',
      'It is the project where a backend, a data store, a simulation model, an AI feature and a designed interface had to work as one product, including the small parts: safe defaults, clear error states and a layout that fits a laptop screen.',
    ],
    size: 'small',
  },
  {
    slug: 'fitplus',
    title: 'FIT+',
    client: 'Self-initiated',
    category: 'Website',
    year: '2026',
    cover: '/images/fitplus.webp',
    gallery: [
      '/images/fitplus-hero.webp',
      '/images/fitplus-problem.webp',
      '/images/fitplus-how.webp',
      '/images/fitplus-insights.webp',
    ],
    galleryAspect: 'wide',
    tint: '#f5f3ef',
    summary:
      'A one-page site for a wearable health tracker that measures heart rate, blood oxygen and skin temperature. Built in plain HTML, CSS and JavaScript, with hand-drawn SVG artwork.',
    role: ['Design', 'Frontend', 'Logo and SVG artwork', 'Deployment'],
    deliverables: ['HTML, CSS and JavaScript', 'Hand-written SVG', 'Social preview cards', 'Vercel'],
    link: 'https://fitplus-website-seven.vercel.app/',
    linkLabel: 'Visit the live site',
    repo: 'https://github.com/fnasr74/fitplus-website',
    body: [
      'FIT+ (Flexible Integrated Tracker) is a health monitor that you wear on the upper arm. It has no screen: it measures heart rate, blood oxygen and skin temperature, sends the readings to mobile and desktop apps, and uses machine learning to point out changes that do not match the normal range of the user.',
      'I designed and built the one-page site that explains the device. It goes from the hero, with a hand-drawn SVG picture of the arm band and a small panel of live readings, through what it measures, the problem it solves, how it works in five steps and who it is for, to a dark machine-learning section and the contact links.',
      'The stack is plain HTML, CSS and JavaScript: no framework and no build step. The device drawing is hand-written SVG, and CSS gradients and animation drive the reading rings and the scroll-in effect. Python with Pillow cut the logo files and made the link-preview picture. Git and GitHub hold the code, and Vercel deploys on every push.',
      'The small parts took the most care: a skip link, real headings, focus states and alt text; motion that turns off when the reader asks for less; a menu that closes after a tap; and a custom preview picture for every shared link. The first shared link showed only the red cross of the logo, and WhatsApp kept the old picture. So I rebuilt the card from the full logo, gave it a new file name, and checked the live site: the new tags were there and the new picture loaded.',
    ],
    size: 'large',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Embedded systems',
    body: 'Arduino firmware in C/C++, heart-rate and temperature sensor integration, battery-powered design and real-time data processing on the device.',
  },
  {
    title: 'Python & data',
    body: 'Data cleaning, translation and standardisation in Google Colab. Classification rules for vehicle motor types, filtering of bad records, and clean datasets prepared for a database and for Excel reporting.',
  },
  {
    title: 'Java development',
    body: 'Object-oriented design, Swing interfaces and JDBC. Desktop applications with real database backends: randomized question banks, automated grading, CRUD screens kept in sync with their tables.',
  },
  {
    title: 'Databases & SQL',
    body: 'Relational design in MySQL, SQLite and Oracle. PL/SQL procedures, JDBC access, and the queries that connect an application to its data.',
  },
  {
    title: 'Web development',
    body: 'HTML, CSS, JavaScript and TypeScript, Next.js with Tailwind CSS, and Webflow builds with on-page SEO. From a single page to a multi-page site with a design system.',
  },
]

export const education = {
  school: 'Elsewedy University of Technology',
  degree: 'Bachelor of Computer Science',
  place: 'Egypt',
  graduation: 'Expected 2029',
  gpa: '3.3 / 4.0',
  scholarship: 'Ezz El-Arab Scholarship Program',
  languages: 'Arabic (native), English (very good)',
}

export const experience = [
  {
    period: 'Jul 2026',
    title: 'IT intern, Automation Data Integration',
    detail:
      'Ezz Elarab Automotive Group, 4 weeks · Python workflows in Google Colab cleaned and standardised vehicle data, classified REEV and hybrid records, and prepared MySQL and SQLite output',
  },
  {
    period: '2026',
    title: 'Webflow website designer',
    detail: 'Rodentevictors · website pages built in Webflow, with on-page SEO improvements',
  },
  {
    period: 'Expected 2029',
    title: 'BSc Computer Science',
    detail: 'Elsewedy University of Technology, Egypt · GPA 3.3 / 4.0 · Ezz El-Arab Scholarship Program',
  },
  {
    period: '2025 to 2026',
    title: 'Java and database projects',
    detail: 'Swing desktop applications with JDBC, MySQL and Oracle, built as coursework and kept',
  },
]

export const certifications = [
  'Ezz Elarab — Internship Certificate, Data Science (2026)',
  'Oracle Academy — Java Fundamentals',
  'Oracle Academy — Java Foundations',
  'Oracle Academy — Java Swing Design',
  'Oracle Academy — Database Design',
  'Oracle Academy — Database Foundations',
  'Oracle Academy — Database Programming with SQL',
  'Webflow 101',
  'Cisco — CCDP Design',
  'RoboCup Competition — Certificate of Completion',
]

export const softSkills = [
  'Communication',
  'Teamwork',
  'Adaptability',
  'Problem-solving',
  'Time management',
  'Attention to detail',
]
