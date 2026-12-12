"use client";

import { useRef, useState, type CSSProperties } from "react";
import styles from "./terminal.module.css";

type Line = { text: string; tone?: "dim" | "err" | "ok" | "accent" | "warn" };
type Entry = { cmd: string; out: Line[] };

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const typed = (s: number, t: number, n: number) => ({ "--d": `${s}s`, "--t": `${t}s`, "--n": n }) as CSSProperties;

const CUP: Line[] = [
  { text: "    ( (", tone: "warn" },
  { text: "     ) )", tone: "warn" },
  { text: "  .______.", tone: "dim" },
  { text: "  |      |]", tone: "dim" },
  { text: "  \\      /", tone: "dim" },
  { text: "   `----'", tone: "dim" },
  { text: "Rien n'est exécuté sans toi, même ici. Bien joué.", tone: "ok" },
];

function run(raw: string, version: string): Line[] | "clear" | "replay" {
  const cmd = raw.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (cmd === "help") {
    return [
      { text: "help          cette aide" },
      { text: "ezsh --version" },
      { text: "replay        rejouer la démo" },
      { text: "clear         vider l'écran" },
      { text: "Dans ton vrai terminal : une commande échoue, puis Alt+E.", tone: "dim" },
    ];
  }
  if (cmd === "ezsh --version" || cmd === "ezsh -v") return [{ text: `ezsh ${version}` }];
  if (cmd === "clear") return "clear";
  if (cmd === "replay") return "replay";
  if (/^ezsh\s+(--?)?(coffee|cafe)$/.test(cmd)) return CUP;
  if (cmd === "") return [];
  return [
    { text: `zsh: command not found: ${raw.trim().split(/\s+/)[0]}`, tone: "err" },
    { text: "Essaie `help`.", tone: "dim" },
  ];
}

/** Terminal du hero : scène jouée en CSS (frappe, réponse, panneau), puis un petit prompt interactif. */
export default function HeroTerminal({ version }: { version: string }) {
  const [round, setRound] = useState(0);
  const [history, setHistory] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = run(value, version);
    setValue("");
    if (result === "clear") return setHistory([]);
    if (result === "replay") {
      setHistory([]);
      return setRound((r) => r + 1);
    }
    setHistory((h) => [...h, { cmd: value, out: result }].slice(-6));
  }

  return (
    <div className={styles.win} onClick={() => inputRef.current?.focus({ preventScroll: true })}>
      <div className={styles.bar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.title}>~/api — zsh</span>
        <button type="button" className={styles.replay} onClick={(e) => { e.stopPropagation(); setHistory([]); setRound((r) => r + 1); }}>
          ↻ rejouer
        </button>
      </div>

      <div className={styles.body}>
        <p className="sr-only">
          Démonstration : la commande npm run dev échoue avec « vite: command not found ». Après Alt+E, ezShell explique que vite n&apos;est pas installé, propose npm install -D vite avec un risque faible, et insère la commande dans le prompt.
        </p>

        <div key={round} aria-hidden="true">
          <div className={styles.row}>
            <span className={styles.prompt}>~/api $ </span>
            <span className={styles.type} style={typed(0.5, 1.1, 11)}>npm run dev</span>
          </div>
          <div className={`${styles.row} ${styles.ln} ${styles.err}`} style={d(1.9)}>sh: vite: command not found</div>
          <div className={`${styles.row} ${styles.ln}`} style={d(2.6)}>
            <span className={styles.prompt}>~/api $ </span>
            <span className={styles.key}>Alt+E</span>
          </div>

          <div className={`${styles.panel} ${styles.ln}`} style={d(3.2)}>
            <div className={`${styles.row} ${styles.panelHead}`}>ezShell · diagnostic</div>
            <div className={`${styles.row} ${styles.ln}`} style={d(3.5)}>
              <span className={styles.dim}>Cause    </span>vite n&apos;est pas installé dans ce projet.
            </div>
            <div className={`${styles.row} ${styles.ln}`} style={d(3.9)}>
              <span className={styles.dim}>Commande </span>
              <span className={styles.accent}>npm install -D vite</span>
            </div>
            <div className={`${styles.row} ${styles.ln}`} style={d(4.3)}>
              <span className={styles.dim}>Risque   </span>
              <span className={styles.ok}>faible</span>
            </div>
            <div className={`${styles.row} ${styles.ln} ${styles.dim}`} style={d(4.7)}>Entrée insérer · e modifier · c copier · q fermer</div>
          </div>

          <div className={styles.row}>
            <span className={`${styles.ln}`} style={d(5.3)}>
              <span className={styles.prompt}>~/api $ </span>
            </span>
            <span className={styles.type} style={typed(5.3, 1, 19)}>npm install -D vite</span>
            <span className={`${styles.caret} ${styles.ln}`} style={d(5.3)} />
          </div>
        </div>

        <div aria-live="polite">
          {history.map((h, i) => (
            <div key={i}>
              <div className={styles.row}>
                <span className={styles.prompt}>$ </span>
                {h.cmd}
              </div>
              {h.out.map((l, j) => (
                <div key={j} className={`${styles.row} ${l.tone ? styles[l.tone] : ""}`}>{l.text}</div>
              ))}
            </div>
          ))}
        </div>

        <form className={styles.form} onSubmit={submit}>
          <label htmlFor="hero-term" className="sr-only">Essaie une commande dans le terminal de démonstration</label>
          <span className={styles.prompt} aria-hidden="true">$</span>
          <input
            id="hero-term"
            ref={inputRef}
            className={styles.input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="tape help"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
          />
        </form>
      </div>
    </div>
  );
}
