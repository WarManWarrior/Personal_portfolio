"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronDown } from "react-icons/fa";
import Aurora from "@/components/bits/Aurora";
import SplitText from "@/components/bits/SplitText";
import Magnet from "@/components/bits/Magnet";

const titles = [
  "Full Stack Developer",
  "AI/ML Engineer",
  "Problem Solver",
  "Open Source Contributor",
];

const socials = [
  { icon: <FaGithub />, href: "https://github.com/WarManWarrior", label: "GitHub" },
  { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/siddheshwar-dubey-154b07230/", label: "LinkedIn" },
  { icon: <FaEnvelope />, href: "mailto:siddh200321@gmail.com", label: "Email" },
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayedText(currentTitle.slice(0, charIndex + 1));
          setCharIndex((prev) => prev + 1);
          if (charIndex + 1 === currentTitle.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayedText(currentTitle.slice(0, charIndex - 1));
          setCharIndex((prev) => prev - 1);
          if (charIndex <= 1) {
            setIsDeleting(false);
            setTitleIndex((prev) => (prev + 1) % titles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex]);

  return (
    <section
      id="hero"
      style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
    >
      {/* Aurora WebGL background */}
      <Aurora
        colorStops={["#06b6d4", "#8b5cf6", "#ec4899"]}
        amplitude={1.0}
        blend={0.5}
        speed={0.4}
      />

      {/* Grid overlay */}
      <div className="grid-bg" style={{ zIndex: 1 }} />

      {/* Content */}
      <div
        className="section-container"
        style={{ position: "relative", zIndex: 2, textAlign: "center", paddingTop: "80px" }}
      >
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "8px 20px", borderRadius: "100px",
            background: "rgba(6, 182, 212, 0.1)", border: "1px solid rgba(6, 182, 212, 0.2)",
            marginBottom: "28px", fontSize: "0.9rem", color: "var(--accent-cyan)",
          }}
        >
          <span>👋</span> Hello, I&apos;m
        </motion.div>

        {/* Name — SplitText per character */}
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: "800",
            letterSpacing: "-0.03em", lineHeight: "1.1", marginBottom: "20px",
          }}
        >
          <SplitText
            text="Siddheshwar"
            delay={35}
            duration={0.5}
            from={{ opacity: 0, y: 40, rotateX: -30 }}
            to={{ opacity: 1, y: 0, rotateX: 0 }}
            style={{ display: "block" }}
            className="gradient-text-accent animate-gradient"
          />
          <SplitText
            text="Dubey"
            delay={35}
            duration={0.5}
            from={{ opacity: 0, y: 40, rotateX: -30 }}
            to={{ opacity: 1, y: 0, rotateX: 0 }}
            style={{ display: "block", color: "var(--text-primary)" }}
          />
        </h1>

        {/* Typewriter subtitle */}
        <div
          style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", color: "var(--text-secondary)",
            marginBottom: "16px", minHeight: "2.2em", fontWeight: "400",
          }}
        >
          I&apos;m a{" "}
          <span style={{ color: "var(--accent-cyan)", fontWeight: "600" }}>{displayedText}</span>
          <span className="typing-cursor" />
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          style={{ fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto 40px", lineHeight: "1.7" }}
        >
          Building secure, scalable web applications and AI-powered solutions.
          <br />Based in Chennai, India.
        </motion.p>

        {/* CTA Buttons — with Magnet effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "48px" }}
        >
          <Magnet magnetStrength={4} padding={60}>
            <a href="#projects" className="glow-button" style={{ textDecoration: "none" }}>
              View My Work
            </a>
          </Magnet>
          <Magnet magnetStrength={4} padding={60}>
            <a href="#contact" className="outline-button" style={{ textDecoration: "none" }}>
              Get in Touch
            </a>
          </Magnet>
        </motion.div>

        {/* Social Links — Magnet on each icon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          style={{ display: "flex", gap: "16px", justifyContent: "center" }}
        >
          {socials.map((s) => (
            <Magnet key={s.label} magnetStrength={3} padding={50}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  width: "48px", height: "48px", borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)", border: "1px solid var(--glass-border)",
                  color: "var(--text-secondary)", fontSize: "1.2rem",
                  transition: "all 0.3s ease", textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(6,182,212,0.4)";
                  e.currentTarget.style.color = "var(--accent-cyan)";
                  e.currentTarget.style.background = "rgba(6,182,212,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--glass-border)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              >
                {s.icon}
              </a>
            </Magnet>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{
          position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)",
          color: "var(--text-muted)", fontSize: "1.2rem", textDecoration: "none",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", zIndex: 2,
        }}
      >
        <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Scroll Down
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <FaChevronDown />
        </motion.div>
      </motion.a>
    </section>
  );
}
