"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaFire, FaRobot, FaChartBar, FaNewspaper, FaSearch, FaPenNib } from "react-icons/fa";

const projects = [
  {
    title: "Real-Time Thermal Prediction Framework",
    subtitle: "GNN-Based CFD Surrogate Model",
    period: "Jan 2026 – Present",
    description:
      "Developed a novel Real-Time Thermal Prediction Framework using Graph Neural Networks (GraphNet) to capture complex geometric dependencies on 1.73M-node unstructured 3D CFD meshes. Applied HPC principles to automate batch execution of 990 high-fidelity ANSYS simulations.",
    tags: ["GraphNet", "Python", "HPC", "ANSYS", "CFD", "PyTorch"],
    github: null,
    color: "var(--accent-cyan)",
    icon: <FaFire />,
    highlights: [
      "1.73M-node 3D CFD mesh processing",
      "990 automated ANSYS simulations",
      "Hours → milliseconds acceleration",
    ],
  },
  {
    title: "AI-Powered RAG Chatbot",
    subtitle: "Financial & Insurance Records Analytics",
    period: "Nov 2025 – Present",
    description:
      "Designed and developed a clean full-stack analytics platform to retrieve and analyze large-scale financial and insurance records. Built secure RESTful APIs using FastAPI with hybrid search pipelines combining FAISS vector search with regex-based precision matching.",
    tags: ["FastAPI", "FAISS", "Qwen-0.5B", "CLIP", "NLP", "PostgreSQL"],
    github: "https://github.com/WarManWarrior/ML-Openhouse-Chatbot",
    color: "var(--accent-violet)",
    icon: <FaRobot />,
    highlights: [
      "Hybrid FAISS + regex search",
      "Qwen-0.5B & CLIP embeddings",
      "Full-stack analytics platform",
    ],
  },
  {
    title: "DAA Visualisation Platform",
    subtitle: "Lead Designer – SRM University",
    period: "Jan 2025 – Present",
    description:
      "Led development of an interactive web application for real-time algorithm visualization. Built responsive front-end using React, Tailwind CSS, and DaisyUI. Implemented JavaScript-based animations for Quick Sort and N-Queens, improving conceptual clarity.",
    tags: ["React", "Tailwind CSS", "DaisyUI", "JavaScript", "Algorithms"],
    github: "https://github.com/WarManWarrior/DSA-website",
    color: "var(--accent-pink)",
    icon: <FaChartBar />,
    highlights: [
      "Real-time algorithm animations",
      "Quick Sort & N-Queens viz",
      "Lead designer role",
    ],
  },
  {
    title: "AI-Powered News Aggregator",
    subtitle: "Real-Time Financial Data Pipeline",
    period: "2024",
    description:
      "Developed a real-time news aggregation system scraping 10+ sources, ensuring high-quality financial data ingestion. Automated RSS and web data pipelines for structured trend and sentiment analysis. Achieved 10–20× faster GPU inference using CUDA.",
    tags: ["Python", "CUDA", "PostgreSQL", "NLP", "Bootstrap", "ETL"],
    github: "https://github.com/WarManWarrior/News-Aggregator",
    color: "var(--accent-cyan)",
    icon: <FaNewspaper />,
    highlights: [
      "10+ source scraping",
      "10–20× GPU inference speedup",
      "PostgreSQL ETL pipeline",
    ],
  },
  {
    title: "Fake News Detection",
    subtitle: "Bayesian Decision Theory Classifier",
    period: "2024",
    description:
      "Developed a machine learning classifier using Naïve Bayes, reducing false negatives by 15%. Implemented TF-IDF, cost-sensitive penalties, and threshold tuning. Integrated sentiment analysis (VADER) and Bayesian networks (pgmpy) for causal modeling.",
    tags: ["Python", "Naïve Bayes", "TF-IDF", "VADER", "pgmpy", "ML"],
    github: "https://github.com/WarManWarrior/Fake-News-Detection",
    color: "var(--accent-violet)",
    icon: <FaSearch />,
    highlights: [
      "15% false negative reduction",
      "VADER sentiment analysis",
      "Bayesian causal modeling",
    ],
  },
  {
    title: "Handwriting Recognition",
    subtitle: "TrOCR Fine-Tuning",
    period: "2024",
    description:
      "Fine-tuned Hugging Face microsoft/trocr-base-handwritten, achieving 64% OCR accuracy. Used CUDA acceleration, AdamW optimizer, beam search decoding, and masked loss handling. Improved recognition for cursive and distorted handwriting using seq2seq modeling.",
    tags: ["TrOCR", "Hugging Face", "CUDA", "PyTorch", "seq2seq", "NLP"],
    github: null,
    color: "var(--accent-pink)",
    icon: <FaPenNib />,
    highlights: [
      "64% OCR accuracy achieved",
      "Cursive handwriting support",
      "CUDA-accelerated training",
    ],
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding" ref={ref}>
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
            <span className="gradient-text">Projects</span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              marginBottom: "48px",
              fontSize: "1rem",
            }}
          >
            A selection of my recent work spanning AI, web development, and
            scientific computing.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: "24px",
            }}
            className="projects-grid"
          >
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="glass-card project-card"
                style={{ padding: "28px", display: "flex", flexDirection: "column" }}
              >
                {/* Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "12px",
                      background: `${project.color}15`,
                      border: `1px solid ${project.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.4rem",
                    }}
                  >
                    {project.icon}
                  </div>

                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--text-muted)",
                        padding: "4px 10px",
                        borderRadius: "100px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid var(--glass-border)",
                      }}
                    >
                      {project.period}
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "1rem",
                          transition: "color 0.3s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = project.color)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = "var(--text-muted)")
                        }
                        aria-label={`GitHub: ${project.title}`}
                      >
                        <FaGithub />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    marginBottom: "4px",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: project.color,
                    fontWeight: "500",
                    marginBottom: "12px",
                  }}
                >
                  {project.subtitle}
                </p>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: "1.7",
                    marginBottom: "16px",
                    flex: 1,
                  }}
                >
                  {project.description}
                </p>

                {/* Highlights */}
                <div style={{ marginBottom: "16px" }}>
                  {project.highlights.map((h) => (
                    <div
                      key={h}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "4px",
                      }}
                    >
                      <div
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: project.color,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {h}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "0.75rem",
                        padding: "4px 10px",
                        borderRadius: "100px",
                        background: `${project.color}10`,
                        border: `1px solid ${project.color}20`,
                        color: project.color,
                        fontWeight: "500",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
