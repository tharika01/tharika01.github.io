import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin } from 'lucide-react';

interface Stat {
  num: string;
  unit?: string;
  label: string;
}

interface TimelineItem {
  id: number;
  role: string;
  project?: string;
  company: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  stats?: Stat[];
  marker?: string;
  type: 'role' | 'project';
}

const timelineData: TimelineItem[] = [
  {
    id: 1,
    role: 'Software Engineer',
    project: 'Customer Email Automation with Agentic AI',
    company: 'A.P. Moller-Maersk',
    location: 'Bangalore, India',
    period: 'Feb 2026 — Present',
    description:
      'Improving the reliability of an LLM agent that resolves 18,000-20,000 customer cases a day across 30+ countries, including amendments to live bookings.',
    highlights: [
      'Helped raise response accuracy from ~30% to ~50% by translating undocumented expert knowledge into SOP logic, tool specs, and agent instructions.',
      'Built purpose-based response filtering that cut tool-output payloads by up to 97% (169K -> 4.7K characters, ~40K tokens saved per call).',
      'Designed composite tools that bundle multi-step backend reads into single deterministic calls, cutting tool calls per session by 44-52%.',
      'Led migration of agent data reads to a new API gateway: ~450K calls at 98.6% success with 83% lower p95 latency (1.8s -> 0.3s).',
      'Added structured error handling (85% drop in tool errors, 9.3% -> 1.4%) and fixed an amendment-cancellation bug (90% fewer failures).',
    ],
    stats: [
      { num: '~50', unit: '%', label: 'response accuracy · up from ~30%' },
      { num: '97', unit: '%', label: 'smaller tool payloads' },
    ],
    type: 'project',
  },
  {
    id: 2,
    role: 'Software Engineer',
    project: 'Multi-Product AI Documentation Assistant',
    company: 'A.P. Moller-Maersk',
    location: 'Bangalore, India',
    period: 'Jul 2025 — Jan 2026',
    description:
      'Led engineering of an end-to-end RAG assistant answering questions across the documentation of 25+ internal products.',
    highlights: [
      'Designed tag-taxonomy indexing instead of vector search: an LLM tagged each document against a per-product taxonomy, with routing, reranking, and full-text fallback.',
      'Owned the backend APIs, retrieval, evaluation, Docker, and CI/CD, with GitHub Actions automating product onboarding and document re-tagging.',
      'Built an evaluation pipeline that generated a synthetic golden dataset (GPT-4.1 mini) and scored retrieval (precision, recall, F1) and answers (LLM-as-judge).',
      'Reached 4.5+/5 average answer scores on faithfulness, relevance, helpfulness, and completeness across pilot products (up to 4.9/5 faithfulness).',
    ],
    stats: [
      { num: '25', unit: '+', label: 'products served by one system' },
      { num: '4.5+', unit: '/5', label: 'avg answer quality · up to 4.9 faithfulness' },
    ],
    type: 'project',
  },
  {
    id: 3,
    role: 'Software Engineer',
    project: 'Backend & platform engineering',
    company: 'A.P. Moller-Maersk',
    location: 'Bangalore, India',
    period: 'Jul 2024 — Jun 2025',
    description:
      'Developed and operated enterprise backend and integration services across cloud-native environments.',
    highlights: [
      'Built REST APIs with Python and Spring Boot, plus Apache Camel routes for email and ActiveMQ workflows.',
      'Shrank a Docker image from ~1.2 GB to 360 MB (~70%) by restructuring its layers and dependencies.',
      'Worked across PostgreSQL, Keycloak, Vault, GitHub Actions, Docker, Kubernetes, GCP, and Azure.',
      'Supported production observability and debugging with Grafana and Prometheus.',
    ],
    stats: [
      { num: '70', unit: '%', label: 'smaller Docker image' },
      { num: '360', unit: 'MB', label: 'image size · down from ~1.2GB' },
    ],
    type: 'project',
  },
  {
    id: 4,
    role: 'Software Engineering Intern',
    company: 'A.P. Moller-Maersk',
    location: 'Bangalore, India',
    period: 'Jul 2023 — Jun 2024',
    description:
      'Built an enterprise software foundation across backend, platform, and early conversational AI work.',
    highlights: [
      'Proactively built a LangChain-based RAG assistant over internal team documentation.',
      'Created a Rasa conversational prototype that invoked internal APIs to provision platform resources.',
    ],
    marker: '$ cd ~/start',
    type: 'role',
  },
];

const StatBlock: React.FC<{ stats: Stat[]; align: 'left' | 'right' }> = ({ stats, align }) => (
  <div
    className={`flex flex-col gap-9 ${
      align === 'right' ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
    }`}
  >
    {stats.map((s) => (
      <div key={s.label} className="max-w-[15rem]">
        <div className="font-mono text-5xl md:text-6xl font-light text-white tabular-nums leading-none">
          {s.num}
          {s.unit && <span className="text-accent">{s.unit}</span>}
        </div>
        <div className={`mt-3 h-px w-10 bg-accent/40 ${align === 'right' ? 'md:ml-auto' : ''}`} />
        <div className="mt-3 font-mono text-xs text-neutral-500 leading-relaxed">{s.label}</div>
      </div>
    ))}
  </div>
);

const MarkerBlock: React.FC<{ marker: string; align: 'left' | 'right' }> = ({ marker, align }) => (
  <div className={align === 'right' ? 'md:text-right' : 'md:text-left'}>
    <p className="font-mono text-lg md:text-xl text-neutral-300">
      <span className="text-accent">$</span> {marker.replace(/^\$\s*/, '')}
    </p>
    <div className={`mt-3 h-px w-10 bg-accent/40 ${align === 'right' ? 'md:ml-auto' : ''}`} />
    <p className="mt-3 font-mono text-xs text-neutral-500">where it all began</p>
  </div>
);

const Card: React.FC<{ item: TimelineItem }> = ({ item }) => (
  <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.05]">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
      <span className="font-mono text-xs text-neutral-500">{item.period}</span>
      <span
        className={`inline-block px-2.5 py-0.5 text-[10px] font-medium tracking-wide rounded-full uppercase ${
          item.type === 'role'
            ? 'bg-accent/15 text-accent border border-accent/30'
            : 'bg-white/10 text-neutral-300 border border-white/10'
        }`}
      >
        {item.type === 'role' ? 'Role' : 'Project'}
      </span>
    </div>

    {item.project ? (
      <>
        <p className="text-accent text-sm font-medium mb-1">{item.role}</p>
        <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-1.5">
          {item.project}
        </h3>
      </>
    ) : (
      <h3 className="font-serif text-xl md:text-2xl font-medium text-white mb-1.5">{item.role}</h3>
    )}

    <div className="flex items-center gap-1.5 text-sm text-neutral-400 mb-4">
      {item.company}
      <span className="text-neutral-600">·</span>
      <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
        <MapPin size={12} />
        {item.location}
      </span>
    </div>

    <p className="text-neutral-400 leading-relaxed mb-5 text-sm">{item.description}</p>
    <ul className="space-y-2.5 text-sm text-neutral-300">
      {item.highlights.map((highlight) => (
        <li key={highlight} className="leading-relaxed pl-5 relative">
          <span className="absolute left-0 top-[9px] w-1.5 h-1.5 rounded-full bg-accent/60" />
          {highlight}
        </li>
      ))}
    </ul>
  </div>
);

const Timeline: React.FC = () => {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section ref={ref} id="work" className="relative py-24 md:py-32 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-accent text-xs tracking-[0.2em] mb-4">$ cat work.log</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">Work</h2>
        </motion.div>

        <div className="relative">
          {/* center rail (desktop) */}
          <div className="timeline-rail hidden md:block absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2" />

          {timelineData.map((item, index) => {
            const numberLeft = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative md:grid md:grid-cols-2 md:gap-16 items-center mb-20 last:mb-0"
              >
                {/* node on the rail (desktop) */}
                <span className="hidden md:block absolute left-1/2 top-10 w-3 h-3 rounded-full bg-accent ring-4 ring-ink -translate-x-1/2 z-10" />

                {/* numbers — alternate left / right */}
                <div
                  className={`mb-6 md:mb-0 ${
                    numberLeft ? 'md:order-1 md:pr-14' : 'md:order-2 md:pl-14'
                  }`}
                >
                  {item.stats ? (
                    <StatBlock stats={item.stats} align={numberLeft ? 'right' : 'left'} />
                  ) : item.marker ? (
                    <MarkerBlock marker={item.marker} align={numberLeft ? 'right' : 'left'} />
                  ) : null}
                </div>

                {/* card — opposite side */}
                <div className={numberLeft ? 'md:order-2 md:pl-14' : 'md:order-1 md:pr-14'}>
                  <Card item={item} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
