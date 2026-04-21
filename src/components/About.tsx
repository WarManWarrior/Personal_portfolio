"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaCode, FaBrain, FaServer, FaDatabase } from "react-icons/fa";

const highlights = [
  {
    icon: <FaCode />,
    title: "Full Stack",
    description: "React, Next.js, Spring Boot",
  },
  {
    icon: <FaBrain />,
    title: "AI/ML",
    description: "PyTorch, NLP, Deep Learning",
  },
  {
    icon: <FaServer />,
    title: "Backend",
    description: "RESTful APIs, FastAPI",
  },
  {
    icon: <FaDatabase />,
    title: "Databases",
    description: "PostgreSQL, Vector DBs",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="section-title"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: "700",
              marginBottom: "48px",
            }}
          >
            <span className="gradient-text">About Me</span>
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "48px",
              alignItems: "start",
            }}
            className="about-grid"
          >
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text-secondary)",
                  lineHeight: "1.8",
                  marginBottom: "20px",
                }}
              >
                I&apos;m a <strong style={{ color: "var(--accent-cyan)" }}>Computer Science undergraduate</strong> at
                SRM Institute of Science and Technology, specializing in{" "}
                <strong style={{ color: "var(--accent-violet)" }}>
                  Artificial Intelligence and Machine Learning
                </strong>
                .
              </p>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text-secondary)",
                  lineHeight: "1.8",
                  marginBottom: "20px",
                }}
              >
                My passion lies in building secure, scalable web applications
                and developing AI-powered solutions that solve real-world
                problems. From crafting intuitive user interfaces with React and
                Next.js to implementing sophisticated ML pipelines with PyTorch,
                I bridge the gap between software engineering and artificial
                intelligence.
              </p>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text-secondary)",
                  lineHeight: "1.8",
                }}
              >
                I have a proven track record of developing RAG chatbots,
                real-time news aggregation systems, and high-performance
                computing solutions that leverage GPU acceleration and cloud
                technologies.
              </p>
            </motion.div>

            {/* Highlight Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  className="glass-card"
                  style={{
                    padding: "24px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "1.5rem",
                      color: "var(--accent-cyan)",
                      marginBottom: "12px",
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "600",
                      marginBottom: "4px",
                      color: "var(--text-primary)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
