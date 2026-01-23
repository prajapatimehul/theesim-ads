import React from "react";
import { COLORS, DIMENSIONS } from "../constants";

interface ESIMCardProps {
  variant: "front" | "back";
  rotation: number;
  opacity: number;
  x: number;
  y: number;
}

const WifiIcon: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M12 18c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm4.24-4.24l1.41-1.41C15.68 10.39 13.93 9.5 12 9.5s-3.68.89-5.65 2.85l1.41 1.41C9.25 12.27 10.57 11.5 12 11.5s2.75.77 4.24 2.26zm2.83-2.83l1.41-1.41C17.61 6.66 14.93 5 12 5s-5.61 1.66-8.48 4.52l1.41 1.41C7.45 8.41 9.64 7 12 7s4.55 1.41 7.07 3.93z"
      fill={COLORS.white}
      fillOpacity={0.9}
    />
  </svg>
);

export const ESIMCard: React.FC<ESIMCardProps> = ({
  variant,
  rotation,
  opacity,
  x,
  y,
}) => {
  const { width, height } = DIMENSIONS.esimCard;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        background: COLORS.accent,
        borderRadius: 20,
        transform: `rotate(${rotation}deg)`,
        opacity,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
      }}
    >
      {/* Clean border */}
      <div
        style={{
          position: "absolute",
          inset: 12,
          border: `2px solid rgba(255,255,255,0.2)`,
          borderRadius: 14,
        }}
      />

      {/* Gold chip */}
      <div
        style={{
          position: "absolute",
          left: 32,
          top: 80,
          width: 80,
          height: 64,
          background: COLORS.gold,
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 2, background: COLORS.goldDark, opacity: 0.4 }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 2, background: COLORS.goldDark, opacity: 0.4 }} />
        <div style={{ position: "absolute", inset: 8, border: `2px solid ${COLORS.goldDark}`, borderRadius: 4, opacity: 0.25 }} />
      </div>

      {/* Brand text */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 45,
          color: COLORS.white,
          fontSize: 26,
          fontWeight: 500,
          fontFamily: "Syne, sans-serif",
          letterSpacing: "0.02em",
          opacity: 0.9,
        }}
      >
        theesim
      </div>

      {/* Main text */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 105,
          color: COLORS.white,
          fontSize: 48,
          fontWeight: 700,
          fontFamily: "Syne, sans-serif",
        }}
      >
        {variant === "front" ? "eSIM Global" : "SIM Global"}
      </div>

      <WifiIcon style={{ position: "absolute", right: 36, top: 36, transform: "scale(1.6)" }} />
    </div>
  );
};
