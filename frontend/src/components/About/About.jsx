import "./About.css";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import { FaGraduationCap, FaCode, FaAward, FaBrain, FaBriefcase } from "react-icons/fa";
import profileImg from "../../assets/images/profile.jpg";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <SectionHeading
          badgeText="Overview"
          titleText="Professional"
          titleHighlight="Profile"
        />

        <div className="about-wrapper">
          {/* Left Side: Profile Image & Card */}
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-card">
              <div className="about-card-glow"></div>
              <div className="card-content">
                <div className="profile-img-container">
                  <img src={profileImg} alt="Karan Kumar Verma" className="profile-img" />
                </div>
                <h3>Karan Kumar Verma</h3>
                <p className="card-role">Computer Science Student | AI &amp; Machine Learning</p>
                
                <div className="card-details">
                  <div className="detail-row">
                    <strong>Location:</strong> <span>Kolkata, India</span>
                  </div>
                  <div className="detail-row">
                    <strong>Education:</strong> <span>B.Tech CSE (AI &amp; ML)</span>
                  </div>
                  <div className="detail-row">
                    <strong>Email:</strong> <span>karan.kr.v24@gmail.com</span>
                  </div>
                  <div className="detail-row">
                    <strong>GitHub:</strong> <a href="https://github.com/Karan-syntax" target="_blank" rel="noopener noreferrer" style={{color: "var(--primary)", textDecoration: "underline"}}>github.com/Karan-syntax</a>
                  </div>
                  <div className="detail-row">
                    <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/karan-kumar-verma-741aa0324/" target="_blank" rel="noopener noreferrer" style={{color: "var(--primary)", textDecoration: "underline"}}>linkedin.com/in/karan-kumar-verma-741aa0324</a>
                  </div>
                </div>

                <div className="about-tags">
                  <span className="about-tag">Java / Spring Boot</span>
                  <span className="about-tag">Python / AI &amp; ML</span>
                  <span className="about-tag">React / JavaScript</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Text & Quick Highlights */}
          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="about-text">
              I am a B.Tech Computer Science and Engineering student specializing in AI and Machine Learning at Narula Institute of Technology, Kolkata. I build full-stack applications and AI-powered tools, with a strong interest in backend and software engineering.
            </p>
            <p className="about-text">
              As a Trainee Intern at Euphoria, I am gaining practical experience with retrieval-augmented generation, LangChain, document processing, embeddings, and machine-learning workflows.
            </p>

            <div className="about-grid">
              <div className="about-grid-card">
                <FaGraduationCap className="grid-card-icon" />
                <h4>Education</h4>
                <p>B.Tech CSE (AI &amp; ML), Narula Institute of Technology. CGPA: 8.15/10. Expected 2028.</p>
              </div>

              <div className="about-grid-card">
                <FaBriefcase className="grid-card-icon" />
                <h4>Experience</h4>
                <p>Trainee Intern at Euphoria, gaining practical exposure to RAG and LangChain.</p>
              </div>

              <div className="about-grid-card">
                <FaBrain className="grid-card-icon" />
                <h4>AI &amp; Machine Learning</h4>
                <p>Exploring document processing, embeddings, retrieval workflows, and machine learning.</p>
              </div>

              <div className="about-grid-card">
                <FaAward className="grid-card-icon" />
                <h4>Software Development</h4>
                <p>Building full-stack applications and backend services to solve practical problems.</p>
              </div>

              <div className="about-grid-card">
                <FaAward className="grid-card-icon" />
                <h4>Certifications &amp; Training</h4>
                <p>Programming in Java (NPTEL), Python with Django, Generative AI, and Machine Learning (MathWorks).</p>
              </div>

              <div className="about-grid-card">
                <FaGraduationCap className="grid-card-icon" />
                <h4>Community</h4>
                <p>ISF Student Chapter member, an IEEE-regulated chapter.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
