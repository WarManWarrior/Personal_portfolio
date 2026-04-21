"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;        // ms between each char
  duration?: number;     // seconds per char animation
  from?: Record<string, number | string>;
  to?: Record<string, number | string>;
  tag?: React.ElementType;
  style?: React.CSSProperties;
  threshold?: number;
}

export default function SplitText({
  text,
  className = "",
  delay = 40,
  duration = 0.6,
  from = { opacity: 0, y: 30 },
  to = { opacity: 1, y: 0 },
  tag: Tag = "span",
  style,
}: SplitTextProps) {
  const chars = useMemo(() => text.split(""), [text]);

  return (
    <Tag
      className={className}
      style={{
        display: "inline-block",
        whiteSpace: "normal",
        wordBreak: "break-word",
        ...style,
      }}
      aria-label={text}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          initial={from}
          whileInView={to}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration,
            delay: i * (delay / 1000),
            ease: [0.25, 0.1, 0.25, 1],
          }}
          style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </Tag>
  );
}
