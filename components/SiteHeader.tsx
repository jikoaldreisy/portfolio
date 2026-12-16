"use client";

import { useEffect, useState } from "react";
import { profile, sections } from "@/content/resume";
import { useActiveSection } from "./useActiveSection";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import s from "./SiteHeader.module.css";

const ids = sections.map((x) => x.id);

export default function SiteHeader() {
  const active = useActiveSection(ids, "overview");
  const [open, setOpen] = useState(false);
  const [uptime, setUptime] = useState("00:00");

  /* Session uptime. Deliberately a session counter rather than anything
     career-shaped — the real numbers live in the metric tiles. */
  useEffect(() => {
    const t0 = Date.now();
    const id = setInterval(() => {
      const secs = Math.floor((Date.now() - t0) / 1000);
      setUptime(
        `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(
          secs % 60,
        ).padStart(2, "0")}`,
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className={s.header}>
      <div className={`wrap ${s.bar}`}>
        <a className={s.brand} href="#top">
          <span className={s.mark} aria-hidden="true">
            <Icon name="chip" />
          </span>
          <span className={s.name}>
            JIKO<span className={s.nameAccent}>.SY</span>
          </span>
        </a>

        <div className={s.telemetry} aria-hidden="true">
          <span className={s.live}>
            <i />
            <i />
          </span>
          <span>
            SESSION <b className={s.tGreen}>{uptime}</b>
          </span>
          <span className={s.sep}>//</span>
          <span>
            UNIT <b className={s.tCyan}>{profile.unit}</b>
          </span>
        </div>

        <nav
          className={s.nav}
          data-open={open}
          aria-label="Sections"
          onClick={() => setOpen(false)}
        >
          {sections.map((x) => (
            <a
              key={x.id}
              href={`#${x.id}`}
              aria-current={active === x.id ? "true" : undefined}
            >
              // {x.label}
            </a>
          ))}
        </nav>

        <div className={s.actions}>
          <ThemeToggle />

          <a className="btn btnAccent" href={profile.resume} download>
            <Icon name="download" size={13} />
            <span className={s.cvLabel}>Resume</span>
          </a>

          <button
            type="button"
            className={`btn ${s.menuBtn}`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
