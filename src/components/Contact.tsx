import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Linkedin, Github, FileDown, ArrowUpRight } from 'lucide-react';

const links = [
  {
    label: 'Email',
    sub: 'tharikavsrinivasa@gmail.com',
    href: 'mailto:tharikavsrinivasa@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    sub: '/in/tharika-vikas-srinivasa',
    href: 'https://www.linkedin.com/in/tharika-vikas-srinivasa',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub',
    sub: '/tharika01',
    href: 'https://github.com/tharika01',
    icon: Github,
    external: true,
  },
  {
    label: 'Resume',
    sub: 'Download PDF',
    href: 'Tharika_Vikas_Srinivasa_Resume.pdf',
    icon: FileDown,
    external: false,
    download: true,
  },
];

const Contact: React.FC = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      ref={ref}
      id="contact"
      className="relative py-24 md:py-32 border-t border-white/10 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-xs tracking-[0.2em] mb-4">
            ./contact
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-6">
            Let&apos;s build something reliable.
          </h2>
          <p className="text-lg text-neutral-400 mb-12 max-w-xl">
            I&apos;m always happy to talk about AI systems, agents, and reliable
            engineering. The fastest way to reach me is below.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                {...(link.download ? { download: true } : {})}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.05]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">{link.label}</span>
                  <span className="block truncate font-mono text-xs text-neutral-500">
                    {link.sub}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-neutral-600 transition-all duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>
            );
          })}
        </div>

        <p className="mt-16 font-mono text-xs text-neutral-600">
          © {new Date().getFullYear()} Tharika Vikas Srinivasa · Software Engineer · Applied AI
        </p>
      </div>
    </section>
  );
};

export default Contact;
