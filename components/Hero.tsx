import { metrics, profile } from "@/content/resume";
import SignalPath from "./SignalPath";
import Icon from "./Icon";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="overview" className={s.hero} aria-label="Introduction">
      <div className={s.intro}>
        <span className={`pill ${s.badge}`}>
          <Icon name="prompt" size={13} />
          REV 3.1 // EMBEDDED SOFTWARE ENGINEER &amp; TEAM LEADER
        </span>

        <h1 className={s.title}>
          From <span className={s.green}>firmware on the board</span> to{" "}
          <span className={s.cyan}>the app on the screen</span>.
        </h1>

        <p className={s.lede}>{profile.lede}</p>

        <ul className={s.metrics}>
          {metrics.map((m) => (
            <li key={m.label} className={s.metric}>
              <span className={s.metricValue}>
                {m.value}
                {m.unit && (
                  <em className={s.metricUnit} data-accent={m.accent}>
                    {m.unit}
                  </em>
                )}
              </span>
              <span className={s.metricLabel}>{m.label}</span>
            </li>
          ))}
        </ul>

        <div className={s.cta}>
          <a className={`btn btnSolid ${s.ctaBtn}`} href="#embedded">
            Inspect the work
            <Icon name="arrow" size={14} strokeWidth={2.5} />
          </a>
          <a className={`btn ${s.ctaBtn}`} href="#console">
            <span className={s.prompt}>$</span> ./open_console.sh
          </a>
        </div>
      </div>

      <div className={s.figure}>
        <SignalPath />
      </div>
    </section>
  );
}
