import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';

const istTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

const StatusClock: React.FC = () => {
  const [time, setTime] = useState(istTime);
  useEffect(() => {
    const id = setInterval(() => setTime(istTime()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hidden lg:inline-flex items-center gap-2 font-mono text-xs text-neutral-500">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      Bengaluru
      <span className="text-neutral-600">·</span>
      <span className="tabular-nums text-neutral-400">{time}</span>
      <span className="text-neutral-600">IST</span>
    </span>
  );
};

const sections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = sections.map((s) => s.id);

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <button
            onClick={scrollTop}
            className="font-serif text-lg md:text-xl font-medium text-white hover:text-accent transition-colors cursor-pointer"
          >
            Tharika Vikas Srinivasa
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            <StatusClock />
            {sections.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('palette:open'))}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 hover:text-white transition-colors cursor-pointer"
              aria-label="Open command palette"
            >
              <kbd className="kbd">/</kbd>
            </button>
            <a
              href="Tharika_Vikas_Srinivasa_Resume.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent hover:bg-accent/20 transition-colors cursor-pointer"
            >
              <FileDown size={14} />
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-accent transition-colors cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10 bg-ink/95 backdrop-blur-md">
            {sections.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left py-3 px-4 text-base font-medium rounded transition-colors ${
                  active === item.id
                    ? 'text-white bg-white/5'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="Tharika_Vikas_Srinivasa_Resume.pdf"
              download
              className="flex items-center gap-2 py-3 px-4 text-base font-medium rounded text-accent hover:bg-white/5 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <FileDown size={16} />
              Resume
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
