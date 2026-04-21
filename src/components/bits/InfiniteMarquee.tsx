"use client";

import React from "react";

interface MarqueeItemProps {
  label: string;
  color?: string;
}

interface InfiniteMarqueeProps {
  items: MarqueeItemProps[];
  speed?: number;         // seconds for one full loop
  direction?: "left" | "right";
  gap?: number;
  pauseOnHover?: boolean;
}

export default function InfiniteMarquee({
  items,
  speed = 30,
  direction = "left",
  gap = 12,
  pauseOnHover = true,
}: InfiniteMarqueeProps) {
  // Duplicate the items so the marquee loops seamlessly
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        overflow: "hidden",
        width: "100%",
        maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div
        className={pauseOnHover ? "marquee-track marquee-pause" : "marquee-track"}
        style={
          {
            display: "flex",
            gap: `${gap}px`,
            width: "max-content",
            animationName: direction === "left" ? "marquee-left" : "marquee-right",
            animationDuration: `${speed}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          } as React.CSSProperties
        }
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "10px",
              background: item.color ? `${item.color}10` : "rgba(255,255,255,0.04)",
              border: `1px solid ${item.color ? `${item.color}25` : "rgba(255,255,255,0.08)"}`,
              color: item.color ?? "var(--text-secondary)",
              fontSize: "0.875rem",
              fontWeight: "500",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "all 0.3s ease",
            }}
          >
            {item.label}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .marquee-pause:hover .marquee-track,
        .marquee-pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
