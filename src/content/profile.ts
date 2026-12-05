export interface Responsibility {
  title: string;
  children?: string[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  date: string;
  url?: string;
  description: string;
  responsibilities: Responsibility[];
}

export const profile = {
  name: "Hazem Hamdy",
  title: "Senior Frontend Engineer | Full-Stack & AI Solutions",
  location: "Giza, Egypt",
  email: "hazemhamdy117@gmail.com",
  phone: "+201120922588",
  links: {
    linkedin: "https://www.linkedin.com/in/hazemhamdyabdo/",
    github: "https://github.com/hazemhamdyabdo",
    portfolio: "/",
    resume: "/Hazem-Hamdy-Full-Stack-Developer.pdf",
    whatsapp:
      "https://wa.me/201120922588?text=Hi%20Hazem%2C%20I%20came%20from%20your%20portfolio%20site%20and%20would%20like%20to%20chat%20about%20a%20opportunity.",
  },
  summary:
    "Senior Frontend Engineer with nearly 5 years of experience building scalable, high-performance web applications with React, Next.js, Vue.js, and TypeScript, now extending into full-stack and AI engineering with NestJS, RAG systems, AI agents, and n8n automation. Currently building an AI-powered omnichannel communication platform at Ayvo.ai. Specialized in frontend architecture, reusable component systems, BFF layers, and large-scale migrations.",
  highlight:
    "Frontend architecture, full-stack AI products, real-time interfaces, and scalable component systems.",
  education: {
    degree: "Bachelor of Mass Communication",
    school: "Helwan University — Cairo",
    date: "Sep 2017 — Jun 2021",
  },
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
  skillGroups: [
    {
      label: "Core",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "REST APIs",
        "GraphQL",
        "WebSockets",
      ],
    },
    {
      label: "Frameworks",
      items: [
        "React",
        "Next.js",
        "React Router",
        "Vue.js",
        "Nuxt.js",
        "React Native",
      ],
    },
    {
      label: "AI & Automation",
      items: [
        "Vercel AI SDK",
        "RAG",
        "AI Agents",
        "n8n",
        "pgvector",
        "Qdrant",
      ],
    },
    {
      label: "Backend",
      items: [
        "NestJS",
        "tRPC",
        "Hono",
        "Bun",
        "Prisma",
        "PostgreSQL",
        "Redis",
      ],
    },
    {
      label: "Styling & UI",
      items: ["Tailwind CSS", "Shadcn", "Radix UI", "Vuetify", "PrimeVue"],
    },
    {
      label: "State",
      items: ["TanStack Query", "Redux", "Zustand", "Pinia", "Vuex"],
    },
    {
      label: "Testing",
      items: ["Vitest", "Jest", "Cypress", "Storybook", "MSW"],
    },
    {
      label: "Architecture",
      items: ["Multi-tenant SaaS", "BFF", "SPA", "SSR", "Monorepos"],
    },
    {
      label: "Data Visualization",
      items: [
        "Highcharts",
        "Chart.js",
        "Three.js",
        "MapLibre",
        "Leaflet",
        "Deck.gl",
      ],
    },
  ],
} as const;

export const experience: Experience[] = [
  {
    title: "Full-Stack Developer",
    company: "Ayvo",
    location: "Remote",
    date: "Jul 2026 – Present",
    url: "https://ayvo.ai/",
    description:
      "AI-powered omnichannel communication and automation platform that unifies team chat, customer support, social channels, and external systems such as CRM and ERP.",
    responsibilities: [
      {
        title:
          "Building Ayvo, an AI-powered omnichannel hub for team chat, customer support, and social media (Facebook, Instagram, WhatsApp, Messenger).",
      },
      {
        title:
          "Owning end-to-end delivery as the sole engineer across web (React, Next.js, Vue.js), mobile (React Native), and NestJS/tRPC backend services.",
      },
      {
        title:
          "Building AI-driven workflows with n8n and LLMs: auto-replies, message classification, spam filtering, and routing important conversations.",
      },
      {
        title:
          "Developing RAG-based assistants and tool-using AI agents with the Vercel AI SDK and pgvector, staying model-agnostic across LLM providers.",
      },
      {
        title:
          "Leading Mojtama, a multi-tenant property-management platform: resident mobile app, admin dashboard, public website, and Bun + Hono/tRPC API.",
      },
      {
        title:
          "Delivering Mojtama features end to end across properties, residents, visitors, payments, documents, service requests, and community chat.",
      },
      {
        title:
          "Securing resident data with Better Auth, multi-tenant access control, and integrations with AWS S3/SES, Twilio, Firebase, and Redis workers.",
      },
    ],
  },
  {
    title: "Senior Frontend Developer",
    company: "Wakeb_Data",
    location: "Egypt",
    date: "Jul 2024 – Aug 2026",
    url: "https://wakeb.tech/",
    description:
      "AI and data company building enterprise platforms for visualization, analytics, and intelligent applications. Frontend work centers on Vue.js, TypeScript, maps, charts, and real-time interfaces.",
    responsibilities: [
      {
        title:
          "Designed and developed complex frontend systems using Vue.js and TypeScript.",
      },
      {
        title:
          "Built advanced data visualization interfaces with interactive maps and charts.",
      },
      {
        title:
          "Implemented real-time data streaming and socket-based features.",
      },
      {
        title:
          "Architected scalable UI structures for enterprise business platforms.",
      },
      {
        title:
          "Built a reusable map component package used across multiple company products.",
      },
      {
        title:
          "Mentored mid-level developers and supported engineering best practices.",
      },
      {
        title:
          "Collaborated with backend and design teams to ship high-quality user experiences.",
      },
    ],
  },
  {
    title: "Frontend Developer",
    company: "HectarApp",
    location: "Saudi Arabia",
    date: "Mar 2024 – Oct 2024",
    url: "https://hectarplus.io/",
    description:
      "Integrated real-estate operations and property management platform with a control panel for day-to-day business workflows.",
    responsibilities: [
      {
        title:
          "Built reusable component systems to improve development speed and maintainability.",
      },
      {
        title:
          "Implemented unit testing for components and utilities using Vitest.",
      },
      {
        title: "Managed and improved CI/CD pipelines using GitHub Actions.",
      },
      {
        title: "Conducted code reviews and supported junior developers.",
      },
      {
        title:
          "Optimized application performance through improved architecture and best practices.",
      },
    ],
  },
  {
    title: "Frontend Web Developer",
    company: "MegaSoft",
    location: "Cairo, Egypt · Remote",
    date: "May 2022 – Mar 2024",
    url: "https://www.megasoft.com.eg/",
    description:
      "IT consulting studio shipping modern Vue/Nuxt products for clients—including Payiano, a digital payments platform. Work covered SPA and SSR delivery, REST integrations, and frontend modernization.",
    responsibilities: [
      {
        title:
          "Collaborated with a team of developers to integrate RESTful APIs into web applications.",
      },
      {
        title:
          "Utilized JavaScript, Vue.js, Tailwind CSS, and Nuxt.js to develop cutting-edge web applications.",
      },
      {
        title:
          "Implemented a responsive, mobile-first approach across platforms.",
      },
      {
        title:
          "Assessed UX and UI designs for technical feasibility and polished user experience.",
      },
      {
        title:
          "Delivered polished SPA, SSR, and static pages, including client work for Payiano.",
      },
      {
        title: "Led major frontend modernization initiatives:",
        children: [
          "Migrated Vue 2 → Vue 3",
          "Replaced Webpack with Vite for faster builds and better DX",
        ],
      },
    ],
  },
  {
    title: "Frontend Developer",
    company: "ITGoals",
    location: "Riyadh, Saudi Arabia · Remote",
    date: "Jan 2022 – May 2022",
    url: "https://itgoals.com/",
    description:
      "Software outsourcing partner delivering e-commerce, booking, and real-estate web products for business clients.",
    responsibilities: [
      {
        title:
          "Developed web applications including e-commerce, booking systems, and real estate platforms.",
      },
      {
        title:
          "Built reusable UI components such as data tables, form wizards, and shared utilities.",
      },
      {
        title:
          "Implemented data visualization using Highcharts, AmCharts, and Chart.js.",
      },
      {
        title: "Conducted code reviews and supported junior developers.",
      },
      {
        title:
          "Worked closely with design teams to deliver consistent, user-friendly interfaces.",
      },
    ],
  },
];
