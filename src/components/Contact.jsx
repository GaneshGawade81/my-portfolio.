
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="section-heading">
          <h2>Contact <span>Me</span></h2>
          <p>Let's connect and discuss opportunities</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Work Together</h3>
            <p>
              I am currently looking for opportunities as a Java
              Full Stack Developer. Feel free to contact me.
            </p>

            <div className="contact-item">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>ganeshgawade8111@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <FaPhone />
              <div>
                <h4>Phone</h4>
                <p>8888476281</p>
              </div>
            </div>

            <div className="contact-item">
              <FaLinkedin />
              <div>
                <h4>LinkedIn</h4>
                <a href="https://linkedin.com/in/ganesh-gawade-726957352"
                   target="_blank" rel="noreferrer">
                  View Profile
                </a>
              </div>
            </div>

            <div className="contact-item">
              <FaGithub />
              <div>
                <h4>GitHub</h4>
                <a href="https://github.com/GaneshGawade81"
                   target="_blank" rel="noreferrer">
                  View Projects
                </a>
              </div>
            </div>
          </div>

          <div className="contact-message">
            <h3>Have a Project or Opportunity?</h3>
            <p>
              I'm always interested in learning, collaborating,
              and exploring new opportunities.
            </p>

            <a
              href="mailto:ganeshgawade8111@gmail.com"
              className="contact-btn"
            >
              <FaEnvelope /> Send Me an Email
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
