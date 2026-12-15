import "./Skills.css";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import {
  FaBrain,
  FaCode,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaGoogle,
  FaJava,
  FaLink,
  FaRobot,
  FaSearch,
  FaServer,
} from "react-icons/fa";
import {
  SiC,
  SiDjango,
  SiExpress,
  SiHtml5,
  SiHibernate,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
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
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs />, color: "#68a063" },
      { name: "Express.js", icon: <SiExpress />, color: "#d1d5db" },
      { name: "Django", icon: <SiDjango />, color: "#44b78b" },
      { name: "REST APIs", icon: <FaServer />, color: "#60a5fa" },
      { name: "Spring Boot", icon: <SiSpringboot />, color: "#6db33f", learning: true },
      { name: "Hibernate / JPA", icon: <SiHibernate />, color: "#bcae79", learning: true },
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
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: <SiMongodb />, color: "#47a248" },
      { name: "SQL", icon: <FaDatabase />, color: "#60a5fa" },
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git", icon: <FaGitAlt />, color: "#f05032" },
      { name: "GitHub", icon: <FaGithub />, color: "#e5e7eb" },
      { name: "VS Code", icon: <FaCode />, color: "#38bdf8" },
      { name: "Vite", icon: <SiVite />, color: "#bd34fe" },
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

