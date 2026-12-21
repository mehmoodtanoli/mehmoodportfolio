import Section from "./Section";
const About = () => {
  return (
    <Section
      id="about"
      eyebrow="ABOUT"
      title="Building with purpose."
      description="Mehmood Ejaz, also known as Mehmood Tanoli, is a MERN stack developer based in Abbottabad, Pakistan."
    >
      <div className="about-grid">
        <div className="about-profile">
            <img
              src="/avatar.jfif"
              alt="Portrait of Mehmood Ejaz"
              width="80"
              height="80"
              loading="lazy"
              decoding="async"
            />
          <div>
            <p className="about-name">Mehmood Ejaz</p>
            <p className="about-meta">Also known as Mehmood Tanoli</p>
          </div>
        </div>
        <div className="about-details">
          <p>Final-year BS Computer Science student at PAF-IAST.</p>
          <p>Based in Abbottabad, Pakistan.</p>
        </div>
      </div>
    </Section>
  );
};

export default About;
