"use client";

import { useRef, useState } from "react";
import { layers } from "@/content/resume";
import Icon from "./Icon";
import s from "./LayerExplorer.module.css";

/** Default to L2: the layer the career actually sits on. */
const DEFAULT = 1;

export default function LayerExplorer() {
  const [active, setActive] = useState(DEFAULT);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const layer = layers[active];

  /* The list renders top-down (L5 first), so arrow keys have to move through
     visual order rather than array order. */
  const order = [...layers].reverse();

  const onKeyDown = (e: React.KeyboardEvent) => {
    const pos = order.findIndex((l) => l.id === active);
    let next = pos;
    if (e.key === "ArrowDown") next = Math.min(order.length - 1, pos + 1);
    else if (e.key === "ArrowUp") next = Math.max(0, pos - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = order.length - 1;
    else return;
    e.preventDefault();
    const id = order[next].id;
    setActive(id);
    btns.current[id]?.focus();
  };

  return (
    <section id="stack" aria-labelledby="stack-h">
      <div className="secHead">
        <div>
          <div className="eyebrow" style={{ color: "var(--cyan)" }}>
            // 03. SYSTEM_TOPOLOGY
          </div>
          <h2 id="stack-h" className="secTitle">
            Layer explorer
          </h2>
          <p className={s.lede}>
            Five layers, bottom to top. Pick one to see the tools and protocols
            I work with there.
          </p>
        </div>
      </div>

      <div className={s.layout}>
        <div
          className={s.list}
          role="group"
          aria-label="Stack layers"
          onKeyDown={onKeyDown}
        >
          {order.map((l) => (
            <button
              key={l.id}
              ref={(el) => {
                btns.current[l.id] = el;
              }}
              type="button"
              className={s.layer}
              data-accent={l.accent}
              aria-pressed={l.id === active}
              onClick={() => setActive(l.id)}
            >
              <span className={s.layerLeft}>
                <span className={s.code} data-accent={l.accent}>
                  {l.code}
                </span>
                <span className={s.layerText}>
                  <span className={s.layerName}>{l.name}</span>
                  <span className={s.layerSub}>{l.sub}</span>
                </span>
              </span>
              <span className={s.chevron} data-on={l.id === active}>
                <Icon name="chevron" />
              </span>
            </button>
          ))}
        </div>

        <div className={`card ${s.inspector}`}>
          <div className={s.inspCode} data-accent={layer.accent}>
            {layer.code} // {layer.name.toUpperCase()}
          </div>
          <h3 className={s.inspTitle}>{layer.title}</h3>
          <p className={s.inspDesc}>{layer.description}</p>

          <div className={s.cols}>
            <div className={s.box}>
              <div className="specLabel">what I use</div>
              <div className={s.chips}>
                {layer.tools.map((t) => (
                  <span key={t} className={`chip ${s.chipPanel}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className={s.box}>
              <div className="specLabel">how things talk</div>
              <div className={s.chips}>
                {layer.protocols.map((t) => (
                  <span
                    key={t}
                    className={`chip ${s.chipPanel}`}
                    data-accent={layer.accent}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={s.snippet}>
            <div className={s.snippetTop}>
              <span>WORKING PRINCIPLE</span>
              <span data-accent={layer.accent}>{layer.code}</span>
            </div>
            <pre className={s.pre}>{layer.principle}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
