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

        {/* Network connectivity icon - matching MeSIM style */}
        <svg width="70" height="60" viewBox="0 0 40 34" fill="none">
          {/* Central node */}
          <circle cx="20" cy="17" r="4" fill={COLORS.white} />
          {/* Top right node */}
          <circle cx="34" cy="8" r="3" fill={COLORS.white} />
          {/* Bottom right node */}
          <circle cx="34" cy="26" r="3" fill={COLORS.white} />
          {/* Left node */}
          <circle cx="6" cy="17" r="3" fill={COLORS.white} />
          {/* Connection lines */}
          <line x1="24" y1="15" x2="31" y2="10" stroke={COLORS.white} strokeWidth="1.5" />
          <line x1="24" y1="19" x2="31" y2="24" stroke={COLORS.white} strokeWidth="1.5" />
          <line x1="16" y1="17" x2="9" y2="17" stroke={COLORS.white} strokeWidth="1.5" />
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
