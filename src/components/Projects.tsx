import Section from "./Section";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "Natija",
      description:
        "A laboratory management system for small diagnostic labs. Core MVP workflows are built; QA and release preparation are pending.",
      imageUrl: "",
      liveUrl: "",
      repoUrl: "",
      caseStudyUrl: "/work/natija",
      tags: ["React", "Express", "Prisma", "PostgreSQL"],
      status: "in-progress" as const,
    },
    {
      title: "Gitlyzer",
      description:
        "Gitlyzer is a web application that analyzes GitHub profiles and repositories to provide clear insights into a developer’s activity and contributions. It presents data such as repository statistics, languages used, and contribution patterns through a clean and intuitive interface. The project focuses on API integration, data processing, and transforming raw GitHub data into meaningful, easy-to-understand insights.",
      imageUrl: "/projects/gitlyzer.webp",
      liveUrl: "https://git-scope-eight.vercel.app/",
      repoUrl: "https://github.com/mehmoodtanoli/GitScope.git",
      tags: ["React", "Tailwind CSS", "API Integrations"],
      status: "completed" as const,
    },
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce application built with React, Tailwind CSS, Node.js, Express, and MongoDB. It features a modern, responsive UI for browsing products and managing the shopping cart, along with a RESTful backend API for handling products, users, and orders. The project demonstrates clean architecture, API integration, and end-to-end full-stack development with a focus on scalability and performance.",
      imageUrl: "/projects/e-commerce.webp",
      liveUrl: "",
      repoUrl: "https://github.com/mehmoodtanoli",
      tags: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "Stripe",
      ],
      status: "completed" as const,
    },
    {
      title: "Multi-tenant SaaS System",
      description:
        "A scalable multi-tenant SaaS platform designed to help businesses manage clients, projects, invoices, and team collaboration in one centralized system. Built with a full-stack architecture, the application focuses on performance, security, and clean UI/UX. It includes role-based access control, real-time updates, and modular components to support growing teams and production-level deployment.",
      imageUrl: "",
      liveUrl: "",
      repoUrl: "https://github.com/mehmoodtanoli/Multi-tenant-SaaS-System-CPMS-.git",
      tags: ["React", "Tailwind", "Node.js", "Express", "Supabase"],
      status: "in-progress" as const,
    },
  ];

  return (
    <Section
      id="projects"
      eyebrow="02 / SELECTED WORK"
      title="Projects in progress and in the wild."
      description="A selection of existing projects. Follow the links to explore the live sites and source."
    >
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
