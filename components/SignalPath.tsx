"use client";

import { useState } from "react";
import { signalPath, type Accent } from "@/content/resume";
import Icon from "./Icon";
import s from "./SignalPath.module.css";

const ICON: Record<Accent, "chip" | "signal" | "screen"> = {
  green: "chip",
  amber: "signal",
  cyan: "screen",
};

const IDLE: Record<"device" | "app", string> = {
  device:
    "Device side: the two processors inside the box and the seam between them.",
  app: "App side: the seam, and the interface and API that sit on top of it.",
};

/**
 * The hero's centrepiece. Four stages from the real-time loop out to the
 * screen, with a filter that dims whichever half you are not asking about.
 * Every stage is a real button, so this works with a keyboard.
 */
export default function SignalPath() {
  const [domain, setDomain] = useState<"device" | "app">("device");
  const [detail, setDetail] = useState<string | null>(null);
  const [accent, setAccent] = useState<Accent | null>(null);

  const pick = (mode: "device" | "app") => {
    setDomain(mode);
    setDetail(null);
    setAccent(null);
  };

  return (
    <div className={`card ${s.card}`}>
      <div className={s.top}>
        <h2 className={s.heading}>
          <span className={s.dot} aria-hidden="true" />
          SIGNAL PATH // DEVICE TO SCREEN
        </h2>

        <div className={s.seg} role="group" aria-label="Filter the signal path">
          <button
            type="button"
            aria-pressed={domain === "device"}
            onClick={() => pick("device")}
          >
            DEVICE
          </button>
          <button
            type="button"
            aria-pressed={domain === "app"}
            onClick={() => pick("app")}
          >
            APP
          </button>
        </div>
      </div>

      <div className={s.nodes}>
        {signalPath.map((n, i) => {
          const dim = n.domain !== domain && n.domain !== "both";
          return (
            <div key={n.id}>
              {i > 0 && (
                <div className={s.bus} data-accent={n.accent} aria-hidden="true">
                  <i />
                </div>
              )}
              <button
                type="button"
                className={s.node}
                data-accent={n.accent}
                data-dim={dim}
                onClick={() => {
                  setDetail(n.detail);
                  setAccent(n.accent);
                }}
              >
                <span className={s.nodeLeft}>
                  <span className={s.nodeIcon} data-accent={n.accent}>
                    <Icon name={ICON[n.accent]} />
                  </span>
                  <span className={s.nodeText}>
                    <span className={s.nodeTitle}>{n.title}</span>
                    <span className={s.nodeSub}>{n.sub}</span>
                  </span>
                </span>
                <span className={s.tag} data-accent={n.accent}>
                  {n.tag}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className={s.readout}>
        <div className={s.readoutTop}>
          <span>BUS INSPECTOR</span>
          <span className={s.readoutMode}>
            {domain === "device" ? "DEVICE SIDE" : "APP SIDE"}
          </span>
        </div>
        <p className={s.readoutBody} data-accent={accent ?? undefined} aria-live="polite">
          {detail ?? IDLE[domain]}
        </p>
      </div>
    </div>
  );
}
