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
        bottom: 48,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      {/* CTA Button */}
      <div style={{ opacity: ctaOpacity }}>
        <div
          style={{
            background: COLORS.accent,
            color: COLORS.white,
            padding: "24px 52px",
            borderRadius: 50,
            fontSize: 28,
            fontWeight: 700,
            fontFamily: "Syne, sans-serif",
            letterSpacing: "0.02em",
          }}
        >
          GET STARTED
        </div>
      </div>

      {/* Footer right */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 32,
        }}
      >
        {/* Globe icon */}
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={COLORS.textMuted} strokeWidth="1.5" fill="none" />
          <ellipse cx="12" cy="12" rx="3.5" ry="9" stroke={COLORS.textMuted} strokeWidth="1.5" fill="none" />
          <line x1="3" y1="12" x2="21" y2="12" stroke={COLORS.textMuted} strokeWidth="1.5" />
        </svg>

        {/* URL */}
        <span
          style={{
            color: COLORS.text,
            fontSize: 28,
            fontWeight: 600,
            fontFamily: "Syne, sans-serif",
          }}
        >
          theesim.io
        </span>

        {/* Separator */}
        <div style={{ width: 1, height: 28, background: COLORS.border }} />

        {/* Tagline */}
        <span
          style={{
            color: COLORS.textMuted,
            fontSize: 26,
            fontWeight: 500,
            fontFamily: "Syne, sans-serif",
          }}
        >
          Stay connected worldwide
        </span>
      </div>
    </div>
  );
};
