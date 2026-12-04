
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* Section Heading */}
        <div className="section-heading">
          <h2>About <span>Me</span></h2>
          <p>Get to know me</p>
        </div>

        {/* About Content */}
        <div className="about-content">

          <div className="about-text">

            <h3>
              Computer Engineering Student &
              <span> Java Full Stack Developer</span>
            </h3>

            <p>
              I am a Final Year Computer Engineering student
              with a strong interest in Java Development,
              Full Stack Development and Software Engineering.
            </p>

            <p>
              I have knowledge of Java, C++, HTML, CSS,
              JavaScript, React, MySQL and MongoDB.
              I am continuously improving my programming
              and problem-solving skills.
            </p>

            <p>
              I enjoy developing practical projects,
              learning new technologies and exploring
              how software can solve real-world problems.
              My goal is to become a skilled Java Full Stack
              Developer.
            </p>

            <a href="#contact" className="about-btn">
              Let's Connect
            </a>

          </div>

          {/* Information Cards */}
          <div className="about-info">

            <div className="info-card">
              <h3>Education</h3>
              <p>BE Computer Engineering</p>
              <span>SPPU</span>
            </div>

            <div className="info-card">
              <h3>Primary Skill</h3>
              <p>Java Development</p>
              <span>Core Java & DSA</span>
            </div>

            <div className="info-card">
              <h3>Web Development</h3>
              <p>Frontend Development</p>
              <span>HTML, CSS, JavaScript, React</span>
            </div>

            <div className="info-card">
              <h3>Career Goal</h3>
              <p>Java Full Stack Developer</p>
              <span>Open to Opportunities</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
