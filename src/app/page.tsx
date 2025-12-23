type TimelineItem = {
  title: string;
  org: string;
  duration: string;
  location: string;
  points: string[];
};

type Pillar = {
  title: string;
  summary: string;
  detail: string;
};

type SkillGroup = {
  title: string;
  items: string[];
};

const pillars: Pillar[] = [
  {
    title: "CFD & Heat Transfer",
    summary: "ANSYS Fluent simulations for thermal and fluid systems",
    detail:
      "Conjugate heat transfer, turbulence modeling, mesh strategy, and post-processing to quantify performance and reliability.",
  },
  {
    title: "Energy Systems & Sustainability",
    summary: "Battery thermal management and renewable energy integration",
    detail:
      "Designing efficient energy pathways with a focus on thermal runaway mitigation, cooling layouts, and lifecycle efficiency.",
  },
  {
    title: "Numerical Methods & Automation",
    summary: "MATLAB and Python for data reduction and optimization",
    detail:
      "Custom solvers, parameter sweeps, and validation workflows that shorten the loop between simulation and insight.",
  },
];

const experiences: TimelineItem[] = [
  {
    title: "Graduate Engineering Trainee",
    org: "Kumud Environment & Energy Technologies Pvt. Ltd.",
    duration: "Jul 2024 – Jun 2025",
    location: "Lucknow, India",
    points: [
      "Supported thermal system evaluations for environmental solutions and process optimization.",
      "Prepared CFD-driven observations to guide equipment reliability and safety margins.",
    ],
  },
  {
    title: "Teacher (Volunteer)",
    org: "Slum Swaraj Foundation",
    duration: "Feb 2022 – Jun 2024",
    location: "Noida, India",
    points: [
      "Delivered STEM fundamentals to underserved students with a focus on applied problem-solving.",
      "Created structured lesson plans that improved exam readiness and confidence.",
    ],
  },
  {
    title: "Summer Intern – Maintenance (Gas Cleaning Plant)",
    org: "Bhilai Steel Plant, SAIL",
    duration: "Jul 2023 – Aug 2023",
    location: "Bhilai, India",
    points: [
      "Observed maintenance workflows for gas cleaning in steel melting shop operations.",
      "Documented inspection routines and safety checks for high-temperature process equipment.",
    ],
  },
];

const education: TimelineItem[] = [
  {
    title: "PhD, Thermal Engineering (Research Scholar)",
    org: "IIT (BHU) Varanasi",
    duration: "Jul 2025 – Present",
    location: "Varanasi, India",
    points: [
      "Researching heat transfer, CFD, and sustainable energy systems.",
      "Exploring battery thermal management and energy efficiency.",
    ],
  },
  {
    title: "B.Tech, Mechanical Engineering (GPA 7.67)",
    org: "JSS Academy of Technical Education",
    duration: "Nov 2020 – Jun 2024",
    location: "Noida, India",
    points: ["Specialization in Thermal Engineering; R&D head of Vyom (2023–24)."],
  },
  {
    title: "Intermediate, Science (82%)",
    org: "Central Academy, Basti",
    duration: "2018 – 2020",
    location: "Basti, India",
    points: ["Class Captain (XI & XII); House Captain, Ashoka House."],
  },
  {
    title: "High School (CGPA 9.6)",
    org: "BSP Senior Secondary School, Sector 7",
    duration: "2015 – 2017",
    location: "Bhilai Nagar, India",
    points: ["NCC ‘C’ Certificate; 2nd prize in interschool essay competition."],
  },
];

const skills: SkillGroup[] = [
  {
    title: "Simulation & Modeling",
    items: ["ANSYS Fluent (CFD)", "Battery thermal management", "Heat exchanger analysis", "Turbulence modeling"],
  },
  {
    title: "Numerical & Programming",
    items: ["MATLAB", "Python", "Numerical methods", "Data analysis & plotting", "Automation scripts"],
  },
  {
    title: "Design & Tools",
    items: ["SolidWorks", "CAD", "Technical documentation", "Mechanical systems", "Microsoft Office"],
  },
];

const certifications = [
  "Enhancing Soft Skills and Personality (NPTEL, 2022)",
  "Developing Soft Skills and Personality (NPTEL, 2021)",
  "Course on Computer Concepts (NIELIT, 2020)",
  "SOLIDWORKS (Internshala, 2021)",
  "NCC - C Certificate",
  "2-Day Workshop on IC Engine & Automobile, IIT Roorkee (2023)",
  "4-Week Internship, Bhilai Steel Plant (2023)",
];

const quickStats = [
  {
    label: "Focus",
    value: "Thermal Engineering",
    description: "Heat transfer | CFD | Sustainable energy",
  },
  {
    label: "Location",
    value: "Noida, Uttar Pradesh",
    description: "Willing to collaborate across academia & industry",
  },
  {
    label: "Current Path",
    value: "PhD Scholar",
    description: "IIT (BHU) Varanasi · 2025–Present",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-50/60 via-white to-indigo-50/70" />
      <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="absolute bottom-20 left-8 h-32 w-32 rounded-full bg-indigo-200/40 blur-3xl" />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 sm:px-8 sm:py-14">
        <header className="card-surface rounded-2xl p-8 shadow-lg sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">
                Thermal Engineering · CFD · Energy Systems
              </p>
              <h1 className="font-heading text-4xl text-slate-900 sm:text-5xl">
                Sudhanshu Chaturvedi
              </h1>
              <p className="text-lg text-slate-600">
                PhD Research Scholar, IIT (BHU) Varanasi — advancing heat transfer, computational thermal modeling, and sustainable energy innovation.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <span className="rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-medium text-sky-900 shadow-sm">
                Noida, Uttar Pradesh, India
              </span>
              <a
                href="#contact"
                className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700"
              >
                Open to collaborations
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {quickStats.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-100 bg-white/70 px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {item.label}
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{item.value}</p>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="card-surface rounded-2xl p-8 shadow-lg lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Research Focus</p>
                <h2 className="font-heading text-2xl text-slate-900">Thermal insights that scale</h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Analytical · Simulation-led
              </span>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
                  <p className="mt-2 text-sm font-medium text-sky-900">{pillar.summary}</p>
                  <p className="mt-2 text-sm text-slate-600">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface rounded-2xl p-8 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Profile Snapshot</p>
            <h2 className="font-heading text-2xl text-slate-900">Hands-on & research-ready</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                CFD practitioner with ANSYS Fluent across thermal and fluid domains.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                MATLAB for data analysis, numerical methods, and optimization workflows.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                Mechanical engineering fundamentals applied to energy efficiency and reliability.
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                Passionate about collaborative research that bridges academia and industry.
              </li>
            </ul>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="card-surface rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-slate-900">Experience</h2>
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">Industry & Teaching</span>
            </div>
            <div className="mt-4 space-y-6">
              {experiences.map((item) => (
                <article key={item.title} className="rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-sky-800">{item.org}</p>
                      <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{item.location}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="card-surface rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-slate-900">Education</h2>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">Academic track</span>
            </div>
            <div className="mt-4 space-y-6">
              {education.map((item) => (
                <article key={item.title} className="rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-sky-800">{item.org}</p>
                      <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{item.location}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="card-surface rounded-2xl p-8 shadow-lg">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Skills</p>
              <h2 className="font-heading text-2xl text-slate-900">Technical toolkit</h2>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              CFD · MATLAB · Python · SolidWorks
            </span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {skills.map((group) => (
              <div key={group.title} className="rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-slate-900" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="card-surface rounded-2xl p-8 shadow-lg lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-2xl text-slate-900">Licenses & Certifications</h2>
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">Credibility</span>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm">
                  <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-sky-500" aria-hidden />
                  <span className="text-sm font-medium text-slate-800">{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact" className="card-surface rounded-2xl p-8 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">Contact</p>
            <h2 className="font-heading text-2xl text-slate-900">Let&apos;s collaborate</h2>
            <p className="mt-2 text-sm text-slate-700">
              Interested in thermal engineering research, CFD consulting, or co-authoring studies on energy efficiency? Reach out to discuss ideas.
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-800">
              <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3 font-semibold text-sky-900">
                <span className="h-2 w-2 rounded-full bg-sky-600" aria-hidden />
                Based in Noida, India — collaborating globally.
              </div>
              <div className="rounded-xl border border-slate-100 bg-white/80 px-4 py-3 text-slate-700">
                Email: <span className="font-semibold text-slate-900">Add your preferred email</span> (replace with direct contact).
              </div>
              <div className="rounded-xl border border-slate-100 bg-white/80 px-4 py-3 text-slate-700">
                LinkedIn / Scholar profiles: add links here to make it easy to connect.
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
