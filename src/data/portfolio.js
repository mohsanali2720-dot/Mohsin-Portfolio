/**
 * Portfolio — Rana Mohsin (Technical Consultant)
 * Single source of truth for homepage content.
 */

import { asset } from '../lib/asset';

export const portfolio = {
  personal: {
    name: 'Rana Mohsin',
    displayName: 'Rana Mohsin (Technical Consultant)',
    shortBrand: 'Rana Mohsin',
    title: 'Technical Consultant — Dynamics 365 Business Central',
    roleLabel: 'Technical Consultant',
    yearsLabel: '5+ Years Experience',
    location: 'Islamabad, Pakistan',
    tagline:
      'Five years building ERP, Point of Sale, .NET integrations, Power BI reporting, Chart of Accounts, mobile POS, and custom CRM workflows that keep real businesses running.',
    image: asset('assets/avatar.png'),
    resumeUrl: '#',
    github: 'https://github.com/mohsanali2720-dot/Mohsin-Portfolio',
    linkedin: 'https://www.linkedin.com/in/rana-mohsin-technical-consultant-84283227a/',
    twitter: '',
  },

  certifications: [
    {
      name: 'Power BI Data Analyst Associate',
      issuer: 'Microsoft',
      issued: 'Jul 2026',
      expires: 'Aug 2027',
      credentialId: '3D5BE12CB2CE3CCE',
    },
    {
      name: 'Dynamics 365 Business Central Developer Associate',
      issuer: 'Microsoft',
      issued: 'Jun 2026',
      expires: 'Jul 2027',
      credentialId: 'FB8B9A20287DE8A1',
    },
  ],

  about: {
    heading: 'About Me',
    body: `I am Rana Mohsin, a Technical Consultant and Business Central developer with over five years of hands-on delivery across Microsoft Dynamics AX 2012, Dynamics 365 Business Central, Point of Sale platforms, custom .NET software, Power BI reporting, Chart of Accounts design, mobile application integration, and ERP–CRM integrations.

My work spans AL extensions, payroll engines, workflow and approval automation, ZATCA-ready document flows, wholesale operations, and mobile POS connectivity into Business Central. I design posting setups, subledgers, and General Ledger structures so operational transactions land cleanly in finance.

I ship production SaaS POS dashboards, cashier checkout experiences, mobile selling apps, inventory and purchase modules, and executive analytics that leadership teams actually use. The focus is always the same: reliable ERP customization, clean integrations, and reporting that turns daily transactions into clear decisions.`,
  },

  experience: [
    {
      company: 'TMR Consult',
      role: 'Technical Consultant — Business Central',
      location: 'Islamabad, Pakistan',
      period: 'Dec 2025 – Present',
      website: 'https://www.linkedin.com/company/tmr-consulting-pvt.-limited',
      logo: asset('assets/tmr-logo.png'),
      points: [
        'Lead AL development and Business Central customization for payroll, workflows, POS integration, and compliance-ready finance processes.',
        'Delivered a complete Payroll Management module covering processing, withholding tax, payment journals, and payroll reporting inside Business Central.',
        'Built Workflow & Approval Management to automate document routing, reduce manual handoffs, and enforce controlled posting paths.',
        'Integrated Point of Sale (.NET 8) with Business Central so retail sales, returns, tenders, and inventory updates sync into ERP in near real time.',
        'Implemented ZATCA-oriented document and API flows for e-invoicing readiness and compliant outbound posting.',
        'Designed report layouts, journals, and operational dashboards that finance and operations teams use for daily control.',
        'Configured API integrations between POS, mobile channels, and Business Central masters for customers, items, and pricing.',
        'Strengthened Chart of Accounts usage, dimensions, and posting setups so sales, purchase, and inventory post correctly into the General Ledger.',
        'Supported wholesale and multi-branch scenarios with register control, business-day closing, and branch-level inventory visibility.',
        'Partnered with functional stakeholders to translate business rules into AL extensions that stay maintainable and upgrade-safe.',
        'Produced Power BI–ready datasets and operational KPIs for sales mix, margins, and store pulse reporting.',
        'Owned end-to-end delivery from requirement workshops through UAT, go-live support, and post-live stabilization.',
      ],
    },
    {
      company: 'PointofIT',
      role: 'Microsoft Dynamics 365 Business Central Developer',
      location: 'Islamabad, Pakistan',
      period: 'Feb 2024 – Dec 2025',
      website: 'https://www.linkedin.com/company/pointofit',
      logo: asset('assets/pointofit-logo.svg'),
      points: [
        'Customized Business Central for sales, purchase, inventory, and payroll processes across mid-market clients.',
        'Developed and refined AL objects, pages, and reports including dynamic reporting layouts for operations and finance.',
        'Implemented approval workflows that improved document control for orders, invoices, and inventory adjustments.',
        'Supported daily Business Central operations with targeted customizations that removed spreadsheet workarounds.',
        'Built reporting packs for sales performance, purchase tracking, and inventory health used by supervisors and owners.',
        'Worked on customer and vendor master quality, posting groups, and document numbering to keep ledgers clean.',
        'Contributed to POS and retail-adjacent process design connecting front-office sales to back-office ERP.',
        'Assisted with API and integration touchpoints between Business Central and surrounding line-of-business tools.',
        'Documented configurations and trained key users so customizations remained usable after go-live.',
        'Collaborated with consultants to map wholesale and distribution requirements into BC process flows.',
        'Hardened data accuracy through validation rules, test scripts, and controlled release of AL changes.',
        'Delivered iterative improvements based on live feedback from cashiers, accountants, and warehouse staff.',
      ],
    },
    {
      company: 'Khalis Group of Companies (Tahir Omer Industries Limited)',
      role: 'ERP — Microsoft Dynamics AX 2012',
      location: 'Islamabad, Pakistan',
      period: 'Jan 2023 – Jan 2024',
      website: '#',
      logo: asset('assets/khalis-logo.svg'),
      points: [
        'Operated and supported Microsoft Dynamics AX 2012 for master data, sales orders, purchase orders, and stock adjustments.',
        'Maintained daily record accuracy across inventory movements and order documents that feed financial posting.',
        'Prepared operational reports and Excel-based control sheets to support supervisors and finance follow-up.',
        'Learned end-to-end ERP flow from operational modules into subledgers and the General Ledger.',
        'Supported Chart of Accounts awareness through correct posting groups and document classification in daily work.',
        'Built a Sales, Purchase, and Inventory Management desktop application using C++, SQL, and RDLC Reports.',
        'Designed data-entry screens and reporting outputs that mirrored ERP discipline for smaller operational teams.',
        'Improved stock visibility and order tracking with structured SQL storage and printable RDLC layouts.',
        'Collaborated with warehouse and sales staff to reduce duplicate entry and reconciliation delays.',
        'Documented process steps so new users could follow consistent order and inventory handling.',
        'Strengthened fundamentals in X++, SQL, and SSRS-style reporting concepts used across Microsoft ERP stacks.',
        'Laid the foundation for later Business Central, POS, and Power BI delivery work.',
      ],
    },
    {
      company: 'Independent Delivery — Custom Software & .NET',
      role: 'Custom Software / POS & Integration Developer',
      location: 'Islamabad, Pakistan',
      period: '2021 – 2022',
      website: '#',
      logo: asset('assets/microsoft-logo.svg'),
      points: [
        'Delivered custom desktop and web-adjacent business tools focused on sales, purchase, inventory, and customer tracking.',
        'Built .NET-oriented Point of Sale concepts covering barcode scan, cart lines, tenders, returns, and day-end close patterns.',
        'Designed cashier-friendly checkout flows with keyboard shortcuts, hold/retrieve bills, and payment confirmation steps.',
        'Created reporting screens for sales trends, top customers, purchase mix, and low-stock alerts used by store managers.',
        'Integrated operational data with SQL backends for reliable masters, documents, and historical analytics.',
        'Prototyped CRM-style dashboards for pipeline visibility, win rates, and deal stage distribution.',
        'Practiced REST-style integration patterns for customer, item, and order sync between front-office and ERP systems.',
        'Applied OOP and C# fundamentals to keep modules reusable across retail and wholesale scenarios.',
        'Produced university and commercial practice work including an e-commerce storefront with PHP, HTML, JavaScript, and Bootstrap.',
        'Focused on professional UI clarity so non-technical users could run daily operations without training friction.',
        'Built habits around validation, audit trails, and error handling that later transferred into Business Central AL work.',
        'Established a five-year delivery arc spanning custom software, ERP, POS, reporting, and system integration.',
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
      logo: asset('assets/riphah-logo.png'),
    },
  ],

  skills: [
    'AL (Business Central)',
    'Dynamics 365 Business Central',
    'POS (.NET 8)',
    'Power BI Reporting',
    'Chart of Accounts / GL',
    'ERP–CRM Integration',
    'X++',
    'SQL',
    'SSRS / RDLC Reports',
    'Dynamics AX 2012',
    'C# / .NET',
    'C++',
    'Workflow Automation',
    'API Integrations',
    'ZATCA',
    'Custom CRM Dashboards',
    'Mobile POS Integration',
    'Wholesale Operations',
  ],

  skillsByCategory: {
    'Business Central & ERP': [
      'AL Language',
      'Dynamics 365 Business Central',
      'Dynamics AX 2012',
      'System Customization',
      'Payroll Modules',
      'Workflow & Approvals',
      'ZATCA Integration',
      'Chart of Accounts / GL Posting',
    ],
    'POS, .NET & Integrations': [
      'POS (.NET 8)',
      'Mobile POS Integration',
      'REST API / OAuth patterns',
      'ERP–CRM Point-to-Point Sync',
      'C# (Intermediate)',
      'SQL',
      'Wholesale & Multi-branch Ops',
    ],
    'Reporting & Analytics': [
      'Power BI Reporting',
      'SSRS / RDLC Reports',
      'Executive KPI Dashboards',
      'Sales & Purchase Trends',
      'Finance Overview Packs',
      'Custom CRM Analytics',
    ],
    Languages: ['English', 'Urdu'],
  },

  capabilities: [
    {
      title: 'Business Central Customization',
      body: 'AL extensions, pages, reports, workflows, payroll, posting setups, and upgrade-safe delivery for live ERP tenants.',
    },
    {
      title: 'Point of Sale Platforms',
      body: 'Cashier checkout, barcode/QR scan, tenders, returns, business-day control, and ERP-synced retail operations.',
    },
    {
      title: 'Power BI & Operational Reporting',
      body: 'Finance KPIs, sales trends, purchase mix, customer ranking, and management dashboards grounded in ERP data.',
    },
    {
      title: 'Chart of Accounts & GL Flow',
      body: 'Operational modules feeding subledgers and General Ledger with clear dimensions, journals, and period close discipline.',
    },
    {
      title: 'ERP–CRM Integration',
      body: 'API authentication, field mapping, validation, retry queues, and bi-directional sync between CRM and ERP masters.',
    },
    {
      title: 'Custom .NET & Mobile POS',
      body: 'Desktop and mobile Point of Sale experiences connected to Business Central for on-floor and on-the-go selling.',
    },
  ],

  featured: {
    eyebrow: 'Featured case study',
    title: 'Point of Sale Platform for Mohsin Retail Ops',
    image: asset('assets/work/pos-dashboard.png'),
    url: 'mohsin.dev / pos-platform',
    steps: [
      {
        label: 'Problem',
        heading: 'Retail needed one live system.',
        body: 'Cashiers, inventory, purchases, and finance were split across disconnected tools. Leadership needed a production SaaS POS with branch control, analytics, and a clean path into Business Central.',
      },
      {
        label: 'Approach',
        heading: '.NET POS + ERP-ready design.',
        body: 'Built a modular POS stack — Cashier checkout, sales/purchase orders, customers, items, returns, and data analysis — with business-day registers, barcode scan, tenders, and KPI cards for store pulse.',
      },
      {
        label: 'Result',
        heading: 'One counter. Clear finance.',
        body: 'Daily sales post with inventory and tender discipline. Managers see purchase mix, trends, and low stock. The same architecture extends to mobile POS and Business Central sync.',
      },
    ],
  },

  showcase: [
    {
      title: 'POS Command Center',
      subtitle: 'Production SaaS dashboard',
      description:
        'Enterprise Point of Sale home for Mohsin ops — cashier launch tiles, sales and purchase orders, customers, items, returns, configuration, and live insights for purchase mix, sales trends, top customers, and store pulse.',
      image: asset('assets/work/pos-dashboard.png'),
      tags: ['POS', '.NET', 'Retail SaaS', 'Analytics'],
      category: 'pos',
    },
    {
      title: 'New Sale Checkout',
      subtitle: 'Cashier POS experience',
      description:
        'Full checkout workspace with barcode/QR scan, description search, line discounts and tax, walk-in customer handling, cash/card tenders, hold/retrieve bills, refunds, and keyboard shortcuts built for speed on the counter.',
      image: asset('assets/work/pos-checkout.png'),
      tags: ['Checkout', 'Barcode', 'Payments', '.NET 8'],
      category: 'pos',
    },
    {
      title: 'Mobile POS Application',
      subtitle: 'On-floor selling with ERP sync',
      description:
        'Mobile Point of Sale experience for floor staff — cart lines, barcode capture, payment total, and Business Central connectivity so mobile sales stay aligned with inventory and finance.',
      image: asset('assets/work/mobile-pos.jpg'),
      tags: ['Mobile POS', 'Business Central', 'Integration'],
      category: 'pos',
    },
    {
      title: 'Business Central Role Center',
      subtitle: 'ERP activities & insights',
      description:
        'Dynamics 365 Business Central workspace covering finance, cash management, sales, purchasing, Chart of Accounts access, activity tiles, and Power BI insights for customers, items, and sales performance.',
      image: asset('assets/work/bc-dashboard.png'),
      tags: ['Business Central', 'AL', 'Chart of Accounts'],
      category: 'bc',
    },
    {
      title: 'Power BI Finance Report',
      subtitle: 'Embedded financial overview',
      description:
        'Finance report pack with revenue, net profit, margins, assets, DSO, ROA, top customers and vendors by balance, profit margin trends, and asset turnover — designed for leadership review inside the ERP context.',
      image: asset('assets/work/powerbi-finance.png'),
      tags: ['Power BI', 'Finance', 'KPIs'],
      category: 'reporting',
    },
    {
      title: 'Sales Trends Analytics',
      subtitle: 'Channel & purchase factors',
      description:
        'Analytical dashboard covering time-of-day sales, weekday patterns, payment mix, shipping/delivery concentration, demography bubbles, and purchase characteristics for promo, gift, and completion rates.',
      image: asset('assets/work/powerbi-sales.png'),
      tags: ['Power BI', 'Sales Analytics', 'Retail'],
      category: 'reporting',
    },
    {
      title: 'Custom CRM Dashboard',
      subtitle: 'Pipeline & deal intelligence',
      description:
        'CRM analytics for Mohsin delivery — total sales, win rate, close rate, pipeline value, open deals, won-deal trends, future projections, sales pipeline stages, and deal-loss reasons with owner and stage filters.',
      image: asset('assets/work/crm-dashboard.png'),
      tags: ['Custom CRM', 'Pipeline', 'Reporting'],
      category: 'crm',
    },
  ],

  chartOfAccounts: {
    eyebrow: 'Finance architecture',
    title: 'Chart of Accounts & ERP General Ledger Flow',
    lead:
      'Operational modules do not post into a black box. Sales, purchasing, inventory, payroll, fixed assets, and service events move through validation, posting rules, and subledgers before they summarize in the General Ledger.',
    image: asset('assets/work/erp-gl-flow.jpg'),
    steps: [
      {
        title: 'Operational modules',
        body: 'Sales & CRM, Purchasing, Inventory & Warehouse, Production, Projects, Fixed Assets, HR & Payroll, and Service Management create the business events.',
      },
      {
        title: 'ERP core controls',
        body: 'Master data, workflows, approval rules, users & roles, dimensions / cost centers, and posting setup decide how every document behaves.',
      },
      {
        title: 'Transaction path',
        body: 'Transactions pass validation and approval, apply posting rules, and land in subledgers such as AR, AP, inventory valuation, fixed assets, and payroll journals.',
      },
      {
        title: 'General Ledger & Chart of Accounts',
        body: 'The Chart of Accounts structures debit/credit entries, journal posting, dimensions, and period closing so Trial Balance, P&L, Balance Sheet, Cash Flow, Budget vs Actual, and management dashboards stay trustworthy.',
      },
    ],
    footer:
      'I configure and explain this path so POS and wholesale activity become clean financial statements — not spreadsheet cleanup after month-end.',
  },

  integration: {
    eyebrow: 'Systems integration',
    title: 'ERP–CRM Point-to-Point Integration',
    lead:
      'CRM and ERP stay aligned through authenticated APIs, field mapping, business-rule validation, and clear sync status — without fragile duplicate entry between sales and finance.',
    image: asset('assets/work/erp-crm-integration.jpg'),
    points: [
      'User action in CRM creates customer, quote, or order and triggers an API request.',
      'OAuth 2.0 / API key / bearer token authentication issues and validates access tokens.',
      'Field mapping transforms customer code, item code, tax, currency, and dimensions.',
      'Validation enforces required fields, duplicates, credit limits, and stock checks.',
      'ERP API creates or updates the record and returns success or structured errors.',
      'CRM stores external IDs and sync status for retry, audit, and user visibility.',
      'Bi-directional flows move customers and orders CRM→ERP, while prices, inventory, invoices, payments, and shipment status return ERP→CRM.',
      'Technical building blocks include REST, JSON, HTTPS, webhooks/polling, error logging, retry queues, and audit trails.',
    ],
  },

  projects: [
    {
      title: 'Payroll Management Module',
      description:
        'Complete Payroll module for Business Central — processing, withholding tax, journals, and reporting tailored to operational and compliance needs for Mohsin client delivery.',
      image: asset('assets/work/bc-dashboard.png'),
      tags: ['AL', 'Payroll', 'Business Central', 'Reports'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'POS + Business Central Integration',
      description:
        'Point of Sale platform integrated with Business Central using .NET 8 — bridging cashier sales, returns, inventory, and tenders with ERP masters and posting.',
      image: asset('assets/work/pos-dashboard.png'),
      tags: ['POS', '.NET 8', 'API', 'Business Central'],
      category: 'pos',
      link: '#',
      github: '#',
    },
    {
      title: 'Mobile Application Integration',
      description:
        'Mobile POS and field-selling experience connected to Microsoft Dynamics 365 Business Central for item lookup, carts, payments, and inventory-aware posting.',
      image: asset('assets/work/mobile-pos.jpg'),
      tags: ['Mobile', 'POS', 'Business Central'],
      category: 'pos',
      link: '#',
      github: '#',
    },
    {
      title: 'Workflow & Approval Management',
      description:
        'Business Central workflows and approval automation to streamline document processes and improve operational efficiency across sales and purchase documents.',
      image: asset('assets/work/bc-dashboard.png'),
      tags: ['Workflows', 'Approvals', 'AL', 'Business Central'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'Power BI Finance & Sales Packs',
      description:
        'Executive Power BI reporting for finance KPIs, ROA, customer/vendor balances, sales trends, payment mix, and management tabs used in ERP review sessions.',
      image: asset('assets/work/powerbi-finance.png'),
      tags: ['Power BI', 'Finance', 'Sales Analytics'],
      category: 'reporting',
      link: '#',
      github: '#',
    },
    {
      title: 'Custom CRM Analytics',
      description:
        'CRM dashboard for pipeline value, win/close rates, deal projections, stage distribution, and loss reasons — built for sales leadership visibility.',
      image: asset('assets/work/crm-dashboard.png'),
      tags: ['CRM', 'Pipeline', 'Dashboards'],
      category: 'crm',
      link: '#',
      github: '#',
    },
    {
      title: 'ZATCA Integration',
      description:
        'ZATCA compliance integration for Business Central — connecting ERP document flows with e-invoicing requirements and reliable API handling.',
      image: asset('assets/work/erp-crm-integration.jpg'),
      tags: ['ZATCA', 'API', 'Business Central', 'Compliance'],
      category: 'bc',
      link: '#',
      github: '#',
    },
    {
      title: 'Sales, Purchase & Inventory App',
      description:
        'Desktop application for sales, purchase, and inventory management using C++, SQL, and RDLC Reports with integrated data entry and reporting.',
      image: asset('assets/work/erp-gl-flow.jpg'),
      tags: ['C++', 'SQL', 'RDLC', 'Desktop'],
      category: 'dev',
      link: '#',
      github: '#',
    },
  ],

  contact: {
    heading: 'Get In Touch',
    subtext:
      'Open to Business Central, POS, Power BI, and ERP integration roles with serious delivery teams. Reach out for collaborations or opportunities.',
    email: 'ranamohsanali3@gmail.com',
    phone: '+92 303 2720768',
    location: 'Islamabad, Pakistan',
    linkedin: 'https://www.linkedin.com/in/rana-mohsin-technical-consultant-84283227a/',
  },

  nav: [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#showcase', label: 'Work' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#architecture', label: 'Architecture' },
    { href: '#contact', label: 'Contact' },
  ],

  footer: {
    text: '© {year} Rana Mohsin. All rights reserved.',
    showCredits: false,
  },

  marquee: [
    'Business Central',
    'Point of Sale',
    'Power BI',
    'Chart of Accounts',
    '.NET Integrations',
    'Custom CRM',
    'AL Development',
    'ZATCA',
    'Mobile POS',
    'Wholesale ERP',
  ],
};

export default portfolio;
