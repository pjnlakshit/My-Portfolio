export const PROFILE = {
  name: 'Lakshit P J N',
  displayName: 'LAKSHIT P J N',
  initials: 'LPN',
  role: 'Civil Engineering Student',
  headlineTitle: 'Civil Engineering Student | Aspiring Engineer | Sustainability Enthusiast',
  tagline: 'Building Ideas. Engineering Solutions. Creating a Sustainable Future.',
  institution: 'KPR Institute of Engineering and Technology (KPRIET)',
  institutionShort: 'KPRIET',
  department: 'Civil Engineering',
  academicYear: 'First Year',
  intro:
    'I am a first-year Civil Engineering student at KPR Institute of Engineering and Technology. I am passionate about engineering, sustainable development, innovative technologies and solving real-world problems. I continuously explore new technologies, participate in hackathons and develop my technical and problem-solving skills.',
  goal:
    'My goal is to become a skilled Civil Engineer and contribute to sustainable infrastructure and innovative engineering solutions.',
  photoPath: '/profile-photo.jpg',
  resumePath: '/resume.pdf',
  email: 'pjnlakshit@gmail.com',
  phone: '+91 9360118220',
  phoneHref: '+919360118220',
  linkedin: 'https://www.linkedin.com/in/lakshit-p-j-n-014331430',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'activities', label: 'Activities' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const INTERESTS = [
  {
    id: 'civil',
    title: 'Civil Engineering',
    description: 'Core infrastructure, site systems, and practical design fundamentals.',
    icon: 'Compass',
  },
  {
    id: 'sustainable-construction',
    title: 'Sustainable Construction',
    description: 'Eco-conscious materials, resilient building practices, and lifecycle awareness.',
    icon: 'Layers',
  },
  {
    id: 'green-buildings',
    title: 'Green Buildings',
    description: 'Energy-efficient envelopes, passive cooling, and low-impact urban architecture.',
    icon: 'Building2',
  },
  {
    id: 'structural',
    title: 'Structural Engineering',
    description: 'Understanding load paths, geometry, safety, and structural integrity.',
    icon: 'Columns3',
  },
  {
    id: 'autocad',
    title: 'AutoCAD & Engineering Design',
    description: 'Precision drafting, orthographic views, and clear technical communication.',
    icon: 'PenTool',
  },
  {
    id: 'renewable-energy',
    title: 'Renewable Energy',
    description: 'Integrating clean power concepts into modern engineering systems.',
    icon: 'Sun',
  },
  {
    id: 'water-conservation',
    title: 'Water Conservation',
    description: 'Filtration, greywater reuse, and responsible water resource management.',
    icon: 'Droplets',
  },
  {
    id: 'innovative-tech',
    title: 'Innovative Technologies',
    description: 'Pairing civil foundations with simulation, sensing, and smart workflows.',
    icon: 'Cpu',
  },
];

export const EDUCATION = [
  {
    id: 'kpriet',
    institution: 'KPR Institute of Engineering and Technology (KPRIET)',
    shortName: 'KPRIET',
    degree: 'Bachelor of Engineering — Civil Engineering',
    department: 'Civil Engineering',
    level: 'First Year',
    status: 'Currently Pursuing',
    summary:
      'Building a strong foundation in civil engineering principles, engineering graphics, CAD drafting, and sustainable engineering thinking while actively participating in hackathons and environmental initiatives.',
    highlights: [
      'Civil Engineering Fundamentals',
      'Engineering Graphics & AutoCAD Design',
      'MATLAB Onramp & Simulink Exploration',
      'Hackathon & Sustainability Participation',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'smart-water',
    code: 'PRJ-01',
    title: 'Smart Water Purification and Quality Monitoring System',
    event: 'Smart India Hackathon (SIH) 2026',
    category: 'Water & Environmental Engineering',
    image: '/projects/smart-water.jpg',
    description:
      'Participated in SIH 2026 with a project focused on developing a smart water purification and quality monitoring system for rural and mining-affected areas.',
    extendedNotes:
      'Designed around accessible filtration stages combined with continuous water quality awareness to support safe drinking water availability in underserved rural and mining-affected communities. Use the media panel below to attach prototype photos, flowcharts, or schematic diagrams as development progresses.',
    focus: [
      'Water purification',
      'Water quality monitoring',
      'Sustainable water management',
      'Rural water accessibility',
    ],
    tags: ['SIH 2026', 'Water Purification', 'Quality Monitoring', 'Sustainability'],
    icon: 'Droplets',
    accent: 'teal',
  },
  {
    id: 'renewable-energy',
    code: 'PRJ-02',
    title: 'Renewable Energy Innovation',
    event: 'Fusion 2026',
    category: 'Clean Energy & Hackathon',
    image: '/projects/renewable-energy.jpg',
    description:
      'Participated in a 24-hour hackathon conducted at KPR Institute of Engineering and Technology with the theme Renewable Energy, emphasizing innovation, teamwork, and engineering problem-solving.',
    extendedNotes:
      'Developed under rapid 24-hour hackathon constraints at KPRIET, translating sustainability concepts into a practical renewable energy solution through collaborative ideation and structured problem-solving. You can add event photographs, presentation slides, or system diagrams here later.',
    focus: [
      'Renewable energy concept development',
      'Rapid 24-hour hackathon collaboration',
      'Engineering problem-solving',
      'Sustainable innovation & teamwork',
    ],
    tags: ['Fusion 2026', '24-Hour Hackathon', 'Renewable Energy', 'Teamwork'],
    icon: 'Zap',
    accent: 'blue',
  },
  {
    id: 'greywater-reuse',
    code: 'PRJ-03',
    title: 'Greywater Reuse System',
    event: 'Sustainability Initiative',
    category: 'Water Conservation & Civil Systems',
    image: '/projects/greywater-reuse.jpg',
    description:
      'A sustainability-focused project exploring the reuse of suitable household wastewater for non-potable applications.',
    extendedNotes:
      'Explores practical ways to collect, treat, and redirect suitable domestic greywater toward non-potable uses such as irrigation and flushing — reducing freshwater demand in residential buildings. Attach filtration layouts, CAD cross-sections, or field notes here anytime.',
    focus: [
      'Water conservation',
      'Wastewater management',
      'Sustainable water usage',
      'Non-potable residential reuse',
    ],
    tags: ['Water Conservation', 'Greywater', 'Wastewater', 'Green Buildings'],
    icon: 'Recycle',
    accent: 'teal',
  },
];

export const ACTIVITIES = [
  {
    id: 'sih-2026',
    tag: 'National Hackathon',
    title: 'Smart India Hackathon 2026',
    subtitle: 'Smart Water Purification & Quality Monitoring',
    description:
      'Participated in the smart water purification and quality monitoring project targeting water safety and accessibility challenges in rural and mining-affected areas.',
    icon: 'Trophy',
    theme: 'Water Systems & Innovation',
  },
  {
    id: 'fusion-2026',
    tag: '24-Hour Hackathon • KPRIET',
    title: 'Fusion 2026',
    subtitle: 'Theme: Renewable Energy',
    description:
      'Participated in a 24-hour hackathon conducted at KPR Institute of Engineering and Technology focused on Renewable Energy, strengthening teamwork and engineering problem-solving under time pressure.',
    icon: 'Zap',
    theme: 'Clean Energy & Collaboration',
  },
  {
    id: 'igen-green-day',
    tag: 'Environmental Awareness',
    title: 'IGEN Green Day',
    subtitle: 'Water Conservation Initiative',
    description:
      'Participated in environmental awareness activities focused on water conservation, reinforcing a commitment to sustainable habits and responsible engineering.',
    icon: 'Leaf',
    theme: 'Sustainability & Outreach',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Civil & Engineering Core',
    subtitle: 'Building technical foundations',
    code: 'CAT-01',
    skills: [
      {
        name: 'Civil Engineering Fundamentals',
        indicator: 'Academic Core',
        note: 'Core concepts of structures, materials, and infrastructure systems.',
        icon: 'Building2',
      },
      {
        name: 'Engineering Graphics',
        indicator: 'Core Practice',
        note: 'Orthographic projections, technical drawings, and spatial visualization.',
        icon: 'Ruler',
      },
      {
        name: 'Engineering Design',
        indicator: 'Core Practice',
        note: 'Translating real-world constraints into structured design solutions.',
        icon: 'DraftingCompass',
      },
      {
        name: 'Sustainable Engineering',
        indicator: 'Focus Area',
        note: 'Integrating water conservation, green building, and low-impact principles.',
        icon: 'Leaf',
      },
    ],
  },
  {
    title: 'Digital Tools & Simulation',
    subtitle: 'CAD drafting & computational learning',
    code: 'CAT-02',
    skills: [
      {
        name: 'AutoCAD',
        indicator: 'Certified User',
        note: 'Autodesk AutoCAD Certified User badge for precision 2D drafting.',
        icon: 'PenTool',
      },
      {
        name: 'MATLAB Onramp',
        indicator: 'Completed',
        note: 'Hands-on computational fundamentals using MATLAB workflows.',
        icon: 'Terminal',
      },
      {
        name: 'MATLAB Simulink',
        indicator: 'Learning Track',
        note: 'Block-diagram modeling and simulation exploration for engineering systems.',
        icon: 'Workflow',
      },
    ],
  },
  {
    title: 'Professional & Collaborative',
    subtitle: 'Working effectively on engineering teams',
    code: 'CAT-03',
    skills: [
      {
        name: 'Problem Solving',
        indicator: 'Hackathon Applied',
        note: 'Approaching open-ended challenges logically and iteratively.',
        icon: 'Lightbulb',
      },
      {
        name: 'Teamwork',
        indicator: 'Collaborative',
        note: 'Contributing reliably across 24-hour and team hackathon environments.',
        icon: 'Users',
      },
      {
        name: 'Communication',
        indicator: 'Core Strength',
        note: 'Presenting technical ideas clearly to peers and project stakeholders.',
        icon: 'MessageSquare',
      },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'autocad-certified',
    title: 'Autodesk AutoCAD Certified User Badge',
    issuer: 'Autodesk',
    category: 'CAD Certification Badge',
    description:
      'Earned the Autodesk AutoCAD Certified User badge, validating practical 2D drafting and computer-aided design fundamentals.',
    badgeLabel: 'CERTIFIED USER',
    icon: 'BadgeCheck',
    highlight: true,
    imageHint: 'public/certificates/autocad-badge.png',
  },
  {
    id: 'matlab-onramp',
    title: 'MATLAB Onramp',
    issuer: 'MathWorks',
    category: 'Technical Learning',
    description:
      'Completed MATLAB Onramp, establishing core proficiency in interactive computing, scripting, arrays, and engineering visualization.',
    badgeLabel: 'COMPLETED',
    icon: 'Award',
    highlight: false,
    imageHint: 'public/certificates/matlab-onramp.png',
  },
  {
    id: 'matlab-simulink',
    title: 'MATLAB Simulink',
    issuer: 'MathWorks',
    category: 'Simulation Learning',
    description:
      'MATLAB Simulink learning and certification details focused on block-diagram modeling and dynamic system simulation. Certificate upload slot ready.',
    badgeLabel: 'LEARNING & CERT',
    icon: 'Cpu',
    highlight: false,
    imageHint: 'public/certificates/matlab-simulink.png',
  },
  {
    id: 'hands-only-cpr',
    title: 'Hands-Only CPR',
    issuer: 'American Heart Association • via Ganga Medical Center and Hospital',
    category: 'Life-Safety Training',
    description:
      'Completed Hands-Only CPR training conducted by the American Heart Association through Ganga Medical Center and Hospital.',
    badgeLabel: 'TRAINING',
    icon: 'HeartPulse',
    highlight: false,
    imageHint: 'public/certificates/hands-only-cpr.png',
  },
];
