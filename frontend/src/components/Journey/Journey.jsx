import "./Journey.css";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading/SectionHeading";
import {
  FaCalendarAlt,
  FaCode,
  FaCogs,
  FaDatabase,
  FaProjectDiagram,
  FaShieldAlt,
} from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

const Journey = () => {
  const milestones = [
    {
      year: "Month 1 | Phase 1",
      title: "Programming Foundations",
      subtitle: "Java, problem-solving & OOP",
      desc: "Build confidence with Java syntax, methods, arrays, strings, basic complexity, and object-oriented programming. Checkpoint: build a command-line Student Record Manager or Expense Tracker independently.",
      icon: <FaCode />,
    },
    {
      year: "Months 1 - 2 | Phase 2",
      title: "Core Java & DSA",
      subtitle: "Collections, language features & problem patterns",
      desc: "Study collections, generics, lambdas, streams, and core data structures. Practice 4-6 DSA problems weekly and learn to explain why each data structure fits a problem.",
      icon: <FaProjectDiagram />,
    },
    {
      year: "Month 3 | Phase 3",
      title: "Developer & Database Foundations",
      subtitle: "Git, HTTP, PostgreSQL & JDBC",
      desc: "Practice Git and GitHub, command-line basics, HTTP and REST, SQL with PostgreSQL, and JDBC. Checkpoint: design a normalized database and connect a Java application to it.",
      icon: <FaDatabase />,
    },
    {
      year: "Months 3 - 4 | Phase 4",
      title: "Spring Boot Monolith",
      subtitle: "Build a documented REST API",
      desc: "Learn Maven, dependency injection, controllers, services, repositories, validation, error handling, API documentation, and JPA/Hibernate. Build a Campus Event Management API.",
      icon: <SiSpringboot />,
    },
    {
      year: "Months 5 - 6 | Phase 5",
      title: "Professional Backend Quality",
      subtitle: "Testing, security & Docker",
      desc: "Add JUnit and Mockito tests, Spring Security, password hashing, JWT, role-based access, structured logging, safe configuration, and Docker to a backend project.",
      icon: <FaShieldAlt />,
    },
    {
      year: "Stretch goal | Phase 6",
      title: "Scale After the Foundations",
      subtitle: "Caching, messaging & system design",
      desc: "If Phases 1-5 are solid, explore Redis, asynchronous work, Kafka or RabbitMQ, and system design. Move toward microservices only when you can explain why the monolith needs to split.",
      icon: <FaCogs />,
    },
  ];

  return (
    <section className="journey" id="journey">
      <div className="container">
        <SectionHeading
          badgeText="Next 6 Months"
          titleText="Learning &"
          titleHighlight="Roadmap"
        />

        <p className="roadmap-goal">
          My goal is to work through Java Phases 1-5 over the next six months, with Phase 6 as a stretch target. I will keep Python as a lighter parallel track for foundations and data work.
        </p>

        <div className="timeline-wrapper">
          <div className="timeline-line"></div>

          {milestones.map((milestone, idx) => (
            <motion.div
              key={idx}
              className={`timeline-item ${idx % 2 === 0 ? "left" : "right"}`}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
            >
              <div className="timeline-node">
                <span className="node-icon">{milestone.icon}</span>
              </div>

              <div className="timeline-card">
                <div className="timeline-card-arrow"></div>
                <div className="timeline-date">
                  <FaCalendarAlt className="date-icon" /> {milestone.year}
                </div>
                <h3 className="timeline-title">{milestone.title}</h3>
                <h4 className="timeline-subtitle">{milestone.subtitle}</h4>
                <p className="timeline-desc">{milestone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
