import ProjectCard from "../components/ProjectCard";
import "../styles/style.css";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "My personal portfolio site built with React and CSS.",
      link: "#",
      tech: ["React", "CSS", "JavaScript"],
    },
    {
      title: "Mini EcoMarket System",
      description: "Farm-to-table simulation in C# with OOP principles.",
      link: "#",
      tech: ["C#", "OOP", "File I/O"],
    },
    {
      title: "BPO Research Analysis",
      description: "Qualitative analysis on Philippine BPOs and economic globalization.",
      link: "#",
      tech: ["Research", "Textual Analysis", "Report Writing"],
    },
    {
      title: "GTA Online Stats Tracker",
      description: "Track in-game stats and progress automatically.",
      link: "#",
      tech: ["JavaScript", "APIs", "Automation"],
    },
    {
      title: "Personal Blog",
      description: "A blog to showcase my thoughts, tutorials, and creative projects.",
      link: "#",
      tech: ["React", "Markdown", "CSS"],
    },
  ];

  return (
    <section className="page projects-section">
      <h1 className="section-title">Projects</h1>
      <div className="grid project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            link={project.link}
            tech={project.tech}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;