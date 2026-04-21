"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaGraduationCap, FaMapMarkerAlt, FaCalendar } from "react-icons/fa";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding" ref={ref}>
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
            <span className="gradient-text">Education</span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card"
            style={{
              padding: "40px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Accent border */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "var(--gradient-primary)",
              }}
            />

            <div
              style={{
                display: "flex",
                gap: "24px",
                alignItems: "flex-start",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  minWidth: "60px",
                  borderRadius: "16px",
                  background: "rgba(6, 182, 212, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  color: "var(--accent-cyan)",
                }}
              >
                <FaGraduationCap />
              </div>

              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: "700",
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  SRM Institute of Science and Technology
                </h3>
                <p
                  style={{
                    fontSize: "1rem",
                    color: "var(--accent-cyan)",
                    fontWeight: "500",
                    marginBottom: "12px",
                  }}
                >
                  Bachelor of Technology in Computer Science and Engineering
                </p>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--accent-violet)",
                    marginBottom: "16px",
                    fontWeight: "500",
                  }}
                >
                  Specialization in Artificial Intelligence and Machine Learning
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "var(--text-muted)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <FaMapMarkerAlt
                      style={{ color: "var(--accent-cyan)", fontSize: "0.8rem" }}
                    />
                    Chennai, Tamil Nadu
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "var(--text-muted)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <FaCalendar
                      style={{ color: "var(--accent-cyan)", fontSize: "0.8rem" }}
                    />
                    Aug 2023 – May 2027
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
