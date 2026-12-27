export interface IWorkExperience {
  company: string;
  companyUrl?: string;
  projectUrl?: string;
  position: string;
  period: string;
  responsibilities: string[];
  shortDescription?: string;
}

export const UserWorkExperienceData: IWorkExperience[] = [
  {
    company: "Blinqpay",
    position: "Frontend engineer",
    companyUrl: "https://blinqpay.com",
    period: "june 2026 – present",
    shortDescription:
      "engineering embedded finance portals, investment platforms, the Qwid brand website, and FX rate distribution systems",
    responsibilities: [
      "architected core modules for the Embedded Finance Admin portal (partners, customers, virtual accounts, KYC) and engineered the Rate Pusher app for centralized FX rate aggregation and markup distribution.",
      "built main features for the Investment web platform, including liquidations management, wallet integrations, analytics tracking, and investor detail dashboards.",
      "developed the Qwid brand website and integrated secure onboarding and 2FA authentication flows for the Qwid Partner Portal.",
    ],
  },
  {
    company: "Korvix Event",
    position: "Full-Stack lead engineer",
    period: "january 2026 – june 2026",
    responsibilities: [
      "engineered an event ticketing platform with real-time QR code validation and integrated Paystack payment processing with webhook handlers for ticket distribution.",
      "architected a multi-role dashboard ecosystem (User, Organizer, Admin, Support) featuring permission controls, livestreaming, seat mapping, and VIP table management.",
      "built serverless infrastructure via Supabase Edge Functions for transactional services, managing the entire database design, security policies, and deployment lifecycle.",
    ],
  },
  {
    company: "Openhealth",
    position: "Frontend engineer (internship)",
    companyUrl: "https://openhealthcoop.com",
    period: "april 2025 – june 2025",
    shortDescription:
      "worked on major frontend revamp and internal tools during a 3-month internship",
    responsibilities: [
      "migrated the frontend codebase from Create React App (CRA) to Vite, improving build speed and development workflow.",
      "redesigned and developed the landing page, user dashboard, and admin dashboard using React and Tailwind CSS.",
      "developed an interactive chatbot interface and collaborated with backend developers to secure and integrate endpoints.",
      "provided UI/UX suggestions to improve accessibility, user experience, and modern frontend best practices.",
    ],
  },

  {
    company: "Freelance, onegrowth",
    position: "Full-Stack developer",
    companyUrl: "http://one-growth.com/",
    period: "february 2026 – march 2026",
    shortDescription:
      "delivered tailored web applications for clients as a freelance developer",
    responsibilities: [
      "designed and built a high-performance landing page, Super Admin panel, and User Dashboard using Next.js and Tailwind CSS.",
      "developed the backend architecture using Node.js, Prisma, and database systems, implementing automated newsletters and Puppeteer-driven PDF generation.",
      "managed the entire product lifecycle from initial design and database schemas to production deployment.",
    ],
  },
];
