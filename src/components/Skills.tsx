"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import InfiniteMarquee from "@/components/bits/InfiniteMarquee";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiPython,
  SiSpringboot, SiFastapi, SiPostgresql, SiMysql, SiMongodb,
  SiPytorch, SiTensorflow, SiDocker, SiGit,
  SiGooglecloud, SiTailwindcss, SiHuggingface,
} from "react-icons/si";
import {
  FaJava, FaDatabase, FaServer, FaBrain, FaCode, FaCog,
  FaCloud, FaMicrochip, FaLayerGroup, FaEye,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Frontend",
    color: "var(--accent-cyan)",
    icon: <FaCode />,
    skills: [
      { name: "React", icon: <SiReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "HTML/CSS", icon: <FaLayerGroup /> },
    ],
  },
  {
    title: "Backend",
    color: "var(--accent-violet)",
    icon: <FaCog />,
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <SiPython /> },
      { name: "C / C++", icon: <span style={{fontSize:"0.9rem",fontWeight:"bold",fontFamily:"monospace"}}>C</span> },
      { name: "REST APIs", icon: <FaServer /> },
    ],
  },
  {
    title: "Databases & Tools",
    color: "var(--accent-pink)",
    icon: <FaDatabase />,
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Vector DB", icon: <FaDatabase /> },
      { name: "FAISS", icon: <FaServer /> },
      { name: "Git", icon: <SiGit /> },
    ],
  },
  {
    title: "AI / ML",
    color: "var(--accent-cyan)",
    icon: <FaBrain />,
    skills: [
      { name: "PyTorch", icon: <SiPytorch /> },
      { name: "TensorFlow", icon: <SiTensorflow /> },
      { name: "Hugging Face", icon: <SiHuggingface /> },
      { name: "NLP", icon: <FaBrain /> },
      { name: "RAG", icon: <FaLayerGroup /> },
      { name: "Computer Vision", icon: <FaEye /> },
    ],
  },
  {
    title: "Cloud & HPC",
    color: "var(--accent-violet)",
    icon: <FaCloud />,
    skills: [
      { name: "AWS", icon: <span style={{fontSize:"0.85rem",fontWeight:"bold"}}>AWS</span> },
      { name: "GCP", icon: <SiGooglecloud /> },
      { name: "CUDA / GPU", icon: <FaMicrochip /> },
      { name: "HPC", icon: <FaServer /> },
      { name: "ANSYS", icon: <FaCog /> },
      { name: "Docker", icon: <SiDocker /> },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding" ref={ref}>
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
              marginBottom: "16px",
            }}
          >
            <span className="gradient-text">Skills</span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              marginBottom: "48px",
              fontSize: "1rem",
            }}
          >
            Technologies and tools I work with across the full stack.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "24px",
            }}
            className="skills-grid"
          >
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * ci }}
                className="glass-card"
                style={{ padding: "28px" }}
              >
                {/* Category Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      background: `${cat.color}15`,
                      border: `1px solid ${cat.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.1rem",
                    }}
                  >
                    {cat.icon}
                  </div>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: "700",
                      color: cat.color,
                    }}
                  >
                    {cat.title}
                  </h3>
                </div>

                {/* Skills */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  {cat.skills.map((skill, si) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.3,
                        delay: 0.15 * ci + 0.05 * si,
                      }}
                      className="skill-badge"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        style={{
                          color: cat.color,
                          fontSize: "0.95rem",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {skill.icon}
                      </span>
                      {skill.name}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Infinite Marquee Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <InfiniteMarquee
              speed={25}
              direction="left"
              items={[
                { label: "React", color: "#61DAFB" },
                { label: "Next.js", color: "#ffffff" },
                { label: "TypeScript", color: "#3178C6" },
                { label: "Python", color: "#3776AB" },
                { label: "Spring Boot", color: "#6DB33F" },
                { label: "FastAPI", color: "#009688" },
                { label: "PyTorch", color: "#EE4C2C" },
                { label: "TensorFlow", color: "#FF6F00" },
                { label: "PostgreSQL", color: "#336791" },
                { label: "Docker", color: "#2496ED" },
              ]}
            />
            <InfiniteMarquee
              speed={20}
              direction="right"
              items={[
                { label: "FAISS", color: "var(--accent-cyan)" },
                { label: "CUDA / GPU", color: "#76B900" },
                { label: "HPC", color: "var(--accent-violet)" },
                { label: "Hugging Face", color: "#FFD21E" },
                { label: "MongoDB", color: "#47A248" },
                { label: "ANSYS", color: "var(--accent-pink)" },
                { label: "AWS", color: "#FF9900" },
                { label: "GCP", color: "#4285F4" },
                { label: "RAG", color: "var(--accent-cyan)" },
                { label: "NLP", color: "var(--accent-violet)" },
              ]}
            />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
