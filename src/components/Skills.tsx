import Section from "./Section";

const Skills = () => {
  const groups = [
    { title: "Interface", items: ["React", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"] },
    { title: "Server & data", items: ["Node.js", "Express", "MongoDB", "Supabase", "API Integrations"] },
    { title: "Tools & other", items: ["GitHub", "CI/CD", "Figma", "AWS", "Python", "Docker"] },
  ];

  return (
    <Section
      id="skills"
      eyebrow="03 / TOOLKIT"
      title="A stack, grouped by use."
      description="Technologies and tools already represented across my projects and portfolio."
    >
      <div className="skills-grid">
        {groups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
