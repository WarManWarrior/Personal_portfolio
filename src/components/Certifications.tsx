"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { IconType } from "react-icons";
import CountUp from "@/components/bits/CountUp";
import {
  FaCheckCircle, FaCloud, FaRobot, FaDatabase,
  FaBrain, FaBolt, FaStar, FaBook, FaServer,
} from "react-icons/fa";

interface Cert {
  name: string;
  provider: string;
  color: string;
  Icon: IconType;
  badge: string;
}

const certifications: Cert[] = [
  {
    name: "AWS Academy Cloud Foundations",
    provider: "Amazon Web Services",
    color: "var(--accent-cyan)",
    Icon: FaCloud,
    badge: "AWS",
  },
  {
    name: "AWS Academy Machine Learning Foundations",
    provider: "Amazon Web Services",
    color: "var(--accent-cyan)",
    Icon: FaRobot,
    badge: "AWS",
  },
  {
    name: "Oracle Cloud Infrastructure 2024 Certified Foundations Associate",
    provider: "Oracle",
    color: "#C74634",
    Icon: FaServer,
    badge: "OCI",
  },
  {
    name: "Oracle Cloud Infrastructure 2024 Data Certified Foundations Associate",
    provider: "Oracle",
    color: "#C74634",
    Icon: FaDatabase,
    badge: "OCI",
  },
  {
    name: "Supervised Machine Learning",
    provider: "Coursera (DeepLearning.AI)",
    color: "var(--accent-violet)",
    Icon: FaBrain,
    badge: "ML",
  },
  {
    name: "Advanced Learning Algorithms",
    provider: "Coursera (DeepLearning.AI)",
    color: "var(--accent-violet)",
    Icon: FaBolt,
    badge: "ML",
  },
  {
    name: "Generative AI Virtual Internship",
    provider: "Google Cloud",
    color: "#4285F4",
    Icon: FaStar,
    badge: "GCP",
  },
  {
    name: "NPTEL Introduction to Machine Learning",
    provider: "NPTEL Online Certification",
    color: "var(--accent-pink)",
    Icon: FaBook,
    badge: "NPTEL",
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="section-padding" ref={ref}>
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
            <span className="gradient-text">Certifications</span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              marginBottom: "48px",
              fontSize: "1rem",
            }}
          >
            Professional certifications from leading technology organizations.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "16px",
            }}
            className="certs-grid"
          >
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.08 * i }}
                className="cert-card"
                style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    minWidth: "44px",
                    borderRadius: "10px",
                    background: `${cert.color}15`,
                    border: `1px solid ${cert.color}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.2rem",
                    color: cert.color,
                  }}
                >
                  <cert.Icon />
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "8px",
                      marginBottom: "4px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: "600",
                        color: "var(--text-primary)",
                        lineHeight: "1.4",
                      }}
                    >
                      {cert.name}
                    </p>
                    <FaCheckCircle
                      style={{ color: cert.color, fontSize: "0.9rem", flexShrink: 0, marginTop: "2px" }}
                    />
                  </div>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    {cert.provider}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{
              display: "flex",
              gap: "24px",
              marginTop: "48px",
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "Total Certifications", value: 8, suffix: "+", color: "var(--accent-cyan)" },
              { label: "Cloud Platforms", value: 3, suffix: "", color: "var(--accent-violet)" },
              { label: "ML Certificates", value: 4, suffix: "", color: "var(--accent-pink)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass-card"
                style={{ padding: "24px 32px", flex: 1, minWidth: "160px", textAlign: "center" }}
              >
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: "800",
                    color: stat.color,
                    marginBottom: "4px",
                  }}
                >
                  <CountUp to={stat.value} suffix={stat.suffix} duration={2} delay={0.2} />
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .certs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
