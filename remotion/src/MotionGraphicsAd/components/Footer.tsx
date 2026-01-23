import React from "react";
import { COLORS } from "../constants";

interface FooterProps {
  opacity: number;
  y: number;
  ctaOpacity?: number;
}

export const Footer: React.FC<FooterProps> = ({ opacity, y, ctaOpacity = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 54,
        right: 54,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      {/* SHOP NOW Button - Left side */}
      <div
        style={{
          opacity: ctaOpacity,
        }}
      >
        <div
          style={{
            background: COLORS.white,
            color: COLORS.background,
            padding: "28px 60px",
            borderRadius: 60,
            fontSize: 34,
            fontWeight: 700,
            fontFamily: "Nunito, sans-serif",
            boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
          }}
        >
          SHOP NOW
        </div>
      </div>

      {/* Footer content - Right side */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 36,
        }}
      >
        {/* Globe icon */}
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={COLORS.white} strokeWidth="1.5" fill="none" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke={COLORS.white} strokeWidth="1.5" fill="none" />
          <line x1="3" y1="12" x2="21" y2="12" stroke={COLORS.white} strokeWidth="1.5" />
        </svg>

        {/* Website URL */}
        <span
          style={{
            color: COLORS.white,
            fontSize: 34,
            fontWeight: 600,
            fontFamily: "Nunito, sans-serif",
          }}
        >
          www.theesim.io
        </span>

        {/* Network icon */}
        <svg width="60" height="60" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="7" r="3" fill={COLORS.white} />
          <circle cx="7" cy="19" r="3" fill={COLORS.white} />
          <circle cx="21" cy="19" r="3" fill={COLORS.white} />
          <line x1="14" y1="10" x2="8" y2="17" stroke={COLORS.white} strokeWidth="1.5" />
          <line x1="14" y1="10" x2="20" y2="17" stroke={COLORS.white} strokeWidth="1.5" />
        </svg>

        {/* Tagline */}
        <span
          style={{
            color: COLORS.white,
            fontSize: 34,
            fontWeight: 600,
            fontFamily: "Nunito, sans-serif",
          }}
        >
          Stay connected anywhere you go
        </span>
      </div>
    </div>
  );
};
