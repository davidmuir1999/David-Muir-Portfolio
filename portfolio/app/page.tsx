"use client";

import {
  Mail,
  FileText,
  ExternalLink,
  Code2,
  Key,
  Quote,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { Avatar } from "@/src/components/Avatar";
import { CVModal } from "@/src/components/CVModal";
import { SectionNav } from "@/src/components/SectionNav";
import { ThemeToggle } from "@/src/components/ThemeToggle";
import { useState } from "react";
import { motion, MotionConfig, Variants, useScroll } from "framer-motion";

// Shows the "Open to new roles" badge in the sidebar. Set to false once you've found your next role.
const OPEN_TO_WORK = true;

const EMAIL = "davidmuir1999@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/david-muir-07b41a193/";
const GITHUB_URL = "https://www.github.com/davidmuir1999";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const sectionReveal = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-100px" },
} as const;

type IconProps = { size?: number; className?: string };

const GithubIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const sections = [
  { id: "experience", label: "Experience" },
  { id: "project", label: "Project" },
  { id: "recommendations", label: "Recommendations" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const highlights = [
  { value: "5 yrs", label: "Building software for regulated industries" },
  { value: "+40%", label: "User retention after UX changes I led" },
  { value: "0", label: "Findings in GDPR and WCAG audits" },
  { value: "1st", label: "Class Honours, MEng Biomedical Engineering" },
];

const experience = [
  {
    role: "Software Engineer",
    org: "Legado",
    about:
      "Fintech platform for secure e-signing, document storage and customer communications, used by UK banks and wealth managers.",
    dates: "Sep 2026 – Dec 2026",
    points: [
      "Led development of LegadoSign, the e-signature product, working directly with clients including BMO and Aberdeen.",
      "Built encrypted, auditable data fields for signed documents and led the rollout of new field types.",
      "Added multi-language configuration so clients can send documents in their customers’ own language.",
      "Owned a refactor and migration across all three products, adding Jest and Storybook tests so the codebase could support a growing team.",
    ],
    tags: ["React", "Jest", "Storybook"],
  },
  {
    role: "Developer",
    org: "Hymans Robertson",
    about: "Pensions and actuarial consultancy.",
    dates: "Aug 2023 – Sep 2026",
    points: [
      "Built secure web apps for pension members and identity verification, with role-based access, encryption and automated accessibility testing.",
      "Passed GDPR and WCAG audits with no findings.",
      "Set up site analytics and mapped user journeys. The UX changes that followed raised user retention by 40%.",
      "Ran regular sessions to find what was slowing developers down, then fixed it across CI/CD pipelines, the Azure DevOps board and team communication.",
    ],
    tags: [".NET", "TypeScript", "Azure DevOps"],
  },
  {
    role: "Full Stack Developer",
    org: "Freelance (part-time)",
    about: null,
    dates: "Mar 2022 – Nov 2023",
    points: [
      "Built stock and sales tracking software for independent shops, replacing paper records.",
      "Built fast, mobile-first websites with strong SEO for clients, including an MTV Top 10 artist.",
      "Ran each project end to end, from scoping with the client through to deployment.",
    ],
    tags: ["Next.js"],
  },
  {
    role: "Biomedical Engineer",
    org: "Novosound",
    about: "Medical ultrasound technology company.",
    dates: "Nov 2021 – Aug 2023",
    points: [
      "Built front-end software for medical ultrasound devices used by clinicians, with a focus on speed and reliable error handling.",
      "Worked with engineering teams at Meta and Google to connect our ultrasound hardware to their software.",
      "Promoted from intern to full-time engineer.",
    ],
    tags: [],
  },
  {
    role: "C# Developer (Internship)",
    org: "University of Strathclyde",
    about: null,
    dates: "Jun 2021 – Sep 2021",
    points: [
      "Built real-time 3D digital twins of robotic dental surgery.",
      "Optimised rendering and simulation code so the model kept a smooth frame rate during live procedures.",
    ],
    tags: ["C#", "Unity"],
  },
];

const vitalLinkFeatures = [
  "Automated patient triage",
  "NEWS2 early-warning scoring",
  "Real-time ward board over WebSockets",
  "Role-based access for each clinical role",
  "Timestamped audit trails for every vital, bed move and triage decision",
  "Print-ready PDF handovers for shift changes",
];

const vitalLinkStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Supabase",
  "Prisma",
  "WebSockets",
  "Jest",
  "Playwright",
];

const stack = [
  {
    title: "Frontend",
    dot: "bg-blue-500",
    items: [
      "TypeScript & JavaScript",
      "React & Next.js",
      "Tailwind CSS",
      "Storybook design systems",
    ],
  },
  {
    title: "Backend & Data",
    dot: "bg-emerald-500",
    items: [
      "C# & ASP.NET Core",
      "REST APIs & WebSockets",
      "SQL Server & PostgreSQL",
      "Azure Cosmos DB & Prisma",
    ],
  },
  {
    title: "Delivery & Compliance",
    dot: "bg-purple-500",
    items: [
      "Azure, Azure DevOps & CI/CD",
      "Jest & Playwright",
      "RBAC, encryption & audit trails",
      "GDPR, MHRA & WCAG",
    ],
  },
];

// Quotes are verbatim. Wrap a phrase in **double asterisks** to highlight it.
const recommendations = [
  {
    name: "James Silk",
    title: "Senior Software Engineering Manager",
    org: "Legado",
    context: "Managed David at Legado",
    featured: true,
    paragraphs: [
      "I managed David at Legado. He joined our engineering team as a front-end engineer in September 2026 and quickly became a valued member of the squad building our e-signature product.",
      "What stood out most was how fast he got up to speed. Within a few weeks he was fixing production bugs and had **taken on a significant piece of platform work**: moving our client theming onto a new three-tier design token system. Few people on the team understood that area well. David worked through it carefully, migrating a series of client themes and retiring old ones, and he **became the person others went to with theming questions**.",
      "He also showed he could **own work from start to finish**. He took a new feature for our eSign product, created clearly defined tickets ready for delivery and implemented the front and back end changes.",
      "David communicates well. He asks direct questions when something is unclear, keeps people updated without being asked, and **raises technical concerns openly so the wider team can make good decisions**.",
    ],
  },
  {
    name: "Milo Jones",
    title: "Senior Software Engineer",
    org: "Legado",
    context: "Worked with David on the eSign squad",
    featured: true,
    paragraphs: [
      "I worked closely with David on our eSign squad, where I was one of the senior engineers and saw his work up close. What stood out immediately was how he handled hard problems: one of his first tasks was untangling technical debt in an overly complex part of our front-end design system, something that is tricky even for those of us who know the product well. He took it on with real enthusiasm, **got his head around it remarkably quickly**, and made valuable contributions with very little input from the rest of the team.",
      "He also has a sharp eye and the confidence to use it. On a high-priority piece of work he spotted a conflict between two tasks he had been asked to do, connecting earlier routing work to a new request even though the link was not obvious and he was still new to the codebase. He flagged it tactfully with our head engineer and **saved the team real time**. Add a thoughtful communicator who is proactive, manages his own workload, takes feedback well and carries no ego, and you have an engineer I would happily work with again. David will be an asset to any team.",
    ],
  },
  {
    name: "Frank McKenna",
    title: "Senior Developer",
    org: "Hymans Robertson",
    context: "Managed David for three years",
    featured: false,
    paragraphs: [
      "I managed David for three years at Hymans Robertson, and he was one of those developers **you could hand a problem to and know it would get done properly, with no corners cut**. What stood out most was how he went out of his way to fix whatever was slowing the rest of the team down. He’d be a great addition to any team, and I’d happily work with him again.",
    ],
  },
  {
    name: "Gillian Bell",
    title: "Product Lead",
    org: "Hymans Robertson",
    context: "Worked with David on member-facing apps",
    featured: false,
    paragraphs: [
      "I worked with David on our member-facing apps, and he was **always the developer I wanted in the room**. He really cared about how members actually used what we built, and on top of that, he was easy to work with, patient with non-technical questions, and a really positive presence in the team.",
    ],
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <strong
            key={i}
            className="font-semibold text-slate-900 dark:text-slate-100"
          >
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
      {children}
    </li>
  );
}

function SectionHeading({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={fadeInUp} className="mb-8">
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-2xl font-bold tracking-tight">
        {children}
      </h2>
    </motion.div>
  );
}

export default function Portfolio() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />
      <ThemeToggle />

      <div className="min-h-screen flex flex-col lg:flex-row w-full transition-colors duration-300">
        <motion.aside
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-[30%] lg:fixed lg:top-0 lg:left-0 lg:h-screen px-8 pt-16 pb-8 lg:p-10 xl:p-12 flex flex-col justify-center overflow-y-auto z-10"
        >
          <Avatar />

          {OPEN_TO_WORK && (
            <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to new roles
            </p>
          )}

          <div className="text-center mt-4 mb-8">
            <h1 className="text-4xl font-extrabold tracking-tight mb-1">
              David Muir
            </h1>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">
              Software Engineer · Edinburgh
            </p>
            <motion.p
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
              className="text-2xl xl:text-[1.7rem] leading-tight font-extrabold tracking-tight bg-linear-to-r from-slate-500 via-slate-900 to-slate-500 dark:from-slate-400 dark:via-slate-100 dark:to-slate-400 bg-size-[200%_auto] bg-clip-text text-transparent"
            >
              Secure, auditable software for regulated industries.
            </motion.p>
          </div>

          <SectionNav sections={sections} />

          <div className="flex flex-wrap gap-3 justify-center items-center mt-8">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCVModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-md text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-sm cursor-pointer"
            >
              <FileText size={16} aria-hidden="true" /> CV
            </motion.button>
            <div className="flex items-center gap-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <LinkedinIcon size={20} />
              </a>
            </div>
          </div>
        </motion.aside>

        <main className="w-full lg:w-[70%] lg:ml-[30%] px-8 pb-8 pt-8 lg:p-16 xl:p-24 min-h-screen flex flex-col gap-24 relative overflow-hidden">
          {/* About */}
          <motion.section
            {...sectionReveal}
            variants={fadeInUp}
            aria-label="About"
            className="max-w-2xl lg:mt-24"
          >
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              Built for regulators. Designed for people.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              I build software where mistakes are expensive: e-signatures for
              UK banks and wealth managers, pension and identity-verification
              platforms, and front-end software for medical ultrasound devices.
              Most recently I led development of LegadoSign, working directly
              with clients including BMO and Aberdeen.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              I started out in biomedical engineering, and it still shapes how I
              work. Role-based access, encryption and audit trails go in from
              day one, accessibility is tested automatically, and I work
              directly with clients and stakeholders to turn regulatory
              requirements into software people actually want to use.
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-slate-200 dark:border-slate-800">
              {highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
                    {h.label}
                  </dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.section>

          {/* Experience */}
          <motion.section
            {...sectionReveal}
            variants={staggerContainer}
            aria-labelledby="experience-heading"
            id="experience"
            className="max-w-3xl scroll-mt-16"
          >
            <SectionHeading id="experience-heading" eyebrow="Five years in regulated software">
              Experience
            </SectionHeading>

            <ol className="space-y-12 border-l-2 border-slate-200 dark:border-slate-800 pl-6 ml-3">
              {experience.map((job, i) => {
                const isLatest = i === 0;
                return (
                  <motion.li
                    key={`${job.role}-${job.org}`}
                    variants={fadeInUp}
                    className="relative"
                  >
                    {isLatest ? (
                      <div className="absolute -left-7.75 top-1.5 flex h-3 w-3" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 motion-safe:animate-ping" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-500 ring-4 ring-slate-50 dark:ring-slate-950 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute w-3 h-3 bg-slate-300 dark:bg-slate-700 rounded-full -left-7.75 top-1.5 ring-4 ring-slate-50 dark:ring-slate-950"
                      />
                    )}
                    <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                        {job.role}
                        <span
                          className={`font-medium ${
                            isLatest
                              ? "text-blue-600 dark:text-blue-400"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {" "}
                          · {job.org}
                        </span>
                      </h3>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap mt-1 sm:mt-0">
                        {job.dates}
                      </p>
                    </div>
                    {job.about && (
                      <p className="text-sm italic text-slate-500 dark:text-slate-500 mt-1">
                        {job.about}
                      </p>
                    )}
                    <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2">
                          <span className="text-blue-500 mt-px" aria-hidden="true">
                            ▹
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    {job.tags.length > 0 && (
                      <ul className="flex flex-wrap gap-2 mt-4" aria-label="Technologies">
                        {job.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                );
              })}
            </ol>

            <motion.div
              variants={fadeInUp}
              className="mt-12 ml-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 p-5"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  MEng Biomedical Engineering, First Class Honours
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  University of Strathclyde
                </p>
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                2017 – 2022
              </p>
            </motion.div>
          </motion.section>

          {/* Featured project */}
          <motion.section
            {...sectionReveal}
            variants={fadeInUp}
            aria-labelledby="project-heading"
            id="project"
            className="max-w-3xl scroll-mt-16"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                Featured project
              </p>
              <h2 id="project-heading" className="text-2xl font-bold tracking-tight">
                Vital Link
              </h2>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-xl mb-8 shadow-sm border border-slate-300 dark:border-slate-800 overflow-hidden relative group">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="/Vital-Link-Demo-Loading.png"
                aria-label="Demo of the Vital Link ward board"
                className="w-full h-auto block"
              >
                <source src="/Vital-Link-Demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
            </div>

            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              A live ward management system for NHS staff, built to replace the
              paper whiteboards still used to track patients. I designed it
              around interviews with doctors and nurses, and the ward board
              flags deteriorating patients the moment their vitals change, with
              no page refresh.
            </p>

            <ul className="flex flex-wrap gap-2 mb-6" aria-label="Built with">
              {vitalLinkStack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </ul>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-sm text-slate-700 dark:text-slate-300">
              {vitalLinkFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="text-blue-500" aria-hidden="true">
                    ▹
                  </span>{" "}
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex items-start gap-3 p-4 mb-6 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50">
              <div className="mt-0.5 text-blue-600 dark:text-blue-400">
                <Key size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Want to try each role?
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Demo logins for the Triage Nurse, Ward Manager, Clinical
                  Doctor and Cleaner roles are in the{" "}
                  <a
                    href="https://github.com/davidmuir1999/Vital-Link-Triage-Project#readme"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-2"
                  >
                    project README
                  </a>
                  . Each one sees a different dashboard.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://vitallinkapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
              >
                <ExternalLink size={16} aria-hidden="true" /> Live Demo
              </a>
              <a
                href="https://github.com/davidmuir1999/Vital-Link-Triage-Project"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-slate-300 dark:border-slate-700 rounded-md text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Code2 size={16} aria-hidden="true" /> Source Code
              </a>
            </div>
          </motion.section>

          {/* Recommendations */}
          <motion.section
            {...sectionReveal}
            variants={staggerContainer}
            aria-labelledby="recommendations-heading"
            id="recommendations"
            className="max-w-3xl scroll-mt-16"
          >
            <SectionHeading
              id="recommendations-heading"
              eyebrow="From the people I’ve worked with"
            >
              Recommendations
            </SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map((rec) => (
                <motion.figure
                  key={rec.name}
                  variants={fadeInUp}
                  className={`relative flex flex-col p-6 md:p-8 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm ${
                    rec.featured ? "md:col-span-2" : ""
                  }`}
                >
                  <Quote
                    size={28}
                    aria-hidden="true"
                    className="text-blue-500/30 dark:text-blue-400/30 mb-4 shrink-0"
                  />
                  <blockquote className="space-y-4 text-sm md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed grow">
                    {rec.paragraphs.map((para, i) => (
                      <p key={i}>
                        <Highlighted text={para} />
                      </p>
                    ))}
                  </blockquote>
                  <figcaption className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300"
                    >
                      {initials(rec.name)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {rec.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {rec.title}, {rec.org} · {rec.context}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </motion.section>

          {/* Skills */}
          <motion.section
            {...sectionReveal}
            variants={staggerContainer}
            aria-labelledby="skills-heading"
            id="skills"
            className="max-w-3xl scroll-mt-16"
          >
            <SectionHeading id="skills-heading">Technical Stack</SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stack.map((group) => (
                <motion.div
                  key={group.title}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-sm"
                >
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${group.dot}`}
                      aria-hidden="true"
                    ></span>{" "}
                    {group.title}
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section
            {...sectionReveal}
            variants={fadeInUp}
            aria-labelledby="contact-heading"
            id="contact"
            className="max-w-3xl scroll-mt-16"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-8 md:p-12 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4"
              >
                Let’s talk.
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-8">
                {OPEN_TO_WORK
                  ? "I’m looking for my next software engineering role, on products where security, auditability and accessibility matter. If you’re hiring, or just want to talk through Vital Link, email is the quickest way to reach me."
                  : "Whether it’s about a role, a project or Vital Link, email is the quickest way to reach me."}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <Mail size={16} aria-hidden="true" /> {EMAIL}
                </a>
                <a
                  href="/David-Muir-CV.pdf"
                  download
                  className="flex items-center gap-2 px-5 py-3 border border-slate-300 dark:border-slate-700 rounded-md text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Download size={16} aria-hidden="true" /> Download CV
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border border-slate-300 dark:border-slate-700 rounded-md text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" className="-ml-1 opacity-60" />
                </a>
              </div>
            </div>
          </motion.section>

          <footer className="max-w-3xl text-xs text-slate-500 dark:text-slate-500 pb-8">
            © {new Date().getFullYear()} David Muir · Built with Next.js and
            Tailwind CSS
          </footer>

          <CVModal
            isOpen={isCVModalOpen}
            onClose={() => setIsCVModalOpen(false)}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
