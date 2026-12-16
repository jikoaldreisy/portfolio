"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import s from "./ThemeToggle.module.css";

type Theme = "light" | "dark";

const KEY = "theme";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export default function ThemeToggle() {
  /* Starts null so the server and the first client render agree; the real
     value is only knowable in the browser. */
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {
      /* storage disabled */
    }
    setTheme(stored === "light" || stored === "dark" ? stored : systemTheme());

    /* With no explicit choice saved, keep following the OS if it changes. */
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {
        /* storage disabled */
      }
      if (!saved) setTheme(systemTheme());
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage disabled — the choice still holds for this session */
    }
  };

  const label =
    theme === null
      ? "Switch theme"
      : `Switch to ${theme === "light" ? "dark" : "light"} theme`;

  return (
    <button
      type="button"
      className={`btn ${s.toggle}`}
      onClick={toggle}
      title={label}
      aria-label={label}
    >
      {/* Both icons ship; CSS shows whichever the active theme calls for, so
          the button is correct even before the effect has run. */}
      <span className={s.sun} aria-hidden="true">
        <Icon name="sun" size={15} />
      </span>
      <span className={s.moon} aria-hidden="true">
        <Icon name="moon" size={15} />
      </span>
    </button>
  );
}
