/**
 * Portfolio — Mohsin Ali | Single source of truth for all content.
 * Content from CV + LinkedIn: linkedin.com/in/rana-mohsin-technical-consultant-84283227a
 */

export const portfolio = {
  personal: {
    name: 'Mohsin Ali',
    title: 'Technical Consultant — Business Central',
    tagline:
      'AL development, payroll, workflows, POS integrations, and Dynamics AX 2012 experience — building ERP solutions that run real businesses.',
    image: '/assets/avatar.png',
    resumeUrl: '#',
    github: '',
    linkedin: 'https://www.linkedin.com/in/rana-mohsin-technical-consultant-84283227a/',
    twitter: '',
  },

  about: {
    heading: 'About Me',
    body: `Motivated and detail-oriented Software Developer with hands-on experience in Microsoft Dynamics AX 2012 and Microsoft Dynamics 365 Business Central. Seeking a challenging role in a progressive organization that values teamwork and collaboration, where I can contribute my technical skills while continuing professional growth.

Currently a Technical Consultant at TMR Consult, focused on AL development, system customization, report development, workflow automation, API integrations, and ZATCA — including Payroll, Workflow & Approval Management, and Point of Sale (POS) system integration.`,
  },

  experience: [
    {
      company: 'TMR Consult',
      role: 'Technical Consultant — Business Central',
      location: 'Lahore, Pakistan',
      period: 'Dec 2025 – Present',
      website: 'https://www.linkedin.com/company/tmr-consulting-pvt.-limited',
      logo: '/assets/tmr-logo.png',
      points: [
        'Experienced Microsoft Dynamics 365 Business Central Developer delivering customized ERP solutions.',
        'Developed business applications including Payroll Management, Workflow & Approval Management, and Point of Sale (POS) System Integration.',
        'Built a complete Payroll module covering processing, withholding tax, journals, and reporting.',
        'Skilled in AL development, system customization, report development, workflow automation, and API integrations.',
        'Experienced in ZATCA integration for compliance-ready Business Central solutions.',
      ],
    },
    {
      company: 'PointofIT',
      role: 'Microsoft Dynamics 365 Business Central Developer',
      location: 'Lahore, Pakistan',
      period: 'Feb 2024 – Dec 2025',
      website: 'https://www.linkedin.com/company/pointofit',
      logo: '/assets/pointofit-logo.svg',
      points: [
        'Hands-on expertise in Business Central system customization, sales and purchase processes, and payroll.',
        'Developed and customized reports, including dynamic reporting layouts.',
        'Implemented workflows to improve business efficiency and day-to-day operations.',
        'Actively involved in Business Central customization and reporting to support daily business operations.',
      ],
    },
    {
      company: 'Khalis Group of Companies (Tahir Omer Industries Limited)',
      role: 'ERP — Microsoft Dynamics AX 2012',
      location: 'Lahore, Pakistan',
      period: 'Jan 2023 – Jan 2024',
      website: '#',
      logo: '/assets/khalis-logo.svg',
      points: [
        'Worked with master data management and daily record updates in Microsoft Dynamics AX.',
        'Handled data entry for sales orders, purchase orders, and stock adjustments.',
        'Supported basic reporting, data accuracy, and Excel/Word-based record keeping for smooth system operations.',
        'Developed a Sales, Purchase, and Inventory Management desktop application using C++, SQL, and RDLC Reports.',
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science (BSCS)',
      school: 'Riphah International University',
      location: 'CGPA 3.08 · Pakistan',
      year: 'BSCS',
      link: 'https://riphah.edu.pk/',
      logo: '/assets/riphah-logo.png',
    },
  ],

  skills: [
    'AL (Business Central)',
    'Dynamics 365 Business Central',
    'POS (.NET 8)',
    'X++',
    'SQL',
    'SSRS Reports',
    'Dynamics AX 2012',
    'C++',
    'OOP',
    'C# (Intermediate)',
    'RDLC Reports',
    'Workflow Automation',
    'API Integrations',
    'ZATCA',
  ],

  skillsByCategory: {
    'Business Central': [
      'AL Language',
      'Dynamics 365 Business Central',
      'System Customization',
      'Report Development',
      'Workflow & Approvals',
      'API Integrations',
      'ZATCA Integration',
      'Payroll Modules',
    ],
    'Dynamics AX & Data': [
      'Microsoft Dynamics AX 2012',
      'X++',
      'SQL',
      'SSRS Reports',
      'Master Data Management',
    ],
    Development: [
      'C++',
      'C# (Intermediate)',
      'OOP',
      'POS (.NET 8)',
      'RDLC Reports',
      'PHP / HTML / JS / Bootstrap',
    ],
    Languages: ['English', 'Urdu'],
  },

  featured: {
    eyebrow: 'Featured case study',
    title: 'Payroll Module for Business Central',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&h=800&fit=crop',
    url: 'business-central / payroll',
    steps: [
      {
        label: 'Problem',
        heading: 'Payroll needed to live inside BC.',
        body: 'Clients needed end-to-end payroll processing — tax, journals, and reporting — without bolting on disconnected tools outside Business Central.',
      },
      {
        label: 'Approach',
        heading: 'AL module, built end to end.',
        body: 'Designed and developed a complete Payroll Management solution covering processing, withholding tax, journals, and reporting as a Business Central extension.',
      },
      {
        label: 'Result',
        heading: 'One ERP. Cleaner payroll ops.',
        body: 'Unified payroll inside BC with automation-ready workflows — fewer handoffs, clearer reports, and a foundation teams can extend.',
      },
    ],
  },

  projects: [
    {
      title: 'Payroll Management Module',
      description:
        'Complete Payroll module for Business Central — processing, withholding tax, journals, and reporting tailored to operational and compliance needs.',
      image:
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
      tags: ['AL', 'Payroll', 'Business Central', 'Reports'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'Workflow & Approval Management',
      description:
        'Business Central workflows and approval automation to streamline document processes and improve operational efficiency.',
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop',
      tags: ['Workflows', 'Approvals', 'AL', 'Business Central'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'POS System Integration',
      description:
        'Point of Sale system integration with Business Central using .NET 8 — bridging retail operations with ERP data and processes.',
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
      tags: ['POS', '.NET 8', 'API', 'Business Central'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'ZATCA Integration',
      description:
        'ZATCA compliance integration for Business Central — connecting ERP document flows with e-invoicing requirements.',
      image:
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop',
      tags: ['ZATCA', 'API', 'Business Central', 'Compliance'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'Sales, Purchase & Inventory App',
      description:
        'Desktop application for sales, purchase, and inventory management using C++, SQL, and RDLC Reports with integrated data entry and reporting.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
      tags: ['C++', 'SQL', 'RDLC', 'Desktop'],
      category: 'dev',
      link: '#',
      github: '#',
    },
    {
      title: 'E-commerce Website',
      description:
        'University project — dynamic e-commerce platform for selling products, built with PHP, HTML, JavaScript, Bootstrap, and CSS.',
      image:
        'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=800&h=500&fit=crop',
      tags: ['PHP', 'JavaScript', 'Bootstrap', 'CSS'],
      category: 'dev',
      link: '#',
      github: '#',
    },
  ],

  contact: {
    heading: 'Get In Touch',
    subtext:
      'Open to Business Central technical roles and collaborations. Feel free to reach out.',
    email: 'ranamohsanali3@gmail.com',
    phone: '+92 303 2720768',
    location: 'Johar Town, Lahore, Pakistan',
    linkedin: 'https://www.linkedin.com/in/rana-mohsin-technical-consultant-84283227a/',
  },

  nav: [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ],

  footer: {
    text: '© {year} Mohsin Ali. All rights reserved.',
    showCredits: false,
  },
};

export default portfolio;
