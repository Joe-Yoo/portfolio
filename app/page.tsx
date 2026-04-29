import Link from "next/link";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";
import { ShineBorder } from "@/components/ui/shine-border";
import { BorderBeam } from "@/components/ui/border-beam";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 flex flex-col gap-16">

      {/* Bio + Interests */}
      <section className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex flex-col gap-4 lg:flex-1">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Hi, I&apos;m Joe Yoo
          </h1>
          <p className="text-slate-600 leading-relaxed dark:text-slate-400">
            I&apos;m a Computer Science graduate student at Georgia Tech pursuing an M.S. in Visual Analytics,
            with a B.S. in CS focused on Systems &amp; Architecture and Information Internetworks.
            I enjoy building full-stack applications, data visualization tools, and scalable backend systems.
            Previously interned at Millennium Management and currently open to new opportunities.
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            {['Data Visualization', 'Full-Stack Dev', 'Systems', 'Mobile Apps'].map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:w-120">
          <Terminal>
            <TypingAnimation>&gt; ./run.sh joe-yoo.exe 2026-04-27 init</TypingAnimation>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Pouring some coffee</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Creating visualizations</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Deploying updates to website</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Napping…</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ …</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Rebooting</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Practicing the piano</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Jogging two miles</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Building a house in creative</AnimatedSpan>
            <AnimatedSpan className="text-teal-500" transition={{ duration: 0.7 }}>✔ Going to bed</AnimatedSpan>
            <AnimatedSpan className="text-blue-400">
              <span>ℹ Created 1 file:</span>
              <span className="pl-2">- day_activities/2026-04-27.txt</span>
            </AnimatedSpan>
            <TypingAnimation className="text-slate-400">Successfully compiled today&apos;s activities.</TypingAnimation>
          </Terminal>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">Tech Stack</h2>
        <div className="flex flex-col gap-3">
          {[
            { category: 'Languages', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'C', 'C++', 'C#', 'SQL', 'HTML', 'CSS'] },
            { category: 'Frameworks', items: ['React', 'React Native', 'Node.js', 'Flask', 'D3.js', 'PySpark', 'NumPy', 'Firebase'] },
            { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'GCP', 'Figma', 'Tableau', 'Spring Boot', 'Expo'] },
          ].map(({ category, items }) => (
            <div key={category} className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-4">
              <span className="w-24 shrink-0 text-sm font-medium text-slate-400 dark:text-slate-500 pt-0.5">
                {category}
              </span>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-teal-50 px-2.5 py-1 text-sm font-medium text-teal-700 dark:bg-teal-950/60 dark:text-teal-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">Education</h2>
        <div className="relative overflow-hidden rounded-xl border border-slate-900 p-5 dark:border-slate-700">
          <ShineBorder shineColor={["#0d9488", "#14b8a6", "#5eead4"]} duration={10} />
          <div className="flex items-start justify-between gap-4">
            <p className="font-semibold text-slate-900 dark:text-slate-50">Georgia Institute of Technology</p>
            <span className="shrink-0 text-sm text-slate-400">Atlanta, GA</span>
          </div>
          <div className="mt-2 flex flex-col gap-1">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                M.S. in Computer Science — Specialization in Visual Analytics
              </p>
              <span className="shrink-0 text-sm text-slate-400">Aug. 2025 – May 2026</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                B.S. in Computer Science — Threads in System &amp; Architecture and Information Internetworks
              </p>
              <span className="shrink-0 text-sm text-slate-400">Aug. 2021 – May 2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">Work Experience</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              company: 'Millennium Management, LLC',
              location: 'Miami, FL',
              roles: [
                {
                  title: 'LEaD: IT Engineer Intern',
                  period: 'Jun. 2025 – Aug. 2025',
                  bullets: [
                    'Maintained a database warehouse with millions of security records to enable low-latency access for portfolio managers.',
                    'Engineered Java tools to automate data retrieval from financial data vendors ensuring up-to-date market data for analytics.',
                    'Reduced hours of manual data updates through automation, enabling faster access to accurate data for portfolio decision-making.',
                  ],
                },
                {
                  title: 'LEaD: Software Engineer Intern',
                  period: 'Jun. 2024 – Aug. 2024',
                  bullets: [
                    'Developed Python tools to monitor Kafka message flow and visualize real-time performance across millions of security records.',
                    'Enabled the team to identify system bottlenecks and implement performance improvements.',
                    'Authored system architecture documentation in Markdown to improve developer onboarding and knowledge transfer.',
                  ],
                },
              ],
            },
            {
              company: 'BCS Royal International Corp.',
              location: 'Queens, NY',
              roles: [
                {
                  title: 'Software Engineer Intern',
                  period: 'Jun. 2022 – Aug. 2022',
                  bullets: [
                    'Resolved iPad app resolution issues and redesigned the desktop UI menu for improved usability.',
                    "Enhanced the iPad app's sales report with detailed analytics and automated PDF summaries for brand reporting.",
                  ],
                },
              ],
            },
          ].map(({ company, location, roles }) => (
            <div key={company} className="relative overflow-hidden rounded-xl border border-slate-900 p-5 dark:border-slate-700">
              <ShineBorder shineColor={["#0d9488", "#14b8a6", "#5eead4"]} duration={12} />
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="font-semibold text-slate-900 dark:text-slate-50">{company}</p>
                <span className="shrink-0 text-sm text-slate-400">{location}</span>
              </div>
              <div className="flex flex-col gap-4">
                {roles.map(({ title, period, bullets }) => (
                  <div key={title}>
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-medium text-teal-700 italic dark:text-teal-400">{title}</p>
                      <span className="shrink-0 text-sm text-slate-400">{period}</span>
                    </div>
                    <ul className="mt-2 flex flex-col gap-1.5 list-disc list-inside">
                      {bullets.map((b) => (
                        <li key={b} className="text-sm text-slate-600 dark:text-slate-400">{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Extracurriculars / Leadership */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">Extracurriculars &amp; Leadership</h2>
        <div className="relative overflow-hidden rounded-xl border border-slate-900 p-5 dark:border-slate-700">
          <ShineBorder shineColor={["#0d9488", "#14b8a6", "#5eead4"]} duration={14} />
          <div className="flex items-start justify-between gap-4 mb-3">
            <p className="font-semibold text-slate-900 dark:text-slate-50">Georgia Institute of Technology</p>
            <span className="shrink-0 text-sm text-slate-400">Atlanta, GA</span>
          </div>
          <div className="flex flex-col gap-4">
            {[
              {
                title: 'Head Teaching Assistant — Data Structures & Algorithms',
                period: 'Aug. 2024 – May 2025',
                bullets: [
                  'Supported 50+ TAs and 1,000+ students each semester; led exam design, grading, and large-scale instructional support.',
                  'Delivered substitute lectures and coordinated large-scale proctored exams.',
                ],
              },
              {
                title: 'Recitation Senior Teaching Assistant — Data Structures & Algorithms',
                period: 'Jun. 2023 – May 2024',
                bullets: [
                  'Authored recitation guides and co-authored exams to improve course consistency and assessment rigor.',
                  'Mentored new TAs on technical concepts and effective teaching strategies.',
                ],
              },
            ].map(({ title, period, bullets }) => (
              <div key={title}>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm font-medium text-teal-700 italic dark:text-teal-400">{title}</p>
                  <span className="shrink-0 text-sm text-slate-400">{period}</span>
                </div>
                <ul className="mt-2 flex flex-col gap-1.5 list-disc list-inside">
                  {bullets.map((b) => (
                    <li key={b} className="text-sm text-slate-600 dark:text-slate-400">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Highlight */}
      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">Projects</h2>
          <Link href="/projects" className="text-sm text-teal-500 hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              title: 'Hurricane Path Uncertainty Visualization',
              description: 'Interactive D3.js hurricane path visualizer with user-controlled storm trajectories within NHC forecast cones and real-time dynamic overlays.',
              tags: ['HTML', 'CSS', 'JavaScript', 'D3.js'],
            },
            {
              title: 'PUGPortal',
              description: 'Cross-platform mobile app for organizing local pick-up sports games with user authentication, activity tracking, and game-stat logging.',
              tags: ['TypeScript', 'React Native', 'Firebase'],
            },
          ].map(({ title, description, tags }) => (
            <Link
              key={title}
              href="/projects"
              className="relative overflow-hidden group flex flex-col gap-3 rounded-xl border border-slate-900 p-5 transition-colors hover:border-teal-400 dark:border-slate-700 dark:hover:border-teal-500"
            >
              <BorderBeam size={80} duration={8} colorFrom="#14b8a6" colorTo="#5eead4" />
              <p className="font-semibold text-slate-900 group-hover:text-teal-700 dark:text-slate-50 dark:group-hover:text-teal-300 transition-colors">{title}</p>
              <p className="text-sm text-slate-500 leading-relaxed dark:text-slate-400">{description}</p>
              <div className="flex flex-wrap gap-2 mt-auto pt-1">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 dark:bg-teal-950/60 dark:text-teal-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
