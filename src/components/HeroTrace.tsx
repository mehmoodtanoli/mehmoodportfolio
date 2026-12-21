import { useState } from "react";

const HeroTrace = () => {
  const [skipped, setSkipped] = useState(false);

  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> MERN STACK DEVELOPER · ABBOTTABAD, PK</p>
        <h1>Mehmood Ejaz<span className="hero-period">.</span></h1>
        <p className="hero-lede">
          I build thoughtful web experiences from the interface to the database.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">See work <span aria-hidden="true">↘</span></a>
          <a className="button button-quiet" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className={`trace-panel${skipped ? " trace-skipped" : ""}`} aria-label="Request trace: React to Express to Node.js to PostgreSQL and back">
        <div className="trace-meta"><span>REQUEST TRACE</span><span>200 OK</span></div>
        <svg className="trace-svg" viewBox="0 0 640 174" role="img" aria-labelledby="trace-title trace-desc">
          <title id="trace-title">A request and response through the MERN stack</title>
          <desc id="trace-desc">A request travels from React through Express and Node.js to PostgreSQL, then returns.</desc>
          <path className="trace-line" d="M75 76 H565 M565 96 H75" />
          <path className="trace-line trace-line-response" d="M565 96 H75" />
          <circle className="trace-packet" r="5">
            <animateMotion dur="4.8s" fill="freeze" path="M75 76 H565 V96 H75" />
          </circle>
          <g className="trace-node"><rect x="25" y="46" width="100" height="60" rx="8" /><text x="75" y="82">React</text></g>
          <g className="trace-node"><rect x="185" y="46" width="100" height="60" rx="8" /><text x="235" y="82">Express</text></g>
          <g className="trace-node"><rect x="345" y="46" width="100" height="60" rx="8" /><text x="395" y="82">Node</text></g>
          <g className="trace-node"><rect x="505" y="46" width="100" height="60" rx="8" /><text x="555" y="82">PostgreSQL</text></g>
          <text className="trace-label" x="75" y="137">REQUEST</text>
          <text className="trace-label" x="555" y="137">RESPONSE</text>
        </svg>
        <button className="trace-skip" type="button" onClick={() => setSkipped(true)}>Skip animation <span aria-hidden="true">↗</span></button>
      </div>
      <a className="scroll-cue" href="#projects"><span /> SCROLL TO EXPLORE</a>
    </section>
  );
};

export default HeroTrace;
