import Section from "./Section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const About = () => {
  const highlights = [
    {
      title: "Clean UI",
      description:
        "Designing interfaces that are simple, modern, and easy to navigate.",
    },
    {
      title: "Thoughtful UX",
      description:
        "Mapping flows and interactions that make websites intuitive and user-friendly.",
    },
    {
      title: "Solid Code",
      description:
        "Building reliable, maintainable, and responsive full-stack applications using modern tooling.",
    },
  ];

  const techStack = [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Tailwind CSS",
    "Supabase",
    "JavaScript",
    "GitHub",
    "Figma",
    "AWS",
    "API Integrations",
    "Python",
    "Docker",
  ];

  return (
    <Section
      id="about"
      eyebrow="About"
      title="Hi, I'm Mehmood."
      description="I enjoy turning ideas into polished, functional web experiences. My work blends clean, responsive design with robust full-stack development, helping projects come to life from concept to deployment."
    >
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <img
              src="/avatar.jfif"
              alt="Mehmood"
              className="h-20 w-20 rounded-full object-cover"
            />
            <div>
              <p className="text-lg font-heading font-semibold">Mehmood</p>
              <p className="text-sm text-muted-foreground">
                Full-Stack Developer + Designer
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            I enjoy turning ideas into polished, functional web experiences. My
            work blends clean, responsive design with robust full-stack
            development, helping projects come to life from concept to
            deployment.
          </p>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Tech stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border/70 bg-background px-3 py-1 text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1">
          {highlights.map((item) => (
            <Card key={item.title} hoverable>
              <CardHeader>
                <CardTitle className="font-heading text-lg">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
