
import {
  FaGithub,
  FaExternalLinkAlt,
  FaShieldAlt,
  FaShoppingCart,
  FaBook
} from "react-icons/fa";

<div className="projects-container reveal"></div>

import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "AgentShield AI",
      category: "Final Year Project",
      description:
        "An AI security solution designed to protect AI agents against malicious and unwanted prompts. It focuses on prompt scanning, attack prevention, attack recovery and self-healing mechanisms.",
      technologies: [
        "Java",
        "React",
        "JavaScript",
        "Database",
        "Docker"
      ],
      icon: <FaShieldAlt />,
      github: "",
      demo: "",
      status: "In Development"
    },

    {
      title: "Amazon Clone",
      category: "Frontend Web Development",
      description:
        "A responsive e-commerce website inspired by Amazon, featuring product cards, navigation, signup interface and interactive frontend elements.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Design"
      ],
      icon: <FaShoppingCart />,
      github: "",
      demo: "",
      status: "Completed"
    },

    {
      title: "E-Notes Management System",
      category: "Web Application",
      description:
        "A web-based application designed to organize and manage digital notes, making it easier for users to create, store and access study materials.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Database"
      ],
      icon: <FaBook />,
      github: "",
      demo: "",
      status: "Completed"
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="projects-container">

        {/* Heading */}
        <div className="section-heading">
          <h2>My <span>Projects</span></h2>
          <p>Some projects I have worked on</p>
        </div>

        {/* Project Cards */}
        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <div className="project-icon">
                {project.icon}
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="project-tech">

                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              <div className="project-status">
                {project.status}
              </div>

              {/* Links */}
              <div className="project-links">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
