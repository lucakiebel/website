import React, { useEffect, useRef, useState } from 'react';

import { projects, TimeLineData } from '../../constants/constants';
import {
  Chip,
  Chips,
  CmdButton,
  ArtLine,
  ErrorLine,
  FastfetchArt,
  FastfetchWrap,
  Input,
  Key,
  Line,
  Link,
  Log,
  Muted,
  Null,
  Inner,
  ProjectDash,
  ProjectTags,
  PromptHost,
  PromptLine,
  PromptPath,
  Screen,
  Str,
  TopLine,
} from './TerminalStyles';

const orderedProjects = [...projects].reverse();

const COMMANDS = ['help', 'about', 'projects', 'project', 'tech', 'timeline', 'contact', 'whoami', 'fastfetch', 'clear'];
const ALIASES = { social: 'contact', skills: 'tech', history: 'timeline', neofetch: 'fastfetch' };
const CHIPS = ['help', 'about', 'projects', 'tech', 'timeline', 'contact', 'clear'];

const Q = ({ children }) => <Str>"{children}"</Str>;

const JsonLink = ({ href, children, external = true }) => (
  <>
    <Str>"</Str>
    <Link
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </Link>
    <Str>"</Str>
  </>
);

// Pixel template for the fastfetch logo. Filled cells are rendered like
// classic neofetch ASCII art: dense letters in the core, lighter
// punctuation towards the contour (M -> o -> : -> .).
const LK_MAP = [
  '####.........####......###',
  '####.........####....####.',
  '####.........####..####...',
  '####.........####.####....',
  '####.........#######......',
  '####.........######.......',
  '####.........#####........',
  '####.........#####........',
  '####.........######.......',
  '####.........#######......',
  '####.........####.###.....',
  '####.........####..####...',
  '##########...####....####.',
  '##########...####.....####',
  '##########...####.....####',
];
const FASTFETCH_LOGO = LK_MAP.map((row, y) =>
  row
    .split('')
    .map((c, x) => {
      if (c !== '#') return ' ';
      const neighbours = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(
        ([dx, dy]) => LK_MAP[y + dy]?.[x + dx] === '#',
      ).length;
      if (neighbours >= 4) return 'M';
      if (neighbours === 3) return 'o';
      if (neighbours === 2) return ':';
      return '.';
    })
    .join('')
    .replace(/\s+$/, ''),
);
const FASTFETCH_LOGO_COLORS = [
  '#A8FF60', '#9BF26E', '#8FEF7D', '#82E98C', '#76E49C', '#6BDFAB', '#60D9B9',
  '#58D3C2', '#52CECC', '#4CC9DB', '#55BFE3', '#5BBCEA', '#6FAEF4', '#84BFFC', '#96CBFE',
];

const Prompt = () => (
  <>
    <PromptHost>guest@lk</PromptHost>
    <PromptPath>:~$</PromptPath>
  </>
);

const aboutOutput = (
  <>
    <Line>{'{'}</Line>
    <Line>  <Key>"now"</Key>: <Q>Senior Software Engineer</Q>,</Line>
    <Line>  <Key>"company"</Key>: <Q>adesso SE</Q>,</Line>
    <Line>  <Key>"before"</Key>: <Q>CTO &amp; Co-Founder @ nibyou</Q>,</Line>
    <Line>  <Key>"also"</Key>: <Q>Certified Data Protection Officer</Q>,</Line>
    <Line>  <Key>"racing"</Key>: <Q>Road-Bike @ RSV Münster</Q>,</Line>
    <Line>  <Key>"based_in"</Key>: <Q>Münster, Germany</Q></Line>
    <Line>{'}'}</Line>
  </>
);

const Terminal = () => {
  const [entries, setEntries] = useState([{ id: 0, input: 'about', output: aboutOutput }]);
  const [value, setValue] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);
  const idRef = useRef(1);
  const startedAtRef = useRef(Date.now());

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [entries]);

  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) {
      inputRef.current?.focus();
    }
  }, []);

  function append(input, output) {
    const id = idRef.current++;
    setEntries((prev) => [...prev, { id, input, output }]);
  }

  function execute(rawInput) {
    const raw = rawInput.trim();
    if (!raw) {
      append('', null);
      return;
    }
    const [cmdRaw, ...args] = raw.split(/\s+/);
    const arg = args.join(' ');
    const cmd = ALIASES[cmdRaw.toLowerCase()] || cmdRaw.toLowerCase();

    if (cmd === 'clear') {
      setEntries([]);
      return;
    }
    append(raw, renderCommand(cmd, cmdRaw, arg));
  }

  function submit() {
    const raw = value.trim();
    if (raw) {
      setCmdHistory((prev) => [...prev, raw]);
    }
    execute(value);
    setValue('');
    setHistoryIdx(-1);
  }

  function renderCommand(cmd, cmdRaw, arg) {
    if (cmdRaw.toLowerCase() === 'sudo') {
      return <ErrorLine>permission denied: this terminal is read-only. nice try.</ErrorLine>;
    }

    switch (cmd) {
      case 'whoami':
        return <Line>guest</Line>;
      case 'help':
        return (
          <>
            <Line><Muted>Available commands:</Muted></Line>
            <Line>  <Str>help</Str>                <Muted>show this help</Muted></Line>
            <Line>  <Str>about</Str>               <Muted>who is Luca Kiebel?</Muted></Line>
            <Line>  <Str>projects</Str>            <Muted>list projects</Muted></Line>
            <Line>  <Str>project &lt;n|name&gt;</Str>  <Muted>project details</Muted></Line>
            <Line>  <Str>tech</Str>                <Muted>technologies</Muted></Line>
            <Line>  <Str>timeline</Str>            <Muted>career timeline</Muted></Line>
            <Line>  <Str>contact</Str>             <Muted>contact &amp; social links</Muted></Line>
            <Line>  <Str>whoami</Str>              <Muted>print current user</Muted></Line>
            <Line>  <Str>fastfetch</Str>           <Muted>system info</Muted></Line>
            <Line>  <Str>clear</Str>               <Muted>clear terminal</Muted></Line>
            <Line><Muted>aliases: social, skills, history — ↑/↓ for history, Tab to complete</Muted></Line>
          </>
        );
      case 'about':
        return aboutOutput;
      case 'fastfetch': {
        const upMs = Date.now() - startedAtRef.current;
        const mins = Math.floor(upMs / 60000);
        const secs = Math.floor(upMs / 1000) % 60;
        const uptime = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
        return (
          <FastfetchWrap>
            <FastfetchArt aria-hidden="true">
              {FASTFETCH_LOGO.map((line, i) => (
                <ArtLine key={i} style={{ color: FASTFETCH_LOGO_COLORS[i] }}>{line}</ArtLine>
              ))}
            </FastfetchArt>
            <div>
              <Line><Str>guest@lk</Str></Line>
              <Line><Muted>------------</Muted></Line>
              <Line><Key>OS</Key>: Cloudflare Pages (Web)</Line>
              <Line><Key>Host</Key>: tui.luca-kiebel.de</Line>
              <Line><Key>Shell</Key>: lksh</Line>
              <Line><Key>Terminal</Key>: guest@lk</Line>
              <Line><Key>Uptime</Key>: {uptime}</Line>
              <Line><Key>Projects</Key>: {orderedProjects.length}</Line>
              <Line><Key>DE</Key>: None (pure terminal)</Line>
              <Line><Key>Theme</Key>: lk-dark</Line>
              <Line><Key>Cursor</Key>: Block</Line>
              <Line><Key>Icons</Key>: None</Line>
              <Line><Key>Resolution</Key>: {window.screen.width}x{window.screen.height}</Line>
              <Line><Key>Locale</Key>: Münster, Germany</Line>
            </div>
          </FastfetchWrap>
        );
      }
      case 'projects':
        return (
          <>
            <Line><Key>"projects"</Key>: [</Line>
            {orderedProjects.map((p, i) => (
              <Line key={p.title}>
                {'  '}
                <Muted>{i + 1}.</Muted>{' '}
                <CmdButton type="button" onClick={() => execute(`project ${i + 1}`)}>
                  <Q>{p.title}</Q>
                </CmdButton>
                <ProjectDash> — </ProjectDash>
                <ProjectTags>{p.tags.join(', ')}</ProjectTags>
              </Line>
            ))}
            <Line>]</Line>
            <Line><Muted>run `project &lt;n&gt;` for details</Muted></Line>
          </>
        );
      case 'project': {
        const found = /^\d+$/.test(arg)
          ? orderedProjects[Number(arg) - 1]
          : orderedProjects.find((p) => p.title.toLowerCase().includes(arg.toLowerCase()));
        if (!arg || !found) {
          return (
            <ErrorLine>
              {arg ? <>project not found: "{arg}"</> : 'usage: project &lt;n|name&gt;'}
              {' — '}
              <Muted>run `projects` to list them</Muted>
            </ErrorLine>
          );
        }
        return (
          <>
            <Line>{'{'}</Line>
            <Line>  <Key>"title"</Key>: <Q>{found.title}</Q>,</Line>
            <Line>  <Key>"description"</Key>: <Q>{found.description}</Q>,</Line>
            <Line>  <Key>"position"</Key>: [</Line>
            {found.position.map((t, i) => (
              <Line key={t}>    <Q>{t}</Q>{i < found.position.length - 1 ? ',' : ''}</Line>
            ))}
            <Line>  ],</Line>
            <Line>  <Key>"stack"</Key>: [</Line>
            {found.tags.map((t, i) => (
              <Line key={t}>    <Q>{t}</Q>{i < found.tags.length - 1 ? ',' : ''}</Line>
            ))}
            <Line>  ],</Line>
            <Line>  <Key>"visit"</Key>: {found.visit ? <JsonLink href={found.visit}>{found.visit}</JsonLink> : <Null>null</Null>},</Line>
            <Line>  <Key>"source"</Key>: {found.source ? <JsonLink href={found.source}>{found.source}</JsonLink> : <Null>null</Null>}</Line>
            <Line>{'}'}</Line>
          </>
        );
      }
      case 'tech':
        return (
          <>
            <Line>{'{'}</Line>
            <Line>  <Key>"front-end"</Key>: [<Q>Vue.js</Q>, <Q>React</Q>, <Q>Next.js</Q>],</Line>
            <Line>  <Key>"back-end"</Key>: [<Q>NestJS</Q>, <Q>Node.js</Q>, <Q>Go</Q>, <Q>PHP</Q>],</Line>
            <Line>  <Key>"software"</Key>: [<Q>Java</Q>, <Q>Kotlin</Q>, <Q>Python</Q>]</Line>
            <Line>{'}'}</Line>
          </>
        );
      case 'timeline':
        return (
          <>
            {[...TimeLineData].reverse().map((item) => (
              <Line key={item.year}>
                <Key>{item.year}</Key>  {item.text}
              </Line>
            ))}
          </>
        );
      case 'contact':
        return (
          <>
            <Line>{'{'}</Line>
            <Line>  <Key>"mail"</Key>: <JsonLink href="mailto:luca@kiebel.net" external={false}>luca@kiebel.net</JsonLink>,</Line>
            <Line>  <Key>"github"</Key>: <JsonLink href="https://luca.lk/gh">github.com/lucakiebel</JsonLink>,</Line>
            <Line>  <Key>"linkedin"</Key>: <JsonLink href="https://luca.lk/in">linkedin.com/in/lucakiebel</JsonLink>,</Line>
            <Line>  <Key>"stackoverflow"</Key>: <JsonLink href="https://luca.lk/so">stackoverflow.com/u/6634591</JsonLink>,</Line>
            <Line>  <Key>"strava"</Key>: <JsonLink href="https://luca.lk/sv">strava.com/athletes/122227029</JsonLink>,</Line>
            <Line>  <Key>"imprint"</Key>: <JsonLink href="/legal-notice" external={false}>/legal-notice</JsonLink></Line>
            <Line>{'}'}</Line>
          </>
        );
      default:
        return (
          <>
            <ErrorLine>command not found: {cmdRaw}</ErrorLine>
            <Line><Muted>type `help` to see available commands</Muted></Line>
          </>
        );
    }
  }

  function completeWord() {
    if (value.includes(' ')) return;
    const candidates = COMMANDS.filter((c) => c.startsWith(value.toLowerCase()));
    if (candidates.length === 1) {
      setValue(candidates[0]);
    } else if (candidates.length > 1) {
      let prefix = candidates[0];
      for (const c of candidates) {
        while (!c.startsWith(prefix)) prefix = prefix.slice(0, -1);
      }
      setValue(prefix);
    }
  }

  function stepHistory(dir) {
    if (dir < 0 && cmdHistory.length) {
      const idx = historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(idx);
      setValue(cmdHistory[idx]);
    }
    if (dir > 0 && historyIdx !== -1) {
      const idx = historyIdx + 1;
      if (idx >= cmdHistory.length) {
        setHistoryIdx(-1);
        setValue('');
      } else {
        setHistoryIdx(idx);
        setValue(cmdHistory[idx]);
      }
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      completeWord();
    }
    if (e.key === 'ArrowUp' && cmdHistory.length) {
      e.preventDefault();
      stepHistory(-1);
    }
    if (e.key === 'ArrowDown' && historyIdx !== -1) {
      e.preventDefault();
      stepHistory(1);
    }
  }

  // Programmatic focus only with a physical keyboard. On touch devices,
  // focusing programmatically opens the on-screen keyboard and iOS Safari
  // does not reliably scroll the input into view (the keyboard plus the
  // browser tab bar then cover the prompt).
  const focusInput = () => {
    if (window.matchMedia('(pointer: fine)').matches) {
      inputRef.current?.focus();
    }
  };

  // When the user taps the input themselves, scroll the end of the
  // terminal into view once the on-screen keyboard has animated in.
  const handleInputFocus = () => {
    window.setTimeout(() => {
      bottomRef.current?.scrollIntoView({ block: 'end' });
    }, 350);
  };

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const onResize = () => {
      if (document.activeElement === inputRef.current) {
        bottomRef.current?.scrollIntoView({ block: 'end' });
      }
    };
    vv.addEventListener('resize', onResize);
    return () => vv.removeEventListener('resize', onResize);
  }, []);

  return (
    <Screen onClick={focusInput}>
      <Inner>
        <TopLine>
          <span>luca-kiebel.de</span>
          <span>tui — type &quot;help&quot;</span>
        </TopLine>
        <Log role="log" aria-live="polite">
          {entries.map((entry) => (
            <React.Fragment key={entry.id}>
              <Line>
                <Prompt /> <span>{entry.input}</span>
              </Line>
              {entry.output}
            </React.Fragment>
          ))}
        </Log>
        <PromptLine
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <Prompt />
          <Input
            ref={inputRef}
            aria-label="Terminal input. Type a command such as help, projects or contact."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={handleInputFocus}
            inputMode="text"
            enterKeyHint="send"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </PromptLine>
        <Chips>
          {CHIPS.map((chip) => (
            <Chip
              key={chip}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execute(chip)}
            >
              {chip}
            </Chip>
          ))}
        </Chips>
        <div ref={bottomRef} />
      </Inner>
    </Screen>
  );
};

export default Terminal;
