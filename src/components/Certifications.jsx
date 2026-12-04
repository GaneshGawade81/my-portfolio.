
import {
  Award,
  ExternalLink,
  CheckCircle,
  Code,
} from "lucide-react";

import "./Certifications.css";

function Certifications() {
  const certificates = [
    {
      title: "Python Programming Training",
      organization: "Python Training Program",
      description:
        "Completed Python training and gained practical knowledge of programming concepts, syntax, and problem-solving.",
      skills: ["Python", "Programming", "Problem Solving"],
      status: "Completed",
      link: "",
    },
    {
      title: "Java & DSA Internship",
      organization: "Talent Battle",
      description:
        "Successfully completed internship training focused on Core Java, Data Structures and Algorithms, and coding practice.",
      skills: ["Java", "DSA", "Coding"],
      status: "Completed",
      link: "",
    },
  ];

  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">

        <div className="certifications-heading">
          <span className="section-tag">MY ACHIEVEMENTS</span>
          <h2>Certifications</h2>
          <p>
            Certificates and training programs that reflect my
            continuous learning and technical growth.
          </p>
        </div>

        <div className="certifications-grid">
          {certificates.map((certificate, index) => (
            <div className="certificate-card" key={index}>

              <div className="certificate-top">
                <div className="certificate-icon">
                  <Award size={28} />
                </div>

                <span className="certificate-status">
                  <CheckCircle size={14} />
                  {certificate.status}
                </span>
              </div>

              <div className="certificate-content">
                <h3>{certificate.title}</h3>

                <h4>{certificate.organization}</h4>

                <p>{certificate.description}</p>

                <div className="certificate-skills">
                  {certificate.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                {certificate.link ? (
                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-button"
                  >
                    View Certificate
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span className="certificate-note">
                    <Code size={15} />
                    Certificate link will be added
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;
