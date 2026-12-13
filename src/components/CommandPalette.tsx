import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  User,
  Briefcase,
  Wrench,
  Mail,
  FileDown,
  Linkedin,
  Github,
  TerminalSquare,
  CornerDownLeft,
} from 'lucide-react';

interface Cmd {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Cmd[] = useMemo(
    () => [
      { id: 'about', label: 'Go to About', hint: '~/about', icon: <User size={16} />, run: () => scrollTo('about') },
      { id: 'work', label: 'Go to Work', hint: '~/work', icon: <Briefcase size={16} />, run: () => scrollTo('work') },
      { id: 'skills', label: 'Go to Skills', hint: '~/skills', icon: <Wrench size={16} />, run: () => scrollTo('skills') },
      { id: 'terminal', label: 'Jump to the shell', hint: '~/shell', icon: <TerminalSquare size={16} />, run: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => document.getElementById('shell-input')?.focus(), 500); } },
      { id: 'contact', label: 'Go to Contact', hint: './contact', icon: <Mail size={16} />, run: () => scrollTo('contact') },
      { id: 'resume', label: 'Download resume', hint: 'resume.pdf', icon: <FileDown size={16} />, run: () => { const a = document.createElement('a'); a.href = 'Tharika_Vikas_Srinivasa_Resume.pdf'; a.download = ''; a.click(); } },
      { id: 'email', label: 'Email me', hint: 'mailto', icon: <Mail size={16} />, run: () => { window.location.href = 'mailto:tharikavsrinivasa@gmail.com'; } },
      { id: 'linkedin', label: 'Open LinkedIn', hint: 'external', icon: <Linkedin size={16} />, run: () => window.open('https://www.linkedin.com/in/tharika-vikas-srinivasa', '_blank', 'noopener') },
      { id: 'github', label: 'Open GitHub', hint: 'external', icon: <Github size={16} />, run: () => window.open('https://github.com/tharika01', '_blank', 'noopener') },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q) || c.id.includes(q)
    );
  }, [query, commands]);

  // Global open shortcut: "/" or Cmd/Ctrl+K (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === '/' && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('palette:open', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('palette:open', onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const choose = (cmd?: Cmd) => {
    if (!cmd) return;
    setOpen(false);
    cmd.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(filtered[active]);
    }
  };

  return (
    <div className="palette-overlay" onClick={() => setOpen(false)}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <span className="font-mono text-accent text-sm">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            className="palette-input"
            spellCheck={false}
            aria-label="Command palette"
          />
          <kbd className="kbd">esc</kbd>
        </div>
        <ul className="palette-list">
          {filtered.length === 0 && (
            <li className="palette-empty font-mono text-sm">no matches</li>
          )}
          {filtered.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(c)}
                className={`palette-item ${i === active ? 'is-active' : ''}`}
              >
                <span className="text-accent">{c.icon}</span>
                <span className="flex-1 text-left">{c.label}</span>
                <span className="font-mono text-xs text-neutral-500">{c.hint}</span>
                {i === active && <CornerDownLeft size={14} className="text-neutral-500" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CommandPalette;
