export interface DomainItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export interface SkillGroup {
  id: 'healthcare' | 'development' | 'tools' | 'professional';
  label: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  details: string[];
  features: string[];
  technologies: string[];
  imageUrl?: string;
  imageAlt?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface CredentialGroup {
  id: 'education' | 'experience' | 'training' | 'achievements';
  label: string;
  entries: {
    category: string;
    items: string[];
  }[];
}

export const PROFILE = {
  name: 'Iyanda Yusroh Opeyemi',
  tagline: 'Nursing Meets Technology',
  roles: [
    'Nursing Student',
    'Mobile App Developer',
    'UI/UX Designer',
    'Public Health',
  ],
  heroSummary:
    'Bridging clinical care and mobile engineering to build accessible, human-centered digital health and community solutions.',
  location: 'Bauchi, Nigeria',
  locationUrl: 'https://www.google.com/maps/search/?api=1&query=Bauchi,+Nigeria',
  email: 'yusrohiyanda@gmail.com',
  linkedinHandle: 'Yusroh Iyanda',
  linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Yusroh%20Iyanda',
  githubHandle: 'yusrohiyanda',
  githubUrl: 'https://github.com/yusrohiyanda',
  preferredContacts: ['Email', 'WhatsApp', 'Portfolio Contact Form'],
  availabilityNote: 'Available for professional inquiries and collaboration opportunities.',
  developmentLevel:
    'Intermediate developer — working independently on mobile and design projects while continuously advancing clinical and engineering skills.',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Clinical Path',
    value: 'ND Public Health · Nursing',
  },
  {
    label: 'Engineering',
    value: 'React Native · Expo · Kotlin',
  },
  {
    label: 'Craft',
    value: 'UI/UX & Digital Health',
  },
  {
    label: 'Availability',
    value: 'Open to Collaborate',
  },
];

export const ABOUT_PARAGRAPHS = [
  'My journey began with an interest in healthcare and a desire to help people. I hold a National Diploma in Public Health and am currently pursuing my nursing education.',
  'Alongside my healthcare education, I have developed an interest in technology, particularly mobile app development and UI/UX design. I enjoy exploring how digital tools can make information more accessible, improve user experiences, and support healthcare and community needs.',
  'I believe in continuous learning, professional integrity, compassion, creativity, and collaboration. My philosophy is to keep learning, improving, and using my knowledge responsibly to make a positive contribution.',
];

export const CORE_VALUES = [
  'Continuous Learning',
  'Professional Integrity',
  'Compassion',
  'Creativity',
  'Collaboration',
];

export const DOMAINS: DomainItem[] = [
  {
    id: 'nursing',
    index: '01',
    title: 'Nursing and Healthcare',
    summary:
      'Developing nursing knowledge and understanding patient care, with a focus on compassion, responsibility, and professionalism.',
    focusAreas: ['Patient Care Understanding', 'Clinical Responsibility', 'Compassionate Practice'],
  },
  {
    id: 'mobile',
    index: '02',
    title: 'Mobile App Development',
    summary:
      'Exploring and building mobile applications that provide useful, user-friendly experiences and address real-world problems.',
    focusAreas: ['Cross-Platform Interfaces', 'React Native & Expo', 'Practical Problem-Solving'],
  },
  {
    id: 'uiux',
    index: '03',
    title: 'UI/UX Design',
    summary:
      'Designing user interfaces and considering usability, accessibility, and the needs of people who use digital products.',
    focusAreas: ['Usability & Accessibility', 'Human-Centered Flows', 'Clear Information Hierarchy'],
  },
  {
    id: 'public-health',
    index: '04',
    title: 'Public Health Promotion',
    summary:
      'Using health education and digital tools to support public health awareness and community wellbeing.',
    focusAreas: ['Health Education', 'Community Wellbeing', 'Awareness Initiatives'],
  },
  {
    id: 'ai-tech',
    index: '05',
    title: 'AI and Technology',
    summary:
      'Exploring responsible AI-assisted development and technology-supported approaches to healthcare and other practical challenges.',
    focusAreas: ['Responsible AI Adoption', 'Workflow Augmentation', 'Healthcare Innovation'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'healthcare',
    label: 'Healthcare and Public Health',
    items: [
      'Nursing and patient care knowledge',
      'Public health promotion',
      'Health education',
      'Healthcare problem-solving',
    ],
  },
  {
    id: 'development',
    label: 'Design and Development',
    items: [
      'UI/UX design',
      'Mobile app development',
      'React Native',
      'Expo',
      'Node.js',
      'Java',
      'Kotlin',
    ],
  },
  {
    id: 'tools',
    label: 'Tools and Platforms',
    items: [
      'Git and GitHub',
      'Visual Studio Code',
      'Convex',
      'AI development tools',
      'Microsoft Office',
    ],
  },
  {
    id: 'professional',
    label: 'Professional Skills',
    items: [
      'Problem-solving',
      'Communication',
      'Team collaboration',
      'Creativity',
      'Responsible use of AI',
      'Continuous learning',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'xpressit',
    index: '01',
    title: 'XPRESSIT',
    subtitle: 'Anonymous Experience-Sharing App',
    role: 'Frontend Developer and UI/UX Designer',
    summary:
      'An anonymous experience-sharing application concept designed to give people a safe, accessible space to express and share their lived experiences.',
    details: [
      'Designed and built frontend flows centered on approachable readability, emotional clarity, and frictionless sharing.',
      'Structured the core experience around both written storytelling and voice expression so users can communicate in the format most natural to them.',
    ],
    features: [
      'Text and voice experience posts',
      'Chronological home feed',
      'Media evidence attachments',
      'Dynamic interface theme',
    ],
    technologies: ['React Native', 'Expo', 'Node.js', 'GitHub', 'AI development tools'],
    imageUrl: '/src/assets/images/project_xpressit_ui_1795967641553.jpg',
    imageAlt: 'XPRESSIT mobile experience-sharing app interface preview on a smartphone',
    liveUrl: 'https://xpressit.vercel.app',
    featured: true,
  },
  {
    id: 'tutor-app',
    index: '02',
    title: 'Educational Video Tutor App',
    subtitle: 'Tutor-Side Learning Management Concept',
    role: 'Tutor-Side App Developer',
    summary:
      'An educational content application focused on helping tutors create, organize, and manage video-based learning materials for students.',
    details: [
      'Developed the tutor-facing workflow for publishing structured educational modules backed by real-time cloud data patterns.',
      'Prioritized clarity for educators uploading video lessons and tracking learner engagement across comments and likes.',
    ],
    features: [
      'Course & lesson creation with title, description, author, and creation date',
      'Video URL publishing and playback integration',
      'Student engagement tracking via likes and comments',
    ],
    technologies: ['Convex', 'Mobile app development tools'],
    imageUrl: '/src/assets/images/project_tutor_app_1795967642156.jpg',
    imageAlt: 'Educational Video Tutor App interface displayed across tablet and mobile screens',
    liveUrl: 'https://steminist-chi.vercel.app/',
    featured: true,
  },
  {
    id: 'healthease',
    index: '03',
    title: 'HealthEase',
    subtitle: 'Doctor Appointment Booking App',
    role: 'Mobile App Developer & UI/UX Designer',
    summary:
      'A healthcare scheduling application designed to help patients conveniently browse availability and book appointments to see a doctor directly from their mobile device.',
    details: [
      'Built around reducing friction between patients and medical care by turning appointment scheduling into a clear, step-by-step mobile workflow.',
      'Combines healthcare domain insight with accessible UI design so patients can select suitable consultation times with confidence.',
    ],
    features: [
      'Patient-friendly doctor appointment booking flow',
      'Clear date and available time slot selection',
      'Accessible healthcare interface focused on patient clarity',
    ],
    technologies: ['Mobile app development', 'UI/UX Design', 'Healthcare Problem-Solving'],
    imageUrl: '/src/assets/images/project_healthease_ui_1795968077009.jpg',
    imageAlt: 'HealthEase mobile doctor appointment booking interface preview',
    featured: true,
  },
  {
    id: 'safeher',
    index: '04',
    title: 'SafeHer',
    subtitle: 'One-Tap Emergency Contact Alert App',
    role: 'Mobile App Developer & UI/UX Designer',
    summary:
      'A personal safety application built for urgent moments—allowing users in danger to tap a single button to immediately send an alert message to their emergency contact.',
    details: [
      'Engineered with speed and high-contrast clarity at its core so someone under stress can trigger an alert without navigating complex menus.',
      'Focuses on dependable emergency contact notification flows to support personal security and rapid community response.',
    ],
    features: [
      'Single-tap emergency distress trigger',
      'Automated alert message dispatch to designated emergency contacts',
      'High-visibility interface designed for urgent situations',
    ],
    technologies: ['Mobile app development', 'UI/UX Design', 'Safety-Focused Design'],
    imageUrl: '/src/assets/images/project_safeher_ui_1795968077318.jpg',
    imageAlt: 'SafeHer personal emergency alert mobile app interface preview',
    featured: true,
  },
  {
    id: 'additional-projects',
    index: '05',
    title: 'Additional Software & Design Projects',
    subtitle: 'Practical Problem-Solving Explorations',
    role: 'Developer & UI/UX Designer',
    summary:
      'Ongoing software prototypes and interface concepts exploring how thoughtful digital design can address everyday community, educational, and healthcare challenges.',
    details: [
      'Iterating on mobile-first interfaces that lower barriers to essential information and support community-level usability.',
      'Applying UI/UX principles alongside React Native, Java, Kotlin, and responsible AI workflows to build independent projects.',
    ],
    features: [
      'User-centered interface prototypes',
      'Healthcare & educational utility concepts',
      'Continuous skill-building experiments',
    ],
    technologies: ['UI/UX Design', 'React Native', 'Java', 'Kotlin'],
    featured: false,
  },
];

export const CREDENTIAL_GROUPS: CredentialGroup[] = [
  {
    id: 'education',
    label: 'Education & Training',
    entries: [
      {
        category: 'Academic Background',
        items: [
          'National Diploma in Public Health',
          'Currently pursuing nursing education',
        ],
      },
      {
        category: 'Training and Development',
        items: [
          'Public health training',
          'Software development course',
          'Building practical projects to improve technical and design skills',
        ],
      },
    ],
  },
  {
    id: 'experience',
    label: 'Experience & Leadership',
    entries: [
      {
        category: 'Experience and Activities',
        items: [
          'Volunteering',
          'UI/UX design',
          'Mobile app development',
          'Team and leadership activities',
          'Designing apps and software projects',
        ],
      },
      {
        category: 'Leadership and Community Contribution',
        items: [
          'Community health promotion',
          'Leadership in school and group activities',
          'Supporting and teaching others',
        ],
      },
    ],
  },
  {
    id: 'achievements',
    label: 'Achievements & Milestones',
    entries: [
      {
        category: 'Achievements',
        items: [
          'Created a UI/UX design project',
          'Completed an app and software project',
          'Completed public health training',
        ],
      },
      {
        category: 'Personal and Professional Milestones',
        items: [
          'Beginning nursing education',
          'Earning a National Diploma in Public Health',
          'Combining healthcare with technology',
          'Learning mobile app development and building independent projects',
        ],
      },
    ],
  },
];

export const RESEARCH_INTERESTS = [
  'UI/UX for healthcare applications',
  'Health education',
  'Public health promotion',
  'Nursing and patient care',
  'Healthcare technology',
];

export const INNOVATION_INTERESTS = [
  'Digital healthcare solutions',
  'Mobile apps for health services',
  'AI-supported tools',
  'Health awareness platforms',
  'User-friendly healthcare interfaces',
  'Technology for community health',
];

export const SERVICES = [
  'Mobile app development',
  'UI/UX design',
  'Healthcare app ideas and solutions',
  'Public health promotion',
  'Health education content',
  'Responsible AI-assisted development',
];

export const COLLABORATION_INTERESTS = [
  'Mobile apps and software projects',
  'User interface design',
  'Healthcare and public health projects',
  'Educational projects',
  'Community health initiatives',
  'Research and innovation',
  'Mentoring and shared learning',
];

export const WORKING_STYLES = [
  'Internships',
  'Freelance projects',
  'Volunteering',
  'Learning opportunities',
  'Selected collaborations',
];

export const COLLABORATOR_AUDIENCE = [
  'Individuals & startups',
  'Healthcare professionals & public health organizations',
  'Schools & community organizations',
  'Developers, designers & general audience',
];

export const CLOSING_STATEMENT = {
  lead: 'I am a healthcare and technology enthusiast who believes that learning, creativity, and compassion can work together to improve lives.',
  goal: 'My goal is to continue growing in nursing, public health, mobile app development, and UI/UX design while creating practical, accessible, and meaningful solutions.',
  motto: 'Nursing meets technology — creating opportunities to help people and improve lives.',
};
