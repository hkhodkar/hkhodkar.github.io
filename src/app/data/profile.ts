import { IconName } from '../shared/icon/icon';

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  icon: IconName;
  title: string;
  description: string;
  proof: string;
}

export interface Role {
  title: string;
  company: string;
  domain?: string;
  location: string;
  period: string;
  intro?: string;
  highlights: string[];
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export const SUMMARY =
  'Full-stack engineer with 7+ years of experience who takes products from an idea to production: scoping, architecture, ' +
  'delivery and the tooling around it. For the last two years I have built software AI-first, using Claude Code, Cursor ' +
  'and Copilot as a daily part of design, coding, testing and review, and writing the skills, rules, hooks and agent ' +
  'workflows that make AI-assisted development reliable for a whole team. Currently the lead frontend engineer on a ' +
  'greenfield Electronic Data Capture (EDC) platform for clinical research at Huma, a regulated healthcare environment, ' +
  'owning features end to end from requirements to release. On the back end I build Python/FastAPI services with ' +
  'SQLAlchemy, JWT auth, WebSockets and pytest, and on the front end Angular (v11–v21), React and TypeScript at ' +
  'enterprise scale. Also available for freelance full-stack (Angular + Python/FastAPI) and AI-native projects.';

export const STATS: Stat[] = [
  { value: '7+', label: 'Years building production web apps' },
  { value: '2 years', label: 'Building AI-first with Claude Code, every day' },
  { value: '20', label: 'Open-source apps with live demos, 8 of them full-stack' },
  { value: 'Healthcare', label: '& logistics, regulated enterprise domains' },
];

export const SERVICES: Service[] = [
  {
    icon: 'layers',
    title: 'Full-stack web apps & MVPs',
    description:
      'Complete products from idea to production: Angular or React front ends, Python/FastAPI back ends, auth, tests and deployment.',
    proof: '8 full-stack Angular + FastAPI apps with live demos',
  },
  {
    icon: 'zap',
    title: 'AI-native development',
    description:
      'I build with Claude Code, Cursor and Copilot every day, with skills, rules and review steps that keep AI-written code consistent and tested.',
    proof: 'Rolled out Claude Code skills, rules and hooks to a product team',
  },
  {
    icon: 'refresh',
    title: 'Fix & finish AI-built apps',
    description:
      'Started with Cursor, Lovable, Bolt or v0 and got stuck? I read the code, fix what is broken or unsafe, add tests and ship it.',
    proof: 'Code conventions and E2E testing set up from scratch',
  },
  {
    icon: 'code',
    title: 'AI agents & automations',
    description:
      'Scheduled agents and automations built on Claude Code and MCP tools: they read sites or data, apply your rules and report by Telegram or email.',
    proof: 'Agents that scan sites daily, score results and send reports',
  },
  {
    icon: 'dashboard',
    title: 'Dashboards, admin panels & complex forms',
    description:
      'Data-rich Angular apps: real-time dashboards, role-based admin panels, CRMs, form builders and multi-step workflows.',
    proof: 'Form builder and study dashboards for a clinical research platform',
  },
  {
    icon: 'shield',
    title: 'Upgrades, migrations & testing',
    description:
      'AngularJS to Angular migrations, version upgrades, SSR and performance work, with Playwright and Cypress tests so releases stay safe.',
    proof: 'Led an AngularJS to Angular migration; SSR that improved SEO by 70%',
  },
];

export const EXPERIENCE: Role[] = [
  {
    title: 'Front End Developer',
    company: 'Huma',
    domain: 'Digital Health',
    location: 'London, United Kingdom (Remote)',
    period: 'Dec 2024 – Present',
    intro:
      'Lead frontend developer on a greenfield Electronic Data Capture (EDC) platform – a clinical study management system covering study design, data-collection forms, patient-reported outcomes (ePRO), participant data entry and verification, and trial monitoring.',
    highlights: [
      'End-to-end ownership: took features from requirements to production – clarifying scope with product and UX, breaking work into tasks, estimating, building, testing and releasing – on a platform that started from zero.',
      'AI-native engineering: drove team-wide adoption of Claude Code; authored reusable skills for repetitive engineering tasks, plus project rules and hooks that enforce coding conventions in AI-assisted development and code review, so AI output stays consistent and reviewable.',
      'Architected the Angular frontend of the EDC platform from the ground up, delivering study creation, surveys, randomization, participant management and real-time study dashboards.',
      'Built a dynamic form builder for clinical data collection with conditional visibility, field dependencies, validation rules, a formula/calculation field engine and clinical data types such as partial dates.',
      'ePRO module: delivered electronic patient-reported outcomes end to end – a survey package builder for study teams, public survey pages that participants open from an invitation link, step-by-step navigation with live progress, option groups, read-only and locked states, and a completion flow that notifies the study team.',
      'Secured the participant-facing experience with dedicated route guards that keep public survey routes separate from the authenticated staff application.',
      'Built the participant data-entry card: sign and lock at form, visit and participant level, SDV plans, missing/blocked states and reason-for-change capture that feeds the audit trail.',
      'Developed study workflow automation (status transitions, scheduled activities, notifications) and implemented role-aware interfaces so sponsors, monitors and site staff each see the data and actions appropriate to their role.',
      'Set up an end-to-end testing framework with Playwright and raised unit test coverage across shared SDKs using Jasmine.',
      'Worked closely with backend, product and UX/UI teams to turn Figma designs into production features in an Agile environment.',
    ],
  },
  {
    title: 'Front End Developer',
    company: 'Snapp Box',
    domain: 'Logistics',
    location: 'Tehran, Iran',
    period: 'Dec 2022 – Dec 2024',
    highlights: [
      'Redesigned complex business logic with NgRx state management, improving code maintainability and application performance.',
      'Engineered a map failover system that automatically switches to Leaflet when Mapbox is unavailable, keeping the user experience uninterrupted.',
      'Partnered with a cross-functional team of 10 to launch a new product line, contributing to a 20% increase in sales.',
      'Built and launched a corporate panel using React 18, Redux Toolkit and React Query.',
      'Integrated front-end components with a microservice back end of 40+ RESTful services, ensuring seamless data flow.',
      'Authored end-to-end and integration tests with Cypress to validate complex logistics workflows.',
    ],
  },
  {
    title: 'Front End Developer',
    company: 'Otaghak.com',
    domain: 'Online Marketplace',
    location: 'Tehran, Iran',
    period: 'Oct 2021 – Dec 2022',
    highlights: [
      'Developed and maintained an online marketplace for short-term rentals covering 3,000+ properties nationwide.',
      'Migrated a client-side rendered app to Server-Side Rendering (SSR), improving SEO performance by 70%.',
      'Led implementation of the front-end architecture, middleware and service layers with the engineering team.',
      'Implemented a customer feedback system that improved satisfaction scores by 15%, and marketing-driven features that increased online engagement by 40%.',
    ],
  },
  {
    title: 'Front End Developer',
    company: 'Bre-line',
    location: 'Tehran, Iran',
    period: 'May 2020 – Oct 2021',
    highlights: [
      'Engineered a CRM application with AngularJS supporting operations across 10 company branches.',
      'Directed the migration of an admin panel from AngularJS to Angular v11, significantly improving performance.',
      'Integrated SignalR for real-time notifications and live updates across the platform.',
      'Designed and optimized 100+ reusable components, applying Domain-Driven Design with comprehensive unit testing.',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Royal Shop',
    location: 'Tehran, Iran',
    period: 'Aug 2019 – May 2020',
    highlights: [
      'Built dynamic, responsive, cross-browser compatible web pages with HTML, CSS, jQuery and JavaScript.',
      'Developed RESTful APIs with .NET Core, server-side views via MVC, and SQL stored procedures.',
      'Analyzed and translated 30+ user requirements into technical designs and performance-oriented solutions.',
    ],
  },
  {
    title: 'System Administrator',
    company: 'Rasaneh ARA',
    domain: 'Newspaper',
    location: 'Tehran, Iran',
    period: 'Jun 2016 – Jun 2019',
    highlights: [
      'Installed, configured and maintained Active Directory on Windows Server 2012, including users, groups and domain policies.',
      'Monitored network infrastructure for high availability and security; managed backups with Veeam Backup & Replication.',
      'Implemented site-to-site VPN connections using Kerio Control for secure inter-office communication.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Front End',
    skills: [
      'Angular (v11–v21)',
      'React 18',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'SCSS',
      'RxJS',
      'Angular Signals',
      'NgRx',
      'Redux Toolkit',
      'React Query',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    name: 'AI Engineering',
    skills: [
      'Claude Code (custom skills, hooks, project rules)',
      'MCP tools',
      'Scheduled LLM agents',
      'Prompt engineering',
      'AI-assisted code review & testing',
      'Cursor',
      'GitHub Copilot',
    ],
  },
  {
    name: 'Back End',
    skills: [
      'Python',
      'FastAPI',
      'Pydantic v2',
      'SQLAlchemy',
      'SQLite / SQL',
      'REST API design',
      'JWT & refresh-token auth',
      'WebSockets',
      'SignalR (real-time)',
      'Microservices (40+ services)',
    ],
  },
  {
    name: 'Architecture',
    skills: [
      'Greenfield product architecture',
      'Modular design',
      'Reusable component libraries',
      'Dynamic forms / form builders',
      'RBAC',
      'Workflow automation',
    ],
  },
  {
    name: 'UI / UX',
    skills: [
      'Responsive design',
      'Cross-browser compatibility',
      'Material Design 3',
      'Design systems',
      'Figma to code',
      'Accessibility',
      'PWA',
      'SSR',
    ],
  },
  {
    name: 'Testing',
    skills: ['Playwright (E2E)', 'Cypress', 'pytest', 'Jasmine', 'Karma', 'Vitest', 'Integration testing', 'TDD'],
  },
  {
    name: 'Delivery',
    skills: [
      'End-to-end project ownership',
      'Requirement analysis',
      'Task breakdown & estimation',
      'Release planning',
      'Agile / Scrum',
      'Code review',
      'Cross-functional collaboration',
    ],
  },
  {
    name: 'Tools / DevOps',
    skills: ['Git', 'GitHub Actions', 'Docker', 'Docker Compose', 'Jenkins', 'CI/CD pipelines'],
  },
];

export const EDUCATION = {
  degree: 'B.Eng. Telecommunication Engineering',
  school: 'Alame Feiz Kashani University, Kashan, Iran',
  period: '2009 – 2013',
};
