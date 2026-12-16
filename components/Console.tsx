"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  education,
  layers,
  profile,
  projects,
  roles,
} from "@/content/resume";
import s from "./Console.module.css";

type Line = { text: string; tone?: "ok" | "muted" | "warn" | "err" | "echo" };

const CHIPS = ["help", "whoami", "work", "stack", "path", "contact"];

const HELP: Line[] = [
  { text: "whoami    who I am and what I do", tone: "muted" },
  { text: "work      the four things I built", tone: "muted" },
  { text: "stack     layers L1 to L5", tone: "muted" },
  { text: "path      roles, most recent first", tone: "muted" },
  { text: "edu       degree", tone: "muted" },
  { text: "contact   how to reach me", tone: "muted" },
  { text: "resume    download the PDF", tone: "muted" },
  { text: "clear     wipe the buffer", tone: "muted" },
];

const BOOT: Line[] = [
  { text: `${profile.unit} console ready.`, tone: "ok" },
  { text: "Type help, or use the chips below.", tone: "muted" },
];

export default function Console() {
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [value, setValue] = useState("");
  const outRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = outRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const push = useCallback((next: Line[]) => {
    setLines((prev) => [...prev, ...next]);
  }, []);

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;

      push([{ text: `guest@jas-01:~$ ${raw}`, tone: "echo" }]);

      switch (cmd) {
        case "help":
          push(HELP);
          break;
        case "whoami":
          push([
            { text: `${profile.name} - ${profile.role}`, tone: "ok" },
            { text: `${profile.location}  ${profile.email}`, tone: "muted" },
          ]);
          break;
        case "work":
          push([
            ...projects.map((p) => ({
              text: `${p.category.toLowerCase().padEnd(12)}${p.title}  [${p.result[0]}]`,
            })),
            {
              text: "tip: click a card above to open the full write-up",
              tone: "muted" as const,
            },
          ]);
          break;
        case "stack":
          push(
            layers.map((l) => ({
              text: `${l.code}  ${l.name} - ${l.tools.slice(0, 3).join(", ")}`,
            })),
          );
          break;
        case "path":
          push(
            roles.map((r) => ({
              text: `${r.when.padEnd(18)}${r.title}  (${r.org})`,
            })),
          );
          break;
        case "edu":
          push([
            { text: `${education.degree} - ${education.focus}`, tone: "ok" },
            { text: `${education.school}  ${education.period}`, tone: "muted" },
          ]);
          break;
        case "contact":
          push([
            { text: `email    ${profile.email}`, tone: "ok" },
            { text: `phone    ${profile.phone}` },
            { text: `linkedin ${profile.linkedin}` },
            { text: `github   ${profile.github}` },
          ]);
          break;
        case "resume":
          push([{ text: "downloading resume.pdf ...", tone: "warn" }]);
          window.location.href = profile.resume;
          break;
        case "clear":
          setLines([]);
          break;
        default:
          push([{ text: `${cmd}: not found. try 'help'`, tone: "err" }]);
      }
    },
    [push],
  );

  return (
    <div className={`card ${s.term}`}>
      <div className={s.bar}>
        <div className={s.dots}>
          <i style={{ background: "var(--rose)" }} />
          <i style={{ background: "var(--amber)" }} />
          <i style={{ background: "var(--green)" }} />
          <span className={s.barTitle}>
            jiko@jas-01: ~ (ttyUSB0 115200)
          </span>
        </div>
        <button
          type="button"
          className={s.clear}
          onClick={() => setLines([])}
        >
          CLEAR
        </button>
      </div>

      <div className={s.out} ref={outRef} aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={l.tone ? s[l.tone] : undefined}>
            {l.text}
          </div>
        ))}
      </div>

      <div className={s.chips}>
        {CHIPS.map((c) => (
          <button key={c} type="button" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>

      <form
        className={s.in}
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
      >
        <span className={s.prompt} aria-hidden="true">
          guest@jas-01:~$
        </span>
        <label className="visually-hidden" htmlFor="console-input">
          Console command
        </label>
        <input
          id="console-input"
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          placeholder="type help"
        />
      </form>
    </div>
  );
}

export function DirectLine() {
  return (
    <div className={`card ${s.uplink}`}>
      <span className={s.open}>OPEN TO ROLES</span>

      {/* The pitch is the panel, not a caption on it. */}
      <p className={s.pitch}>
        Open to embedded and systems roles, and to leading the people who work
        on them. No form in the middle — these go straight to me.
      </p>

      <CopyEmail />

      <ul className={s.links}>
        <li>
          <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
        </li>
        <li>
          <a
            href={`https://${profile.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={`https://${profile.github}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </li>
      </ul>
    </div>
  );
}

/**
 * The address is plain selectable text with a copy button beside it, not a
 * link.
 *
 * A bare `mailto:` does nothing when the machine has no registered handler —
 * which is most people, since mail is usually a browser tab — and the click
 * looks like a hang. Clipboard writes also need a real user gesture and can be
 * refused, so the failure path has to say something rather than go quiet.
 * Either way the address itself stays selectable, which needs no JS at all.
 */
function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");

  const copy = async () => {
    const text = profile.email;
    let ok = false;

    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      /* No secure context, no user activation, or permission refused. */
    }

    if (!ok) {
      /* Select the address so the reader can just press the copy shortcut. */
      const node = document.getElementById("contact-email");
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }

    setState(ok ? "copied" : "manual");
    window.setTimeout(() => setState("idle"), 2600);
  };

  const message =
    state === "copied"
      ? "Copied"
      : state === "manual"
        ? "Selected — press Ctrl+C"
        : null;

  return (
    <div className={s.emailRow}>
      <span className={s.emailText} id="contact-email">
        {profile.email}
      </span>

      <button
        type="button"
        className={s.copyBtn}
        onClick={copy}
        data-state={state}
      >
        {state === "copied" ? "Copied" : "Copy"}
      </button>

      <span className="visually-hidden" role="status" aria-live="polite">
        {message ?? ""}
      </span>

      {state === "manual" && (
        <span className={s.copyHint}>Selected — press Ctrl+C</span>
      )}
    </div>
  );
}
