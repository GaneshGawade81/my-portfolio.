
import {
  Mail,
  Download,
  ArrowRight
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn
} from "react-icons/fa";

import "./Home.css";

function Home() {
  return (
    <section className="home-section" id="home">

      {/* Introduction */}
      <div className="home-content">

        <h3>Hello, I'm</h3>

        <h1>
          Ganesh <span>Gawade</span>
        </h1>

        <h2>Java Full Stack Developer</h2>

        <p>
          I am a Final Year Computer Engineering student
          passionate about Java Development, Web Technologies
          and building real-world applications.

          I enjoy learning new technologies and solving
          problems through programming.
        </p>

        {/* Buttons */}
        <div className="home-buttons">

          <a href="#projects" className="primary-btn">
            View Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="/Resume.pdf"
            download
            className="secondary-btn"
          >
            Download Resume
            <Download size={18} />
          </a>

        </div>

        {/* Social Links */}
        <div className="social-links">

          <a
            href="https://github.com/GaneshGawade81"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://linkedin.com/in/ganesh-gawade-726957352"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={22} />
          </a>

          <a
            href="mailto:ganeshgawade8111@gmail.com"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>

        </div>

      </div>

      {/* Profile Photo */}
      <div className="home-image">

        <div className="image-glow">

          <img
            src="/photo.png"
            alt="Ganesh Gawade"
          />

        </div>

      </div>

    </section>
  );
}

export default Home;
