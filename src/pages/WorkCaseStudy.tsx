import { Link, useParams } from "react-router-dom";
import Footer from "@/components/Footer";
import { caseStudies } from "@/data/caseStudies";

const WorkCaseStudy = () => {
  const { slug } = useParams();
  const study = slug ? caseStudies[slug] : undefined;

  if (!study) {
    return (
      <main className="case-not-found">
        <p className="eyebrow">CASE STUDY NOT FOUND</p>
        <h1>This project page isn’t available.</h1>
        <Link className="project-link project-link-live" to="/">Back to portfolio</Link>
      </main>
    );
  }

  const { sections } = study;

  return (
    <div className="case-page">
      <header className="case-nav">
        <div className="section-wrap case-nav-inner">
          <Link className="brand-mark" to="/" aria-label="Mehmood Ejaz home">ME<span>.</span></Link>
          <Link className="case-back" to="/#projects">← All projects</Link>
        </div>
      </header>
      <main className="case-main section-wrap">
        <header className="case-hero">
          <p className="eyebrow">CASE STUDY / FINAL YEAR PROJECT</p>
          <h1>{study.title}<span className="hero-period">.</span></h1>
          <p className="case-former-name">{study.formerName}</p>
          <p className="case-summary">{study.description}</p>
          <p className="case-status"><span className="status-dot" /> {study.status}</p>
        </header>

        <section className="case-section" aria-labelledby="case-problem">
          <p className="eyebrow">01 / THE PROBLEM</p>
          <h2 id="case-problem">Moving lab workflows beyond paper.</h2>
          <p>{sections.problem}</p>
        </section>

        <section className="case-section" aria-labelledby="case-users">
          <p className="eyebrow">02 / WHO IT SERVES</p>
          <h2 id="case-users">Designed around the lab workflow.</h2>
          <p>{sections.users}</p>
        </section>

        <section className="case-section" aria-labelledby="case-features">
          <p className="eyebrow">03 / CURRENT CAPABILITIES</p>
          <h2 id="case-features">Built for the core MVP workflow.</h2>
          <ul className="case-feature-list">
            {sections.features.map((feature) => (
              <li key={feature.label}>
                <span>{feature.label}</span>
                <span className="case-built">{feature.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="case-architecture">
          <p className="eyebrow">04 / ARCHITECTURE</p>
          <h2 id="case-architecture">A four-part application stack.</h2>
          <ol className="case-architecture" aria-label="Natija application architecture">
            {sections.architecture.map((layer, index) => (
              <li key={layer}>
                <span className="architecture-index">0{index + 1}</span>
                <span>{layer}</span>
                {index < sections.architecture.length - 1 ? <span className="architecture-arrow" aria-hidden="true">↓</span> : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section" aria-labelledby="case-decisions">
          <p className="eyebrow">05 / KEY DECISION</p>
          <h2 id="case-decisions">Keep the MVP focused.</h2>
          <p>{sections.decision}</p>
        </section>

        <section className="case-section" aria-labelledby="case-challenges">
          <p className="eyebrow">06 / CHALLENGES & NEXT STEPS</p>
          <h2 id="case-challenges">Known limits, clear directions.</h2>
          <div className="case-challenges">
            {sections.challenges.map((challenge) => (
              <article className="case-challenge" key={challenge.title}>
                <h3>{challenge.title}</h3>
                <p>{challenge.detail}</p>
                <p><strong>Next step:</strong> {challenge.nextStep}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-current-status" aria-labelledby="case-status">
          <p className="eyebrow">07 / CURRENT STATUS</p>
          <h2 id="case-status">In development.</h2>
          <p>{study.status}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WorkCaseStudy;
