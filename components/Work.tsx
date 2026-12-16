"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { categories, projects, type Project } from "@/content/resume";
import Icon from "./Icon";
import s from "./Work.module.css";

type Category = (typeof categories)[number];

export default function Work() {
  const [cat, setCat] = useState<Category>("ALL");
  const [openId, setOpenId] = useState<string | null>(null);

  const list =
    cat === "ALL" ? projects : projects.filter((p) => p.category === cat);
  const open = projects.find((p) => p.id === openId) ?? null;

  const count = (c: Category) =>
    c === "ALL"
      ? projects.length
      : projects.filter((p) => p.category === c).length;

  return (
    <section id="work" aria-labelledby="work-h">
      <div className="secHead">
        <div>
          <div className="eyebrow" style={{ color: "var(--green)" }}>
            // 01. DELIVERED_SYSTEMS
          </div>
          <h2 id="work-h" className="secTitle">
            What I actually built
          </h2>
        </div>

        <div className={s.filters} role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {c} [{String(count(c)).padStart(2, "0")}]
            </button>
          ))}
        </div>
      </div>

      <ul className={s.grid}>
        {list.map((p) => (
          <li key={p.id}>
            <ProjectCard project={p} onOpen={() => setOpenId(p.id)} />
          </li>
        ))}
      </ul>

      {open && <Inspector project={open} onClose={() => setOpenId(null)} />}
    </section>
  );
}

function ProjectCard({
  project: p,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={`card ${s.card}`}
      data-accent={p.accent}
      onClick={onOpen}
      aria-haspopup="dialog"
    >
      <span className={s.cardTop}>
        <span className={s.cat} data-accent={p.accent}>
          {p.category}
        </span>
        <span className={s.status}>{p.status}</span>
      </span>

      <span className={s.title}>{p.title}</span>
      <span className={s.summary}>{p.summary}</span>

      {/* One quiet line beats two rows of bordered chips repeated per card. */}
      <span className={s.stackLine}>{p.stack.join(", ")}</span>

      <span className={s.foot}>
        <span className={s.footMetrics}>
          {p.metrics.map((m) => (
            <span key={m.label} className={s.footMetric}>
              <b>{m.value}</b> {m.label}
            </span>
          ))}
        </span>
        <span className={s.inspect}>
          Inspect
          <Icon name="arrow" size={14} strokeWidth={2.4} />
        </span>
      </span>
    </button>
  );
}

function Inspector({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Focus the dialog on open, restore focus on close, and keep Tab inside
     while it is up — the three things a modal has to get right. */
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, []);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  return (
    <div
      className={s.scrim}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <div
        ref={panelRef}
        className={`card ${s.panel}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="insp-title"
      >
        <button
          ref={closeRef}
          type="button"
          className={s.close}
          onClick={onClose}
          aria-label="Close"
        >
          <Icon name="close" size={16} />
        </button>

        <header className={s.head}>
          <div className={s.inspCat} data-accent={p.accent}>
            {p.category} // {p.status}
          </div>
          <h3 id="insp-title" className={s.inspTitle}>
            {p.title}
          </h3>
          <p className={s.inspSummary}>{p.summary}</p>
          <p className={s.inspContext}>{p.context.join(", ")}</p>

          {p.shots && p.shots.length > 0 && (
            <ul className={s.shots}>
              {p.shots.map((shot) => (
                <li key={shot.src}>
                  <figure className={s.shot}>
                    {/* Plain img: the build is a static export with image
                        optimisation off, so next/image would add nothing. */}
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    {shot.caption && (
                      <figcaption className={s.shotCaption}>
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          )}

        </header>

        {/* The payoff, carried by one accent rule instead of a row of boxes. */}
        <ul className={s.results} data-accent={p.accent}>
          {p.result.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <section className={s.block}>
          <h4 className={s.blockLabel}>The problem</h4>
          <p className={s.body}>{p.problem}</p>
        </section>

        <section className={s.block}>
          <h4 className={s.blockLabel}>What I did</h4>
          <ul className={s.did}>
            {p.did.map((d) => (
              <li key={d} data-accent={p.accent}>
                {d}
              </li>
            ))}
          </ul>
        </section>

        <section className={s.block}>
          <h4 className={s.blockLabel}>The hard part</h4>
          <p className={s.body}>{p.hard}</p>
        </section>

        <section className={s.block}>
          <h4 className={s.blockLabel}>How it flowed</h4>
          <ol className={s.flow}>
            {p.flow.map((step, i) => (
              <li key={step}>
                <span className={s.flowN}>{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <footer className={s.foot2}>
          <p className={s.stackLineInsp}>{p.stack.join(", ")}</p>
        </footer>
      </div>
    </div>
  );
}
