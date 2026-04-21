"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const contactLinks = [
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "siddh200321@gmail.com",
    href: "mailto:siddh200321@gmail.com",
    color: "var(--accent-cyan)",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "+91 8303015096",
    href: "tel:+918303015096",
    color: "var(--accent-violet)",
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    value: "siddheshwar-dubey-154b07230",
    href: "https://www.linkedin.com/in/siddheshwar-dubey-154b07230/",
    color: "#0077B5",
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "WarManWarrior",
    href: "https://github.com/WarManWarrior",
    color: "var(--text-primary)",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: "Chennai, Tamil Nadu, India",
    href: null,
    color: "var(--accent-pink)",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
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
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              marginBottom: "48px",
              fontSize: "1rem",
            }}
          >
            Open to full-time roles, internships, and collaboration opportunities.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "40px",
              alignItems: "start",
            }}
            className="contact-grid"
          >
            {/* Left: CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card"
              style={{
                padding: "40px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Background glow */}
              <div
                style={{
                  position: "absolute",
                  top: "-60px",
                  right: "-60px",
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  background: "var(--accent-cyan)",
                  filter: "blur(80px)",
                  opacity: 0.08,
                  pointerEvents: "none",
                }}
              />

              <h3
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "700",
                  marginBottom: "16px",
                  color: "var(--text-primary)",
                }}
              >
                Let&apos;s Build Something{" "}
                <span className="gradient-text">Amazing</span>
              </h3>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  marginBottom: "28px",
                  lineHeight: "1.7",
                }}
              >
                I&apos;m always open to discussing new projects, creative ideas,
                or opportunities to be part of your visions. Whether it&apos;s
                a full-stack application or an AI-powered solution — let&apos;s
                talk.
              </p>

              <a
                href="mailto:siddh200321@gmail.com"
                className="glow-button"
                style={{ textDecoration: "none", display: "inline-block" }}
              >
                Send Me an Email
              </a>
            </motion.div>

            {/* Right: Contact Links */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {contactLinks.map((link, i) => {
                const content = (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + 0.08 * i }}
                    className="glass-card"
                    style={{
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      cursor: link.href ? "pointer" : "default",
                      textDecoration: "none",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: `${link.color}15`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1rem",
                        color: link.color,
                        flexShrink: 0,
                      }}
                    >
                      {link.icon}
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--text-muted)",
                          marginBottom: "2px",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {link.label}
                      </p>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: link.href ? link.color : "var(--text-secondary)",
                          fontWeight: "500",
                          wordBreak: "break-all",
                        }}
                      >
                        {link.value}
                      </p>
                    </div>
                  </motion.div>
                );

                return link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={link.label}>{content}</div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
