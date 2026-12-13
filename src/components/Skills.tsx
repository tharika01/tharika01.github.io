import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Bot, Database, Cloud } from 'lucide-react';

interface SkillGroup {
  category: string;
  slug: string;
  icon: React.ReactNode;
  tags: string[];
}

const skillsData: SkillGroup[] = [
  {
    category: 'Applied AI',
    slug: 'applied-ai',
    icon: <Bot size={18} strokeWidth={1.5} />,
    tags: ['RAG', 'LangChain', 'Evals', 'Agentic AI', 'Context Engineering', 'Prompt Engineering'],
  },
  {
    category: 'Backend',
    slug: 'backend',
    icon: <Database size={18} strokeWidth={1.5} />,
    tags: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Apache Camel', 'ActiveMQ'],
  },
  {
    category: 'Cloud / Infra',
    slug: 'cloud',
    icon: <Cloud size={18} strokeWidth={1.5} />,
    tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Azure', 'GCP', 'BigQuery'],
  },
  {
    category: 'Observability / Security',
    slug: 'observability',
    icon: <Code size={18} strokeWidth={1.5} />,
    tags: ['Grafana', 'Prometheus', 'Vault', 'Keycloak'],
  },
];

const Skills: React.FC = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const [activeIdx, setActiveIdx] = useState(0);
  const active = skillsData[activeIdx];

  return (
    <section ref={ref} id="skills" className="relative py-24 md:py-32 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="font-mono text-accent text-xs tracking-[0.2em] mb-4">$ ls skills/</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white">Skills</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden"
        >
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap border-b border-white/10"
          >
            {skillsData.map((group, i) => {
              const selected = i === activeIdx;
              return (
                <button
                  key={group.slug}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(i)}
                  className={`relative flex items-center gap-2 px-4 sm:px-5 py-4 text-sm font-medium transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-neutral-500 hover:text-neutral-200'
                  }`}
                >
                  <span className={selected ? 'text-accent' : 'text-neutral-600'}>
                    {group.icon}
                  </span>
                  {group.category}
                  {selected && (
                    <motion.span
                      layoutId="skill-tab-underline"
                      className="absolute left-0 right-0 -bottom-px h-0.5 bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="p-6 md:p-8 min-h-[150px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <p className="font-mono text-xs text-neutral-500 mb-5">
                  <span className="text-accent">~/skills</span>/{active.slug}
                  <span className="text-neutral-600"> · {active.tags.length} tools</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-sm text-neutral-200 bg-accent/5 border border-accent/20 px-3 py-1.5 rounded-lg transition-colors hover:border-accent/50 hover:bg-accent/10 hover:text-white cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
