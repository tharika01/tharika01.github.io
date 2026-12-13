import React, { useEffect, useRef, useState } from 'react';

interface Line {
  kind: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const RESUME = 'Tharika_Vikas_Srinivasa_Resume.pdf';
const EMAIL = 'tharikavsrinivasa@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/tharika-vikas-srinivasa';
const GITHUB = 'https://github.com/tharika01';

const HELP: Line[] = [
  { kind: 'output', text: 'Available commands:' },
  { kind: 'output', text: '  whoami      who is this' },
  { kind: 'output', text: '  about       a little about me' },
  { kind: 'output', text: '  work        jump to experience' },
  { kind: 'output', text: '  skills      list the toolbox' },
  { kind: 'output', text: '  contact     ways to reach me' },
  { kind: 'output', text: '  resume      download my resume' },
  { kind: 'output', text: '  email       open an email to me' },
  { kind: 'output', text: '  linkedin    open my LinkedIn' },
  { kind: 'output', text: '  github      open my GitHub' },
  { kind: 'output', text: '  neofetch    system info' },
  { kind: 'output', text: '  ls          list sections' },
  { kind: 'output', text: '  clear       clear the screen' },
  { kind: 'output', text: '  help        show this list' },
];

const NEOFETCH: Line[] = [
  { kind: 'accent', text: '   .  *  .      tharika@space' },
  { kind: 'accent', text: '  *   .   *     --------------' },
  { kind: 'output', text: '   .   *       OS      Applied AI · Backend Engineering' },
  { kind: 'output', text: '  *  .  .      Host    A.P. Moller-Maersk' },
  { kind: 'output', text: '   .  *   .    Uptime  Software Engineer since 2023' },
  { kind: 'output', text: '  .   *  .     Stack   Python · FastAPI · LangChain · K8s' },
  { kind: 'output', text: '   *   .  *    Status  open to interesting problems' },
];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

interface TerminalProps {
  className?: string;
}

const Terminal: React.FC<TerminalProps> = ({ className = '' }) => {
  const [history, setHistory] = useState<Line[]>([
    { kind: 'accent', text: "Tharika's terminal ✦" },
  ]);
  const [value, setValue] = useState('');
  const [past, setPast] = useState<string[]>([]);
  const [pastIdx, setPastIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Keep the newest output in view inside the terminal body.
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [history]);

  const print = (lines: Line[]) => setHistory((h) => [...h, ...lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const promptLine: Line = { kind: 'input', text: cmd };
    if (!cmd) {
      print([promptLine]);
      return;
    }
    setPast((p) => [...p, cmd]);
    const [name, ...args] = cmd.toLowerCase().split(/\s+/);

    switch (name) {
      case 'help':
        print([promptLine, ...HELP]);
        break;
      case 'whoami':
        print([
          promptLine,
          { kind: 'output', text: 'Tharika Vikas Srinivasa' },
          { kind: 'output', text: 'Software Engineer @ A.P. Moller-Maersk · Applied AI & backend engineering.' },
        ]);
        break;
      case 'about':
        print([promptLine, { kind: 'output', text: 'Opening ~/about …' }]);
        scrollTo('about');
        break;
      case 'work':
      case 'experience':
        print([promptLine, { kind: 'output', text: 'Opening ~/work …' }]);
        scrollTo('work');
        break;
      case 'skills':
        print([promptLine, { kind: 'output', text: 'Opening ~/skills …' }]);
        scrollTo('skills');
        break;
      case 'contact':
        print([promptLine, { kind: 'output', text: 'Opening ./contact …' }]);
        scrollTo('contact');
        break;
      case 'resume':
      case 'cv': {
        print([promptLine, { kind: 'accent', text: 'Downloading resume.pdf …' }]);
        const a = document.createElement('a');
        a.href = RESUME;
        a.download = '';
        a.click();
        break;
      }
      case 'email':
        print([promptLine, { kind: 'accent', text: `Opening mail to ${EMAIL} …` }]);
        window.location.href = `mailto:${EMAIL}`;
        break;
      case 'linkedin':
        print([promptLine, { kind: 'accent', text: 'Opening LinkedIn …' }]);
        window.open(LINKEDIN, '_blank', 'noopener');
        break;
      case 'github':
        print([promptLine, { kind: 'accent', text: 'Opening GitHub …' }]);
        window.open(GITHUB, '_blank', 'noopener');
        break;
      case 'ls':
        print([promptLine, { kind: 'output', text: 'about   work   skills   contact   resume.pdf' }]);
        break;
      case 'pwd':
        print([promptLine, { kind: 'output', text: '/home/tharika/space' }]);
        break;
      case 'date':
        print([promptLine, { kind: 'output', text: new Date().toString() }]);
        break;
      case 'echo':
        print([promptLine, { kind: 'output', text: args.join(' ') }]);
        break;
      case 'neofetch':
        print([promptLine, ...NEOFETCH]);
        break;
      case 'sudo': {
        const hiring = args.join(' ').includes('hire');
        print([
          promptLine,
          {
            kind: 'accent',
            text: hiring
              ? 'Access granted. Opening a channel to Tharika …'
              : 'nice try. (you already have all the access you need here)',
          },
        ]);
        if (hiring) window.location.href = `mailto:${EMAIL}?subject=Let's talk`;
        break;
      }
      case 'clear':
        setHistory([]);
        break;
      default:
        print([
          promptLine,
          { kind: 'error', text: `command not found: ${name} — type 'help' for options.` },
        ]);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(value);
      setValue('');
      setPastIdx(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (past.length) {
        const idx = pastIdx < 0 ? past.length - 1 : Math.max(0, pastIdx - 1);
        setPastIdx(idx);
        setValue(past[idx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (pastIdx >= 0) {
        const idx = pastIdx + 1;
        if (idx >= past.length) {
          setPastIdx(-1);
          setValue('');
        } else {
          setPastIdx(idx);
          setValue(past[idx]);
        }
      }
    }
  };

  const colorFor = (kind: Line['kind']) =>
    kind === 'accent'
      ? 'text-accent'
      : kind === 'error'
      ? 'text-rose-400'
      : kind === 'input'
      ? 'text-neutral-500'
      : 'text-neutral-300';

  return (
    <div className={`terminal-window ${className}`} onClick={() => inputRef.current?.focus()}>
      <div className="terminal-bar">
        <span className="terminal-dot" style={{ background: '#ff5f57' }} />
        <span className="terminal-dot" style={{ background: '#febc2e' }} />
        <span className="terminal-dot" style={{ background: '#28c840' }} />
        <span className="ml-3 font-mono text-xs text-neutral-500">tharika@space: ~</span>
      </div>

      <div ref={bodyRef} className="terminal-body font-mono text-sm">
        {history.map((line, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${colorFor(line.kind)}`}>
            {line.kind === 'input' ? (
              <>
                <span className="text-accent">tharika@space</span>
                <span className="text-neutral-600">:~$ </span>
                {line.text}
              </>
            ) : (
              line.text
            )}
          </div>
        ))}

        <div className="flex items-center">
          <span className="text-accent shrink-0">tharika@space</span>
          <span className="text-neutral-600 shrink-0">:~$&nbsp;</span>
          <input
            ref={inputRef}
            id="shell-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label="Terminal command input"
            className="terminal-input flex-1"
          />
        </div>
      </div>
    </div>
  );
};

export default Terminal;
