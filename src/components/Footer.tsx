"use client";

import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--glass-border)",
        padding: "40px 0",
        position: "relative",
        zIndex: 2,
      }}
    >
      <div
        className="section-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Brand */}
        <div>
          <span
            className="gradient-text"
            style={{ fontSize: "1.2rem", fontWeight: "700" }}
          >
            {"<SD />"}
          </span>
          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              marginTop: "4px",
            }}
          >
            Full Stack Developer & AI Engineer
          </p>
        </div>

        {/* Copyright */}
        <p
          style={{
            fontSize: "0.82rem",
            color: "var(--text-muted)",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          © {year} Siddheshwar Dubey. Built with{" "}
          <FaHeart style={{ color: "var(--accent-pink)", fontSize: "0.75rem" }} />{" "}
          using Next.js
        </p>

        {/* Social Links */}
        <div style={{ display: "flex", gap: "16px" }}>
          {[
            {
              icon: <FaGithub />,
              href: "https://github.com/WarManWarrior",
              label: "GitHub",
            },
            {
              icon: <FaLinkedin />,
              href: "https://www.linkedin.com/in/siddheshwar-dubey-154b07230/",
              label: "LinkedIn",
            },
            {
              icon: <FaEnvelope />,
              href: "mailto:siddh200321@gmail.com",
              label: "Email",
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              style={{
                color: "var(--text-muted)",
                fontSize: "1.1rem",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent-cyan)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
