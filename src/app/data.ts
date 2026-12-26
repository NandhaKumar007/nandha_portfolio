// All portfolio content lives here. To add a project, add one entry to PROJECTS
// and one entry with the same id to CASES.

export interface Project {
  id: string;
  name: string;
  summary: string;
  color: string;
  size: 'half' | 'small' | 'wide';
  filters: string[]; // 'pay' | 'live' | 'tool'
  tags: string[];
}

export type CaseStudy = [
  name: string, meta: string, overview: string,
  flow: string[], did: string[], uses: string[],
];

export const PROFILE = {
  name: 'Nandha Kumar V',
  email: 'nandhakumarvfsd@gmail.com',
  phone: '+91 63812 93251',
  whatsapp: '916381293251',
  linkedin: 'https://linkedin.com/in/nandha-kumar-v-9bb875232',
};

export const STATS = [
  { value: 4, suffix: '+', label: 'Years of full-stack experience' },
  { value: 15, suffix: '+', label: "Projects I've worked on" },
  { value: 40, suffix: '%', label: 'Faster database queries after optimisation' },
  { value: 30, suffix: '%', label: 'Faster page loads in Angular apps' },
];

export const PROJECTS: Project[] = [
  { id: 'rcm', name: 'RCM Hire', summary: 'A job portal with a public website and dedicated employer, candidate, and admin areas. Employers can purchase credits to post jobs and view candidate profiles.', color: 'var(--blue)', size: 'half', filters: ['pay', 'live'], tags: ['Angular', 'Node.js', 'MySQL', 'Razorpay', 'AWS', 'Firebase'] },
  { id: 'sherif', name: 'Sherif Moves', summary: 'A dance-class platform for online, in-person, and recorded sessions, with five dedicated portals.', color: 'var(--coral)', size: 'half', filters: ['pay', 'live'], tags: ['Node.js', 'MySQL', 'Agora', 'Socket.io', 'Razorpay', 'AWS S3'] },
  { id: 'store', name: 'YourStore', summary: 'An e-commerce platform with real-time data updates.', color: 'var(--mint)', size: 'small', filters: ['live'], tags: ['Angular', 'MongoDB', 'SSE', 'Socket.io'] },
  { id: 'starda', name: 'Star-DA', summary: 'An image tool for compressing, resizing, rotating, and converting PNG, JPEG, and WebP files.', color: 'var(--coral)', size: 'small', filters: ['tool'], tags: ['Angular', 'Node.js', 'Sharp'] },
  { id: 'banner', name: 'Banner Maker', summary: 'A branding tool for creating banners from editable templates.', color: 'var(--blue)', size: 'small', filters: ['tool'], tags: ['Angular', 'Sharp', 'ColorThief'] },
  { id: 'flycard', name: 'Fly Card', summary: 'A digital business card app I built independently, from front end to back end.', color: 'var(--mint)', size: 'wide', filters: ['tool'], tags: ['Angular', 'Node.js', 'MongoDB', 'SendGrid'] },
];

export const CASES: Record<string, CaseStudy> = {
  rcm: [
    'RCM Hire',
    'Job portal · Mar 2025 – May 2026 · Kartoffel Technologies',
    'A job portal with a public website and dedicated employer, candidate, and admin areas. Employers can purchase credits to post jobs and view candidate profiles.',
    ['Angular', 'Node.js and Express', 'MySQL'],
    [
      'Designed and built the backend for all portal areas',
      'Implemented credit packages for job posts and candidate-profile access',
      'Supported applications with and without assessments',
      'Built an admin panel for activity monitoring and push notifications',
    ],
    [
      'Razorpay for purchases',
      'AWS SNS for OTPs and Nodemailer for email',
      'Firebase for in-app chat and AWS S3 for documents',
      'Cron jobs for automated notifications',
    ],
  ],
  sherif: [
    'Sherif Moves',
    'Dance-class platform · Mar 2025 – May 2026 · Kartoffel Technologies',
    'A platform for online, in-person, and recorded dance classes, with a website and dedicated tutor, student, admin, and branch-admin portals.',
    ['Five portals', 'Node.js and Express', 'MySQL'],
    [
      'Designed and built the backend for all five portals',
      "Created sessions and assigned tutors based on each batch's start and end dates",
      'Tracked attendance automatically based on session duration',
      'Disconnected students when the tutor ended a class',
    ],
    [
      'Agora for live video and Socket.io for session events',
      'AWS S3 for recorded sessions',
      'Razorpay for subscriptions, instant payments, and QR-code payments',
      'Cron jobs to reduce no-shows',
    ],
  ],
  store: [
    'YourStore',
    'E-commerce · Jun 2024 – Dec 2024 · Estore Mastery Systems',
    'An e-commerce platform with real-time data updates.',
    ['Angular', 'Node.js and Express', 'MongoDB'],
    [
      'Built core front-end features with Angular Material',
      'Designed MongoDB data structures for CRUD operations',
      'Integrated REST APIs',
      'Added authentication and validation to protect user data',
    ],
    ['Server-Sent Events and Socket.io for live updates'],
  ],
  starda: [
    'Star-DA',
    'Image processing · Feb 2023 – Aug 2023 · Estore Mastery Systems',
    'An image-processing app for compressing, resizing, rotating, and converting PNG, JPEG, and WebP files.',
    ['Angular', 'Node.js and Express', 'Sharp'],
    [
      'Built the app with Angular and Node.js',
      'Processed images server-side with Sharp',
    ],
    ['Sharp for image processing'],
  ],
  banner: [
    'Banner Maker',
    'Branding tool · Aug 2022 – Feb 2023 · Estore Mastery Systems',
    'A tool for creating branded banners from customisable templates.',
    ['Angular', 'Node.js', 'Sharp'],
    [
      'Created templates with configurable fonts, colours, and layouts',
      'Added support for layered product images',
      'Extracted theme colours from images',
    ],
    ['Sharp for image processing', 'ColorThief for colour extraction'],
  ],
  flycard: [
    'Fly Card',
    'Digital business card · Feb 2022 – Jul 2022 · Estore Mastery Systems',
    'A complete digital business card app, built independently from front end to back end.',
    ['Angular', 'Node.js and Express', 'MongoDB'],
    [
      'Generated and scanned QR codes',
      'Added PDF, VCF, and PNG downloads',
      'Enabled card sharing by SMS and email',
    ],
    ['SendGrid for sharing'],
  ],
};

export const SKILL_ROWS = [
  { direction: 1, color: 'var(--blue)', skills: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'Angular Material', 'HTML5', 'CSS3', 'Bootstrap'] },
  { direction: -1, color: 'var(--coral)', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'MySQL', 'MongoDB', 'Mongoose', 'Socket.io', 'Server-Sent Events', 'Cron jobs'] },
  { direction: 1, color: 'var(--mint)', skills: ['Razorpay', 'AWS S3', 'AWS SNS', 'Firebase', 'Agora', 'SendGrid', 'Nodemailer', 'DHL Shipping', 'Google Merchant Center', 'Gallabox', 'Git', 'Postman', 'Sharp'] },
];

export const SKILL_GROUPS = [
  { title: 'Front-end', items: 'Angular 16 and 18, TypeScript, JavaScript, RxJS, Angular Material, HTML5, CSS3, Bootstrap' },
  { title: 'Back-end', items: 'Node.js, Express.js, REST APIs, JWT, middleware, MVC' },
  { title: 'Databases', items: 'MySQL, MongoDB, Mongoose, indexing, query optimisation' },
  { title: 'Cloud and real-time', items: 'AWS S3, AWS SNS, Firebase, Socket.io, Server-Sent Events, Agora' },
  { title: 'Integrations', items: 'Razorpay, DHL, Google Merchant Center, Gallabox, SendGrid, Nodemailer' },
  { title: 'Tools', items: 'Git, GitHub, Postman, cron jobs, Sharp, ColorThief, Agile, Scrum' },
];
