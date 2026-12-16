import "./Skills.css";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import {
  FaBrain,
  FaCode,
  FaCogs,
  FaDatabase,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaGoogle,
  FaJava,
  FaLink,
  FaRobot,
  FaSearch,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiC,
  SiDjango,
  SiHtml5,
  SiHibernate,
  SiJavascript,
  SiMongodb,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", icon: <FaJava />, color: "#f89820" },
      { name: "Python", icon: <SiPython />, color: "#3776ab" },
      { name: "C", icon: <SiC />, color: "#a8b9cc" },
      { name: "JavaScript", icon: <SiJavascript />, color: "#f7df1e" },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", icon: <SiReact />, color: "#61dafb" },
      { name: "HTML5", icon: <SiHtml5 />, color: "#e34f26" },
      { name: "CSS3", icon: <FaCode />, color: "#1572b6" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38bdf8" },
    ],
  },
  {
    title: "Java Backend Foundations",
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f", learning: true },
      { name: "Hibernate / JPA", icon: <SiHibernate />, color: "#bcae79", learning: true },
      { name: "Spring Core", icon: <SiSpringboot />, color: "#6db33f", roadmap: true, primary: true },
      { name: "Java Collections & Streams", icon: <FaJava />, color: "#f89820", roadmap: true, primary: true },
      { name: "JDBC", icon: <FaDatabase />, color: "#60a5fa", roadmap: true },
      { name: "Maven", icon: <FaCogs />, color: "#d8b4fe", roadmap: true },
    ],
  },
  {
    title: "Backend APIs & Quality",
    skills: [
      { name: "REST APIs", icon: <FaServer />, color: "#60a5fa" },
      { name: "OpenAPI / Swagger", icon: <FaCode />, color: "#85ea2d", roadmap: true },
      { name: "JUnit 5 & Mockito", icon: <FaCode />, color: "#ef4444", roadmap: true },
      { name: "Spring Security & JWT", icon: <FaShieldAlt />, color: "#6db33f", roadmap: true },
      { name: "API Validation & Exception Handling", icon: <FaCode />, color: "#a78bfa", roadmap: true, primary: true },
      { name: "Django", icon: <SiDjango />, color: "#44b78b" },
      { name: "FastAPI", icon: <FaServer />, color: "#009688", roadmap: true },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Generative AI", icon: <FaBrain />, color: "#a78bfa" },
      { name: "LangChain", icon: <FaLink />, color: "#22c55e" },
      { name: "Retrieval-Augmented Generation (RAG)", icon: <FaSearch />, color: "#38bdf8" },
      { name: "Gemini API", icon: <FaGoogle />, color: "#4285f4" },
      { name: "Machine Learning", icon: <FaRobot />, color: "#f59e0b" },
    ],
  },
  {
    title: "Databases & Tools",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" },
      { name: "SQL", icon: <FaDatabase />, color: "#60a5fa" },
      { name: "PostgreSQL", icon: <FaDatabase />, color: "#4169e1", roadmap: true },
      { name: "Database Design & Normalization", icon: <FaDatabase />, color: "#93c5fd", roadmap: true },
      { name: "Git", icon: <FaGitAlt />, color: "#f05032" },
      { name: "GitHub", icon: <FaGithub />, color: "#e5e7eb" },
      { name: "VS Code", icon: <FaCode />, color: "#38bdf8" },
      { name: "Vite", icon: <SiVite />, color: "#bd34fe" },
      { name: "Docker", icon: <FaDocker />, color: "#2496ed", roadmap: true },
    ],
  },
];

const Skills = () => (
  <section className="tech" id="tech">
    <div className="container">
      <SectionHeading
        badgeText="My Tech Stack"
        titleText="Skills &"
        titleHighlight="Technologies"
      />

      <div className="skills-wrapper">
        {categories.map((cat, catIdx) => (
          <motion.div
            key={cat.title}
            className="skills-category-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: catIdx * 0.15 }}
          >
            <h3>{cat.title}</h3>
            <div className="skills-list">
              {cat.skills.map((skill) => (
                <div key={skill.name} className="skill-item">
                  <div
                    className="skill-icon-wrapper"
                    style={{ "--skill-glow-color": skill.color }}
                  >
                    <span className="skill-icon" style={{ color: skill.color }}>
                      {skill.icon}
                    </span>
                  </div>
                  <div className="skill-info">
                    <h4>{skill.name}</h4>
                    {skill.learning && (
                      <span className="learning-badge">Currently Learning</span>
                    )}
                    {skill.primary && <span className="primary-skill-badge">Java Focus</span>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;

