import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Magnetic } from './Magnetic';
import { CinematicDoorPortal } from './CinematicDoorPortal';

export interface ProjectData {
  id: string;
  number: string;
  title: string;
  plaque: string;
  tagline: string;
  category: string;
  badge: string;
  client: string;
  doorColor: {
    base: string;
    light: string;
    dark: string;
    accent: string;
    name: string;
  };
  summary: string;
  description: string;
  features: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  mockup: {
    type: 'mobile' | 'browser';
    appName: string;
    appCategory: string;
    screenTitle: string;
    screenSubtitle: string;
    stats: { label: string; val: string; isGood?: boolean }[];
    terminalLine: string;
  };
  githubUrl: string;
  liveUrl?: string;
}

export interface HealthcareProjectItem {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  description: string;
  technologies: string[];
  preview: {
    domain: string;
    tagline: string;
    headline: string;
    points: string[];
  };
}

const healthcareProjects: HealthcareProjectItem[] = [
  {
    id: 'prime-healthcares',
    name: 'Prime Healthcares',
    subtitle: 'Healthcare Consulting & MIPS',
    url: 'https://primehealthcaresllc.com/',
    description:
      'Website for a US healthcare consulting firm helping clinics manage MIPS reporting, medical billing, and compliance.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    preview: {
      domain: 'primehealthcaresllc.com',
      tagline: 'Healthcare Consulting',
      headline: 'MIPS Reporting & Billing Support',
      points: [
        'MIPS registry submissions',
        'Medical billing & revenue tracking',
        'ACO compliance reporting',
      ],
    },
  },
  {
    id: 'evitals-rpm',
    name: 'eVitals RPM',
    subtitle: 'Remote Patient Monitoring',
    url: 'https://www.evitalsrpm.com/',
    description:
      'Platform connecting cellular health devices directly to clinician dashboards with Medicare CPT billing tracking.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    preview: {
      domain: 'evitalsrpm.com',
      tagline: 'Remote Patient Monitoring',
      headline: 'Patient Vitals & Triage Dashboard',
      points: [
        'Ready-to-use cellular devices',
        'Clinician vitals dashboard',
        'Medicare RPM & CCM billing',
      ],
    },
  },
];

export interface WebAppProjectItem {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  githubUrl: string;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  preview: {
    domain: string;
    tagline: string;
    headline: string;
    points: string[];
  };
}

const webAppProjects: WebAppProjectItem[] = [
  {
    id: 'leadlens',
    name: 'LeadLens',
    subtitle: 'Email Outreach & Lead Tracker',
    url: 'https://leadlens-ziff.onrender.com',
    githubUrl: 'https://github.com/kashif0074/Leadlens',
    description:
      'Web app for running cold email campaigns and tracking leads, with Google login and Redis background queues.',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Prisma 5',
      'BullMQ',
      'Redis',
      'PostgreSQL',
      'Next-Auth',
      'Nodemailer',
    ],
    keyFeatures: [
      'Next.js 16 App Router with API routes',
      'BullMQ & Redis queues for email retries',
      'Google OAuth login & Gmail sending',
      'Prisma ORM for PostgreSQL and MongoDB',
    ],
    preview: {
      domain: 'leadlens-ziff.onrender.com',
      tagline: 'Email Outreach App',
      headline: 'Campaigns & Background Queues',
      points: [
        'Next.js Server Components',
        'BullMQ queues on Redis',
        'Google OAuth & Prisma',
      ],
    },
  },
  {
    id: 'gym-management',
    name: 'Gym Management System',
    subtitle: 'Gym Operations & Billing',
    url: 'https://github.com/kashif0074/Gymmanagementsystem',
    githubUrl: 'https://github.com/kashif0074/Gymmanagementsystem',
    description:
      'Web app for managing gym memberships, class schedules, daily check-ins, and admin billing.',
    technologies: [
      'ASP.NET Core',
      'C#',
      'React 18',
      'TypeScript',
      'Entity Framework Core',
      'SQLite',
      'Vite',
      'Tailwind CSS',
      'Docker',
    ],
    keyFeatures: [
      'ASP.NET Core Web API + React frontend',
      'Member portal and admin dashboard',
      'Daily check-in attendance tracking',
      'Subscription billing & EF Core migrations',
    ],
    preview: {
      domain: 'gymmanagementsystem.dev',
      tagline: 'ASP.NET Core & React',
      headline: 'Memberships, Attendance & Billing',
      points: [
        'ASP.NET Core REST API',
        'Member & admin portals',
        'Check-ins & billing flows',
      ],
    },
  },
];

export interface Door4ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  githubUrl: string;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  preview: {
    domain: string;
    tagline: string;
    headline: string;
    points: string[];
  };
}

export interface Door3ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  repoLabel: string;
  statusLabel: string;
  liveUrl?: string;
  githubUrl?: string;
  description: string;
  technologies: string[];
  highlights: { title: string; detail: string }[];
  preview: {
    domain: string;
    tagline: string;
    headline: string;
    points: string[];
  };
  footerNote: string;
}

const door3Projects: Door3ProjectItem[] = [
  {
    id: 'ai-company',
    name: 'Autonomous AI Software Company',
    subtitle: 'Prompt-to-Website AI Builder',
    repoLabel: 'ai-company-z28p.onrender.com',
    statusLabel: 'Live',
    liveUrl: 'https://ai-company-z28p.onrender.com/',
    description:
      'Type website requirements in Streamlit and a team of AI agents plans, writes the backend and pages, tests in Playwright, and exports a live preview + zip.',
    technologies: [
      'Python 3.11+',
      'Streamlit',
      'FastAPI',
      'SQLite',
      'Groq (gpt-oss-120b)',
      'LangGraph',
      'LangChain',
      'Playwright',
      'Pytest',
      'Bootstrap 5.3',
    ],
    highlights: [
      {
        title: 'Multi-Agent Team',
        detail: 'CEO, Architect, Designer, Backend, Frontend, QA, Auditor, and DevOps agents.',
      },
      {
        title: 'Full-Stack or Static',
        detail: 'Builds FastAPI + SQLite apps or static LocalStorage sites.',
      },
      {
        title: 'Browser QA & Repair',
        detail: 'Tests every page in Playwright and fixes issues automatically.',
      },
    ],
    preview: {
      domain: 'ai-company • streamlit + fastapi',
      tagline: 'Multi-Agent Website Builder',
      headline: 'Build & Test Websites From Prompts',
      points: [
        'Groq key rotation & Qwen2.5-Coder evals',
        'Generates 1–12 pages & Bootstrap 5.3',
        'Live preview & project.zip download',
      ],
    },
    footerNote: 'Streamlit UI + CLI • ZIP Export',
  },
  {
    id: 'job-tracker-api',
    name: 'The AI Engineer Job Tracker',
    subtitle: 'AI Job Search & Cover Letter App',
    repoLabel: 'kashif0074/job-tracker-api',
    statusLabel: 'Repository',
    githubUrl: 'https://github.com/kashif0074/job-tracker-api',
    description:
      'Tracks job postings, matches resumes using pgvector search, maps skills in Neo4j, and uses 3 AI agents to write tailored cover letters.',
    technologies: [
      'Python 3.12',
      'FastAPI',
      'Next.js 14',
      'PostgreSQL 16',
      'pgvector',
      'Neo4j 5',
      'LangGraph',
      'AutoGen',
      'Playwright',
      'Docker Compose',
      'Pytest',
    ],
    highlights: [
      {
        title: 'Resume Matching (pgvector)',
        detail: 'Matches 384-d resume embeddings against job descriptions.',
      },
      {
        title: 'Skill Graph (Neo4j 5)',
        detail: 'Finds related technical skills across job postings.',
      },
      {
        title: 'Scraper & Cover Letter Crew',
        detail: 'Playwright scraper + 3-agent AutoGen writing team.',
      },
    ],
    preview: {
      domain: 'github.com/kashif0074/job-tracker-api',
      tagline: 'AI Job Tracker',
      headline: 'Job Matching & Cover Letter Engine',
      points: [
        'Playwright job scraper',
        '3-agent AutoGen cover letter crew',
        'pgvector search & Neo4j skill graph',
      ],
    },
    footerNote: 'Docker: 3 Containers • 22 / 22 Tests Passing',
  },
];

const door4Projects: Door4ProjectItem[] = [
  {
    id: 'avatar-chat',
    name: 'Avatar Chat (Ava)',
    subtitle: 'Browser Voice Assistant',
    url: 'https://ava-avatar-chat.onrender.com/',
    githubUrl: 'https://github.com/kashif0074/avatar-chat',
    description:
      'Talking AI avatar that runs in the browser without cloud GPUs, using Web Audio lip-sync, neural voice output, and Groq LLM replies.',
    technologies: [
      'JavaScript (ES6+)',
      'HTML5 Canvas',
      'Web Audio API',
      'Web Speech API',
      'Node.js',
      'WebSockets',
      'Groq Cloud API',
      'Edge Neural TTS',
      'PostgreSQL',
      'pgvector',
    ],
    keyFeatures: [
      'Browser lip-sync via Web Audio & Canvas',
      'Microsoft Edge Neural TTS voice output',
      'Fast Groq LLM replies with live subtitles',
      'pgvector context retrieval support',
    ],
    preview: {
      domain: 'ava-avatar-chat.onrender.com',
      tagline: 'Browser Voice Avatar',
      headline: 'Talking AI Assistant With Lip Sync',
      points: [
        'Zero-GPU browser lip-sync',
        'Edge Neural voice output',
        'Fast Groq LLM responses',
      ],
    },
  },
  {
    id: 'cms-provider-directory',
    name: 'CMS Medicare Provider Directory',
    subtitle: 'Medicare Provider Search',
    url: 'https://cms-provider-directory.onrender.com/',
    githubUrl: 'https://github.com/kashif0074/cms-provider-directory',
    description:
      'Searches 2M+ live CMS Medicare provider records and finds verified clinic websites and public work emails.',
    technologies: [
      'Python 3.13',
      'Flask 3.1',
      'Gunicorn',
      'CMS DataStore API',
      'Tavily Search API',
      'Google Custom Search API',
      'Vanilla JavaScript',
    ],
    keyFeatures: [
      'Search across 2M+ CMS Medicare records',
      'Finds clinic sites and verified work emails',
      'Blocks generic directory/scraper domains',
      'Query caching & CSV/JSON export',
    ],
    preview: {
      domain: 'cms-provider-directory.onrender.com',
      tagline: 'Medicare Search Engine',
      headline: 'Provider Lookup & Contact Finder',
      points: [
        'CMS DataStore API integration',
        'Verified clinic & email lookup',
        'CSV & JSON export',
      ],
    },
  },
];

const projectsList: ProjectData[] = [
  {
    id: 'rpm-ai',
    number: '01',
    title: 'Healthcare Web Platforms',
    plaque: 'HEALTHCARE',
    tagline: 'Prime Healthcares & eVitals RPM Live Platforms',
    category: 'HEALTHCARE WEBSITES',
    badge: 'LIVE WEBSITES',
    client: 'Prime Healthcares LLC & eVitals RPM',
    doorColor: {
      base: '#1E62D0',
      light: '#3177E8',
      dark: '#134DB0',
      accent: '#93C5FD',
      name: 'Royal Blue',
    },
    summary:
      'Live websites for Prime Healthcares (MIPS & billing) and eVitals RPM (patient monitoring).',
    description:
      'Two live healthcare websites: Prime Healthcares LLC for medical consulting and MIPS reporting, and eVitals RPM for remote patient monitoring.',
    features: [
      'Prime Healthcares: MIPS registry & billing',
      'eVitals RPM: Patient vitals dashboard',
      'Medicare CPT billing tracking',
      'Live public deployments',
    ],
    techStack: [
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'Tailwind CSS',
      'PostgreSQL',
    ],
    metrics: [
      { label: 'STATUS', value: 'Live' },
      { label: 'PROJECTS', value: '2 Platforms' },
      { label: 'SECTOR', value: 'Healthcare' },
    ],
    mockup: {
      type: 'browser',
      appName: 'Healthcare Platforms',
      appCategory: 'HEALTHCARE • LIVE WEBSITES',
      screenTitle: 'Prime Healthcares & eVitals RPM',
      screenSubtitle: 'Clinical consultancy and patient monitoring platforms',
      stats: [
        { label: 'Platform 1', val: 'Prime Healthcares', isGood: true },
        { label: 'Platform 2', val: 'eVitals RPM', isGood: true },
        { label: 'Status', val: 'Live in Production', isGood: true },
        { label: 'Access', val: 'Direct Links', isGood: true },
      ],
      terminalLine: 'Both healthcare systems active in production.',
    },
    githubUrl: 'https://primehealthcaresllc.com/',
    liveUrl: 'https://primehealthcaresllc.com/',
  },
  {
    id: 'leadlens',
    number: '02',
    title: 'Full-Stack Web Applications',
    plaque: 'WEB APPS',
    tagline: 'LeadLens (Next.js & Redis) & Gym Management System (ASP.NET Core & React)',
    category: 'FULL-STACK WEB APPS',
    badge: '2 WEB APPS',
    client: 'LeadLens & Gym Management System',
    doorColor: {
      base: '#222735',
      light: '#32394A',
      dark: '#151821',
      accent: '#CBD5E1',
      name: 'Charcoal Slate',
    },
    summary:
      'LeadLens email outreach app (Next.js & Redis) and Gym Management System (ASP.NET Core & React).',
    description:
      'Two full-stack web apps: LeadLens for cold email campaigns with Redis queues, and Gym Management System for memberships, check-ins, and billing.',
    features: [
      'LeadLens: Next.js 16, BullMQ Redis queues, Google OAuth',
      'Gym System: ASP.NET Core, C#, EF Core, React 18',
      'Member portals & admin dashboards',
      'Live demo & GitHub repos',
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'ASP.NET Core',
      'C#',
      'TypeScript',
      'Prisma 5',
      'Entity Framework Core',
      'BullMQ / Redis',
    ],
    metrics: [
      { label: 'PROJECTS', value: '2 Web Apps' },
      { label: 'BACKENDS', value: 'Next.js & ASP.NET' },
      { label: 'FRONTENDS', value: 'React & Vite' },
    ],
    mockup: {
      type: 'browser',
      appName: 'Full-Stack Web Apps',
      appCategory: 'WEB APPS • LEADLENS & GYM SYSTEM',
      screenTitle: 'LeadLens & Gym Management System',
      screenSubtitle: 'Asynchronous queues, REST APIs, and role-based portals',
      stats: [
        { label: 'App 1', val: 'LeadLens SaaS', isGood: true },
        { label: 'App 2', val: 'Gym Management', isGood: true },
        { label: 'Stacks', val: 'Next.js & .NET', isGood: true },
        { label: 'Source', val: 'GitHub Available', isGood: true },
      ],
      terminalLine: 'Web applications compiled and operational.',
    },
    githubUrl: 'https://github.com/kashif0074/Leadlens',
    liveUrl: 'https://leadlens-ziff.onrender.com',
  },
  {
    id: 'release-radar',
    number: '03',
    title: 'Agentic AI Systems',
    plaque: 'AGENTIC AI',
    tagline: 'Autonomous AI Software Company & The AI Engineer Job Tracker',
    category: 'AGENTIC AI PLATFORMS',
    badge: '2 AI SYSTEMS',
    client: 'Autonomous AI Software Company & AI Job Tracker',
    doorColor: {
      base: '#6EA874',
      light: '#7FB985',
      dark: '#58915E',
      accent: '#D1FAE5',
      name: 'Sage Meadow',
    },
    summary:
      'AI website builder (Streamlit, FastAPI, Playwright) and an AI Job Tracker (LangGraph, AutoGen, pgvector).',
    description:
      'Two AI agent projects: Autonomous AI Software Company that builds and browser-tests websites from prompts, and The AI Engineer Job Tracker.',
    features: [
      'AI Software Company: 8-agent website builder',
      'Builds FastAPI + SQLite or static sites',
      'Job Tracker: Playwright scraper & AutoGen crew',
      'pgvector search & Neo4j skill graph',
    ],
    techStack: [
      'Python 3.11+',
      'FastAPI',
      'Streamlit',
      'LangGraph',
      'AutoGen',
      'Groq API',
      'Playwright',
      'SQLite / pgvector',
      'Neo4j 5',
    ],
    metrics: [
      { label: 'SYSTEMS', value: '2 AI Platforms' },
      { label: 'ORCHESTRATION', value: 'LangGraph & AutoGen' },
      { label: 'QA & TESTING', value: 'Playwright & Pytest' },
    ],
    mockup: {
      type: 'browser',
      appName: 'Agentic AI Systems',
      appCategory: 'AGENTIC AI • MULTI-AGENT SYSTEMS',
      screenTitle: 'Autonomous AI Software Company & Job Tracker',
      screenSubtitle: 'FastAPI • Streamlit • LangGraph • Groq • Playwright',
      stats: [
        { label: 'Platform 1', val: 'AI Software Co.', isGood: true },
        { label: 'Platform 2', val: 'AI Job Tracker', isGood: true },
        { label: 'Agents', val: 'Multi-Agent Loops', isGood: true },
        { label: 'QA', val: 'Playwright & Audit', isGood: true },
      ],
      terminalLine: 'Multi-agent build and verification pipelines active.',
    },
    githubUrl: 'https://github.com/kashif0074/job-tracker-api',
    liveUrl: 'https://github.com/kashif0074/job-tracker-api',
  },
  {
    id: 'avatar-chat',
    number: '04',
    title: 'AI Voice & Healthcare Intelligence',
    plaque: 'AI & SYSTEMS',
    tagline: 'Avatar Chat (Real-Time Voice AI) & CMS Provider Directory (Python & Flask)',
    category: 'AI & HEALTHCARE DATA SYSTEMS',
    badge: '2 LIVE PLATFORMS',
    client: 'Avatar Chat & CMS Provider Directory',
    doorColor: {
      base: '#DE6426',
      light: '#EE7435',
      dark: '#B84F17',
      accent: '#FDBA74',
      name: 'Terracotta Orange',
    },
    summary:
      'Avatar Chat browser voice assistant and CMS Medicare Provider Directory (2M+ records).',
    description:
      'Two live systems: Avatar Chat talking AI assistant in the browser, and CMS Medicare Provider Directory searching 2M+ records.',
    features: [
      'Avatar Chat: Web Audio lip-sync & Groq replies',
      'CMS Directory: Search 2M+ Medicare records',
      'Finds verified clinic sites & work emails',
      'Live public deployments',
    ],
    techStack: [
      'Python 3.13',
      'Flask 3.1',
      'Vanilla JavaScript',
      'HTML5 Canvas',
      'Web Audio API',
      'CMS DataStore API',
      'Groq Cloud API',
      'Edge Neural TTS',
      'PostgreSQL',
      'pgvector',
    ],
    metrics: [
      { label: 'PLATFORMS', value: '2 Live Projects' },
      { label: 'BACKENDS', value: 'Python & Node.js' },
      { label: 'HOSTING', value: 'Render.com' },
    ],
    mockup: {
      type: 'browser',
      appName: 'AI & Healthcare Systems',
      appCategory: 'AI AVATAR • CMS MEDICARE DIRECTORY',
      screenTitle: 'Avatar Chat & CMS Provider Directory',
      screenSubtitle: 'Real-time conversational voice and healthcare provider intelligence',
      stats: [
        { label: 'Voice AI', val: 'Avatar Chat (Ava)', isGood: true },
        { label: 'Directory', val: 'CMS Directory', isGood: true },
        { label: 'Backends', val: 'Python & Node.js', isGood: true },
        { label: 'Hosting', val: 'Render.com', isGood: true },
      ],
      terminalLine: 'Both systems deployed and operational.',
    },
    githubUrl: 'https://github.com/kashif0074/avatar-chat',
    liveUrl: 'https://ava-avatar-chat.onrender.com/',
  },
];

export const ProjectDoorsGallery: React.FC = () => {
  const [openDoorId, setOpenDoorId] = useState<string | null>(null);
  
  const realmRef = useRef<HTMLDivElement>(null);

  const selectedProject = projectsList.find((p) => p.id === openDoorId) || null;
  const currentProjectIndex = projectsList.findIndex((p) => p.id === openDoorId);

  // Toggle or open door
  const handleDoorClick = (id: string) => {
    if (openDoorId === id) {
      setOpenDoorId(null);
    } else {
      setOpenDoorId(id);
    }
  };

  // Switch to next or prev project
  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (currentProjectIndex === -1) return;
    const newIndex =
      direction === 'next'
        ? (currentProjectIndex + 1) % projectsList.length
        : (currentProjectIndex - 1 + projectsList.length) % projectsList.length;
    setOpenDoorId(projectsList[newIndex].id);
  };

  // Smooth scroll into project realm when opened
  useEffect(() => {
    if (openDoorId && realmRef.current) {
      setTimeout(() => {
        realmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 250);
    }
  }, [openDoorId]);

  return (
    <div className="w-full relative select-none">
      
      {/* ================= 4 CINEMATIC 3D ARCHITECTURAL DOORS ================= */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 xl:gap-6 justify-items-center max-w-7xl mx-auto relative z-10 px-2 sm:px-4"
      >
        {projectsList.map((project) => (
          <motion.div
            key={project.id}
            variants={{
              hidden: { opacity: 0, y: 35, rotateX: 10 },
              visible: {
                opacity: 1,
                y: 0,
                rotateX: 0,
                transition: {
                  duration: 0.9,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
            className="w-full flex justify-center"
          >
            <CinematicDoorPortal
              project={project}
              isSelected={openDoorId === project.id}
              onSelect={() => handleDoorClick(project.id)}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* ================= 2. PROJECT REVEAL REALM ================= */}
      <AnimatePresence mode="wait">
        {selectedProject && (
          <motion.div
            key={selectedProject.id}
            ref={realmRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-6xl mx-auto mt-12 rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl relative"
            style={{
              backgroundColor: 'var(--primary-background)',
              color: 'var(--primary-text)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {/* Top Navigation Bar */}
            <div
              className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center space-x-3">
                <Magnetic strength={0.25}>
                  <button
                    onClick={() => setOpenDoorId(null)}
                    data-cursor="magnetic"
                    className="px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-opacity hover:opacity-85 cursor-pointer flex items-center space-x-1.5"
                    style={{
                      backgroundColor: 'var(--button-secondary)',
                      color: 'var(--button-secondary-text)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <span>←</span>
                    <span>Back to Doors</span>
                  </button>
                </Magnetic>

                <span className="text-[11px] font-mono tracking-wider uppercase" style={{ color: 'var(--muted-text)' }}>
                  Door 0{selectedProject.number} • {selectedProject.category}
                </span>
              </div>

              {/* Prev / Next Door Navigation */}
              <div className="flex items-center space-x-2">
                <Magnetic strength={0.2}>
                  <button
                    onClick={() => handleNavigateProject('prev')}
                    data-cursor="magnetic"
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-opacity hover:opacity-85 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--button-secondary)',
                      color: 'var(--button-secondary-text)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    ‹ Prev Door
                  </button>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <button
                    onClick={() => handleNavigateProject('next')}
                    data-cursor="magnetic"
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium transition-opacity hover:opacity-85 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--button-secondary)',
                      color: 'var(--button-secondary-text)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    Next Door ›
                  </button>
                </Magnetic>
              </div>
            </div>

            {/* ========================================================================= */}
            {/* DOOR 01: HEALTHCARE PROJECTS (Prime Healthcares & eVitals RPM)             */}
            {/* ========================================================================= */}
            {selectedProject.id === 'rpm-ai' ? (
              <div className="py-6 sm:py-8 space-y-8">
                <div className="max-w-2xl">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight font-sans" style={{ color: 'var(--primary-text)' }}>
                    Healthcare Web Platforms
                  </h3>
                  <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: 'var(--secondary-text)' }}>
                    Two live healthcare websites built for medical consulting and remote patient monitoring.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                  {healthcareProjects.map((project, idx) => (
                    <div
                      key={project.id}
                      className="rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all shadow-sm hover:shadow-md"
                      style={{
                        backgroundColor: 'var(--card-background)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="space-y-5">
                        {/* Clean Editorial Card Top Bar */}
                        <div
                          className="flex items-center justify-between pb-4"
                          style={{ borderBottom: '1px solid var(--border-subtle)' }}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span
                              className="text-xs font-mono font-bold px-2 py-0.5 rounded-xs"
                              style={{
                                backgroundColor: 'var(--accent-light)',
                                color: 'var(--accent-text)',
                              }}
                            >
                              0{idx + 1}
                            </span>
                            <span className="text-xs font-mono tracking-wide" style={{ color: 'var(--muted-text)' }}>
                              {project.preview.domain}
                            </span>
                          </div>
                          <span className="inline-flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-600 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Live</span>
                          </span>
                        </div>

                        {/* Project Title & Summary */}
                        <div>
                          <h4 className="text-xl sm:text-2xl font-bold font-sans tracking-tight" style={{ color: 'var(--primary-text)' }}>
                            {project.name}
                          </h4>
                          <span className="text-xs font-semibold block mt-1" style={{ color: 'var(--accent-text)' }}>
                            {project.subtitle}
                          </span>
                          <p className="text-xs sm:text-sm mt-3 leading-relaxed font-sans" style={{ color: 'var(--secondary-text)' }}>
                            {project.description}
                          </p>
                        </div>

                        {/* Key Highlights */}
                        <div className="space-y-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                          {project.preview.points.map((pt, pIdx) => (
                            <div key={pIdx} className="flex items-center space-x-2.5 text-xs" style={{ color: 'var(--secondary-text)' }}>
                              <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent-color)' }} />
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[10.5px] font-mono rounded-sm"
                              style={{
                                backgroundColor: 'var(--card-subtle-background)',
                                color: 'var(--secondary-text)',
                                border: '1px solid var(--border-subtle)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 mt-6 flex items-center justify-between" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                        <Magnetic strength={0.25}>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="magnetic"
                            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-opacity hover:opacity-90 shadow-sm"
                            style={{
                              backgroundColor: 'var(--button-primary)',
                              color: 'var(--button-text)',
                              border: '1px solid var(--button-border)',
                            }}
                          >
                            <span>Visit Website</span>
                            <span className="text-sm">↗</span>
                          </a>
                        </Magnetic>

                        <span className="text-[10px] font-mono" style={{ color: 'var(--muted-text)' }}>
                          {project.preview.domain}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : selectedProject.id === 'leadlens' ? (
              /* ========================================================================= */
              /* DOOR 02: TWO FULL-STACK WEB APPS (LeadLens & Gym Management System)       */
              /* ========================================================================= */
              <div className="py-6 sm:py-8 space-y-8">
                
                {/* Header Section */}
                <div className="max-w-3xl">
                  <span className="text-[11px] font-mono tracking-widest uppercase font-semibold block mb-1" style={{ color: 'var(--accent-text)' }}>
                    FULL-STACK WEB PLATFORMS
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight font-sans" style={{ color: 'var(--primary-text)' }}>
                    Full-Stack Web Applications
                  </h3>
                  <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: 'var(--secondary-text)' }}>
                    Two full-stack web apps built with Next.js, Redis queues, ASP.NET Core, and React.
                  </p>
                </div>

                {/* 2 Clean & Balanced Web App Project Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                  {webAppProjects.map((project, idx) => (
                    <div
                      key={project.id}
                      className="rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all shadow-sm hover:shadow-md"
                      style={{
                        backgroundColor: 'var(--card-background)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="space-y-5">
                        {/* Clean Editorial Card Top Bar */}
                        <div
                          className="flex items-center justify-between pb-4"
                          style={{ borderBottom: '1px solid var(--border-subtle)' }}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span
                              className="text-xs font-mono font-bold px-2 py-0.5 rounded-xs"
                              style={{
                                backgroundColor: 'var(--accent-light)',
                                color: 'var(--accent-text)',
                              }}
                            >
                              0{idx + 1}
                            </span>
                            <span className="text-xs font-mono tracking-wide" style={{ color: 'var(--muted-text)' }}>
                              {project.preview.domain}
                            </span>
                          </div>
                          <span className="inline-flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-600 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Web App</span>
                          </span>
                        </div>

                        {/* Project Titles & Description */}
                        <div>
                          <h4 className="text-xl sm:text-2xl font-bold font-sans tracking-tight" style={{ color: 'var(--primary-text)' }}>
                            {project.name}
                          </h4>
                          <span className="text-xs font-semibold block mt-1" style={{ color: 'var(--accent-text)' }}>
                            {project.subtitle}
                          </span>
                          <p className="text-xs sm:text-sm mt-3 leading-relaxed font-sans" style={{ color: 'var(--secondary-text)' }}>
                            {project.description}
                          </p>
                        </div>

                        {/* Key System Capabilities */}
                        <div className="space-y-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                          {project.keyFeatures.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start space-x-2.5 text-xs" style={{ color: 'var(--secondary-text)' }}>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                              <span className="leading-snug">{feat}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold block mb-1.5" style={{ color: 'var(--muted-text)' }}>
                            TECH STACK:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-0.5 text-[10.5px] font-mono rounded-sm"
                                style={{
                                  backgroundColor: 'var(--card-subtle-background)',
                                  color: 'var(--secondary-text)',
                                  border: '1px solid var(--border-subtle)',
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Action Links: Visit Web App & GitHub Source */}
                      <div className="pt-6 mt-6 flex flex-wrap items-center justify-between gap-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                        <Magnetic strength={0.25}>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="magnetic"
                            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-opacity hover:opacity-90 shadow-sm"
                            style={{
                              backgroundColor: 'var(--button-primary)',
                              color: 'var(--button-text)',
                              border: '1px solid var(--button-border)',
                            }}
                          >
                            <span>{project.id === 'leadlens' ? 'Visit Web App' : 'View Project'}</span>
                            <span className="text-sm">↗</span>
                          </a>
                        </Magnetic>

                        <Magnetic strength={0.25}>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="magnetic"
                            className="text-xs font-mono transition-opacity hover:opacity-80 flex items-center space-x-1"
                            style={{ color: 'var(--accent-text)' }}
                          >
                            <span>GitHub Source</span>
                            <span>↗</span>
                          </a>
                        </Magnetic>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ) : selectedProject.id === 'avatar-chat' ? (
              /* ========================================================================= */
              /* DOOR 04: CLEAN & MINIMAL PRODUCTION PROJECTS                              */
              /* ========================================================================= */
              <div className="py-6 sm:py-8 space-y-8">
                
                {/* Clean Header */}
                <div className="max-w-2xl">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight font-sans" style={{ color: 'var(--primary-text)' }}>
                    AI Voice &amp; Data Systems
                  </h3>
                  <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: 'var(--secondary-text)' }}>
                    Two live apps: a browser voice AI avatar and a 2M+ Medicare provider search tool.
                  </p>
                </div>

                {/* 2 Clean & Minimal Project Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                  {door4Projects.map((project, idx) => (
                    <div
                      key={project.id}
                      className="rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all shadow-sm hover:shadow-md"
                      style={{
                        backgroundColor: 'var(--card-background)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="space-y-5">
                        {/* Clean Editorial Card Top Bar */}
                        <div
                          className="flex items-center justify-between pb-4"
                          style={{ borderBottom: '1px solid var(--border-subtle)' }}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span
                              className="text-xs font-mono font-bold px-2 py-0.5 rounded-xs"
                              style={{
                                backgroundColor: 'var(--accent-light)',
                                color: 'var(--accent-text)',
                              }}
                            >
                              0{idx + 1}
                            </span>
                            <span className="text-xs font-mono tracking-wide" style={{ color: 'var(--muted-text)' }}>
                              {project.preview.domain}
                            </span>
                          </div>
                          <span className="inline-flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-600 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Live</span>
                          </span>
                        </div>

                        {/* Project Details */}
                        <div>
                          <h4 className="text-xl sm:text-2xl font-bold font-sans tracking-tight" style={{ color: 'var(--primary-text)' }}>
                            {project.name}
                          </h4>
                          <span className="text-xs font-semibold block mt-1" style={{ color: 'var(--accent-text)' }}>
                            {project.subtitle}
                          </span>
                          <p className="text-xs sm:text-sm mt-3 leading-relaxed font-sans" style={{ color: 'var(--secondary-text)' }}>
                            {project.description}
                          </p>
                        </div>

                        {/* Key Highlights */}
                        <div className="space-y-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                          {project.keyFeatures.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start space-x-2.5 text-xs" style={{ color: 'var(--secondary-text)' }}>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                              <span className="leading-snug">{feat}</span>
                            </div>
                          ))}
                        </div>

                        {/* Minimal Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[10.5px] font-mono rounded-xs"
                              style={{
                                backgroundColor: 'var(--card-subtle-background)',
                                color: 'var(--secondary-text)',
                                border: '1px solid var(--border-subtle)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                      </div>

                      {/* Clean Action Footer: One Simple Visit Website Button */}
                      <div className="pt-6 mt-6 flex items-center justify-between" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                        <Magnetic strength={0.25}>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="magnetic"
                            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-opacity hover:opacity-90 shadow-sm"
                            style={{
                              backgroundColor: 'var(--button-primary)',
                              color: 'var(--button-text)',
                              border: '1px solid var(--button-border)',
                            }}
                          >
                            <span>Visit Website</span>
                            <span className="text-sm">↗</span>
                          </a>
                        </Magnetic>

                        <Magnetic strength={0.25}>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="magnetic"
                            className="text-xs font-mono transition-opacity hover:opacity-80 flex items-center space-x-1"
                            style={{ color: 'var(--accent-text)' }}
                          >
                            <span>GitHub</span>
                            <span>↗</span>
                          </a>
                        </Magnetic>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ) : (
              /* ========================================================================= */
              /* DOOR 03: AGENTIC AI SYSTEMS (AI Software Company & AI Job Tracker)        */
              /* ========================================================================= */
              <div className="py-6 sm:py-8 space-y-8">
                
                {/* Clean Header */}
                <div className="max-w-3xl">
                  <span className="text-[11px] font-mono tracking-widest uppercase font-semibold block mb-1" style={{ color: 'var(--accent-text)' }}>
                    AGENTIC AI • MULTI-AGENT PLATFORMS
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight font-sans" style={{ color: 'var(--primary-text)' }}>
                    Agentic AI Systems
                  </h3>
                  <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: 'var(--secondary-text)' }}>
                    Two AI agent projects: an automated website builder and an AI job application tracker.
                  </p>
                </div>

                {/* 2-Column Showcase Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                  {door3Projects.map((project, idx) => (
                    <div
                      key={project.id}
                      className="rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all shadow-sm hover:shadow-md"
                      style={{
                        backgroundColor: 'var(--card-background)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="space-y-5">
                        {/* Clean Editorial Card Top Bar */}
                        <div
                          className="flex items-center justify-between pb-4"
                          style={{ borderBottom: '1px solid var(--border-subtle)' }}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span
                              className="text-xs font-mono font-bold px-2 py-0.5 rounded-xs"
                              style={{
                                backgroundColor: 'var(--accent-light)',
                                color: 'var(--accent-text)',
                              }}
                            >
                              0{idx + 1}
                            </span>
                            <span className="text-xs font-mono tracking-wide" style={{ color: 'var(--muted-text)' }}>
                              {project.repoLabel}
                            </span>
                          </div>
                          <span className="inline-flex items-center space-x-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-600 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>{project.statusLabel}</span>
                          </span>
                        </div>

                        {/* Project Details */}
                        <div>
                          <h4 className="text-xl sm:text-2xl font-bold font-sans tracking-tight" style={{ color: 'var(--primary-text)' }}>
                            {project.name}
                          </h4>
                          <span className="text-xs font-semibold block mt-1" style={{ color: 'var(--accent-text)' }}>
                            {project.subtitle}
                          </span>
                          <p className="text-xs sm:text-sm mt-3 leading-relaxed font-sans" style={{ color: 'var(--secondary-text)' }}>
                            {project.description}
                          </p>
                        </div>

                        {/* Core Architecture Highlights */}
                        <div className="space-y-2">
                          {project.highlights.map((item) => (
                            <div
                              key={item.title}
                              className="p-3 rounded-lg space-y-0.5"
                              style={{
                                backgroundColor: 'var(--card-subtle-background)',
                                border: '1px solid var(--border-subtle)',
                              }}
                            >
                              <span className="text-xs font-semibold block" style={{ color: 'var(--primary-text)' }}>
                                {item.title}
                              </span>
                              <p className="text-[11px] leading-relaxed" style={{ color: 'var(--secondary-text)' }}>
                                {item.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 text-[10.5px] font-mono rounded-xs"
                              style={{
                                backgroundColor: 'var(--card-subtle-background)',
                                color: 'var(--secondary-text)',
                                border: '1px solid var(--border-subtle)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                      </div>

                      {/* Footer */}
                      <div className="pt-6 mt-6 flex items-center justify-between gap-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                        {project.liveUrl ? (
                          <Magnetic strength={0.25}>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="magnetic"
                              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-opacity hover:opacity-90 shadow-sm"
                              style={{
                                backgroundColor: 'var(--button-primary)',
                                color: 'var(--button-text)',
                                border: '1px solid var(--button-border)',
                              }}
                            >
                              <span>Visit Live App</span>
                              <span className="text-sm">↗</span>
                            </a>
                          </Magnetic>
                        ) : project.githubUrl ? (
                          <Magnetic strength={0.25}>
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="magnetic"
                              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-opacity hover:opacity-90 shadow-sm"
                              style={{
                                backgroundColor: 'var(--button-primary)',
                                color: 'var(--button-text)',
                                border: '1px solid var(--button-border)',
                              }}
                            >
                              <span>View on GitHub</span>
                              <span className="text-sm">↗</span>
                            </a>
                          </Magnetic>
                        ) : (
                          <span
                            className="inline-flex items-center px-3.5 py-2 rounded-md text-[11px] font-mono uppercase tracking-wider"
                            style={{
                              backgroundColor: 'var(--accent-light)',
                              color: 'var(--accent-text)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            {project.footerNote}
                          </span>
                        )}

                        <span className="text-xs font-mono" style={{ color: 'var(--muted-text)' }}>
                          {project.repoLabel}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* Bottom Quick Switcher Footer */}
            <div
              className="mt-8 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{
                borderTop: '1px solid var(--border-subtle)',
                color: 'var(--muted-text)',
              }}
            >
              <span>Doors Gallery:</span>
              <div className="flex flex-wrap items-center gap-2">
                {projectsList.map((p) => {
                  const isActive = openDoorId === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setOpenDoorId(p.id)}
                      data-cursor="pointer"
                      className="px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--button-primary)' : 'var(--button-secondary)',
                        color: isActive ? 'var(--button-text)' : 'var(--button-secondary-text)',
                        border: '1px solid var(--border-subtle)',
                        fontWeight: isActive ? 600 : 500,
                      }}
                    >
                      Door 0{p.number}
                    </button>
                  );
                })}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProjectDoorsGallery;
