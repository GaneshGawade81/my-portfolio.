
import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiMysql,
  SiMongodb,
} from "react-icons/si";

import "./Skills.css";

function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", icon: <FaJava /> },
        { name: "C++", icon: <span>C++</span> },
        { name: "Python", icon: <FaPython /> },
      ],
    },

    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
        { name: "JavaScript", icon: <FaJs /> },
        { name: "React", icon: <FaReact /> },
      ],
    },

    {
      title: "Backend Development",
      skills: [
        { name: "Java", icon: <FaJava /> },
        { name: "Node.js", icon: <FaNodeJs /> },
      ],
    },

    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: <SiMysql /> },
        { name: "MongoDB", icon: <SiMongodb /> },
      ],
    },

    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub", icon: <FaGithub /> },
        { name: "VS Code", icon: <span>VS</span> },
      ],
    },
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        {/* Section Heading */}
        <div className="section-heading">
          <h2>My <span>Skills</span></h2>
          <p>Technologies and tools I work with</p>
        </div>

        {/* Skills Cards */}
        <div className="skills-grid">

          {skillCategories.map((category, index) => (

            <div className="skill-card" key={index}>

              <h3>{category.title}</h3>

              <div className="skill-items">

                {category.skills.map((skill, i) => (

                  <div className="skill-item" key={i}>

                    <div className="skill-icon">
                      {skill.icon}
                    </div>

                    <span>{skill.name}</span>

                  </div>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
