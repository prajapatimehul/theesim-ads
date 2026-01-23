import React from "react";
import { COLORS } from "../constants";

interface FooterProps {
  opacity: number;
  y: number;
}

// Globe icon SVG - white on blue background
const GlobeIcon: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={COLORS.white} strokeWidth="1.5" fill="none" />
    <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke={COLORS.white} strokeWidth="1.5" fill="none" />
    <line x1="3" y1="12" x2="21" y2="12" stroke={COLORS.white} strokeWidth="1.5" />
  </svg>
);

// Network/molecule icon SVG - white on blue background
const NetworkIcon: React.FC = () => (
  <svg width="36" height="36" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="7" r="3" fill={COLORS.white} />
    <circle cx="7" cy="19" r="3" fill={COLORS.white} />
    <circle cx="21" cy="19" r="3" fill={COLORS.white} />
    <line x1="14" y1="10" x2="8" y2="17" stroke={COLORS.white} strokeWidth="1.5" />
    <line x1="14" y1="10" x2="20" y2="17" stroke={COLORS.white} strokeWidth="1.5" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ opacity, y }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 30,  // Positioned from bottom, no white background
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      {/* Globe icon */}
      <GlobeIcon />

      {/* Website URL */}
      <span
        style={{
          color: COLORS.white,
          fontSize: 21,
          fontWeight: 600,
          fontFamily: "Nunito, sans-serif",
        }}
      >
        www.theesim.io
      </span>

      {/* Network icon */}
      <NetworkIcon />

      {/* Tagline */}
      <span
        style={{
          color: COLORS.white,
          fontSize: 18,
          fontWeight: 400,
          fontFamily: "Nunito, sans-serif",
          opacity: 0.9,
        }}
      >
        Stay connected anywhere you go
      </span>
    </div>
  );
};
