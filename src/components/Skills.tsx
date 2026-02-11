import {
  SiCss3,
  SiExpress,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import Section from "./Section";
import SkillItem from "./SkillItem";

const Skills = () => {
  const skills = [
    { label: "React", icon: <SiReact className="h-5 w-5" /> },
    { label: "Tailwind CSS", icon: <SiTailwindcss className="h-5 w-5" /> },
    { label: "HTML5", icon: <SiHtml5 className="h-5 w-5" /> },
    { label: "CSS3", icon: <SiCss3 className="h-5 w-5" /> },
    { label: "MongoDB", icon: <SiMongodb className="h-5 w-5" /> },
    { label: "Express", icon: <SiExpress className="h-5 w-5" /> },
    { label: "Node.js", icon: <SiNodedotjs className="h-5 w-5" /> },
    { label: "GitHub", icon: <SiGithub className="h-5 w-5" /> },
    { label: "CI/CD", icon: <SiGithubactions className="h-5 w-5" /> },
    { label: "API Integration", icon: <SiPostman className="h-5 w-5" /> },
    { label: "Front-End", icon: <SiReact className="h-5 w-5" /> },
    { label: "Back-End", icon: <SiNodedotjs className="h-5 w-5" /> },
  ];

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I use to build and design."
      description="A practical stack focused on clean interfaces, fast performance, and maintainable code."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <SkillItem key={skill.label} icon={skill.icon} label={skill.label} />
        ))}
      </div>
    </Section>
  );
};

export default Skills;
