

import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle
} from "lucide-react";

import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="experience-heading">
          <span className="section-tag">MY JOURNEY</span>
          <h2>Experience</h2>
          <p>My professional experience and learning journey.</p>
        </div>

        <div className="experience-card reveal">

          <div className="experience-icon">
            <Briefcase size={28} />
          </div>

          <div className="experience-content">

            <span className="experience-status">
              <CheckCircle size={15} />
              Internship Completed
            </span>

            <h3>Java Development Intern</h3>
            <h4>Talent Battle</h4>

            <div className="experience-details">
              <span>
                <Calendar size={16} />
                Internship
              </span>

              <span>
                <MapPin size={16} />
                Remote / Online
              </span>
            </div>

            <p>
              Successfully completed a Java Development
              internship at Talent Battle, where I strengthened
              my programming fundamentals and practical
              development skills.
            </p>

            <h5>Key Learnings</h5>

            <ul>
              <li>Improved Java programming skills.</li>
              <li>Practiced object-oriented programming.</li>
              <li>Worked on practical coding exercises.</li>
              <li>Improved logical thinking and problem solving.</li>
            </ul>

            <div className="experience-tags">
              <span>Java</span>
              <span>OOP</span>
              <span>Problem Solving</span>
              <span>Programming</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
