import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import LayerExplorer from "@/components/LayerExplorer";
import Console, { DirectLine } from "@/components/Console";
import { profile } from "@/content/resume";
import s from "./page.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <div className={`wrap ${s.stack}`} id="top">
          <Hero />
          <Work
            id="embedded"
            group="device"
            eyebrow="// 01. ON THE DEVICE"
            accent="var(--green)"
            title="Embedded systems"
            lede="Firmware for industrial hardware: getting processors to agree, shipping updates to units already in the field, and making the builds behind them reproducible."
          />

          <Work
            id="web"
            group="app"
            eyebrow="// 02. ON THE SCREEN"
            accent="var(--cyan)"
            title="Web applications"
            lede="The other end of the same system. Full-stack work built end to end and handed over."
          />
          <LayerExplorer />

          <section id="console" aria-labelledby="console-h">
            <div className="secHead">
              <div>
                <div className="eyebrow" style={{ color: "var(--amber)" }}>
                  // 04. SERIAL_INTERFACE
                </div>
                <h2 id="console-h" className="secTitle">
                  Get in touch
                </h2>
              </div>
            </div>

            <div className={s.consoleGrid}>
              <Console />
              <DirectLine />
            </div>
          </section>
        </div>
      </main>

      <footer className={s.footer}>
        <div className={`wrap ${s.footBar}`}>
          <span>
            {profile.name.toUpperCase()} // {profile.location.toUpperCase()}
          </span>
          <span>
            {profile.unit} {profile.revision.toUpperCase()} // BUILT WITH
            NEXT.JS
          </span>
        </div>
      </footer>
    </>
  );
}
