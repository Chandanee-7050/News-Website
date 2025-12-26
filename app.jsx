import './style.css'

function App() {
  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <h1>Chandanee Kumari Singh</h1>
        <p>Full Stack Java Developer</p>

        <div className="contact">
          <span>📧 chandaneekumarisingh7050@gmail.com</span>
          <span>📞 +91 70502 34484</span>
          <a
            href="https://www.linkedin.com/in/chandanee-kumari-singh-9077b4223"
            target="_blank"
            rel="noreferrer"
          >
            🔗 LinkedIn
          </a>
        </div>
      </header>

      {/* About */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate Computer Science graduate with strong knowledge of
          Core Java, Full Stack Web Development, and Data Structures & Algorithms.
          I enjoy building secure, scalable web applications and continuously
          learning new technologies.
        </p>
      </section>

      {/* Skills */}
      <section className="section">
        <h2>Skills</h2>
        <ul className="skills">
          <li>Core Java</li>
          <li>HTML, CSS, JavaScript</li>
          <li>React.js</li>
          <li>SQL</li>
          <li>AWS (EC2, S3)</li>
          <li>DSA & OOP</li>
        </ul>
      </section>

      {/* Projects */}
      <section className="section">
        <h2>Projects</h2>
        <div className="card">
          <h3>Improving ATM Security via Face Recognition</h3>
          <p>
            Designed a facial recognition-based ATM authentication system
            to improve security and prevent fraud.
          </p>
        </div>
      </section>

      {/* Internship */}
      <section className="section">
        <h2>Internship</h2>
        <div className="card">
          <h3>Data Science Intern – DIGISAMAKSH Pvt. Ltd.</h3>
          <p>Nov 2024 – Apr 2025 (Remote)</p>
          <ul>
            <li>Data preprocessing and visualization</li>
            <li>Business Intelligence reporting</li>
            <li>AWS cloud deployment learning</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <h2>Education</h2>
        <p><strong>B.Tech – Computer Science & Engineering</strong></p>
        <p>Dr. MGR Educational & Research Institute, Chennai</p>
        <p>CGPA: 8.99 (2021–2025)</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Chandanee Kumari Singh</p>
      </footer>

    </div>
  )
}

export default App
