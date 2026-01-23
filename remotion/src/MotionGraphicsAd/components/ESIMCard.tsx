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
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    style={style}
  >
    <path
      d="M12 18c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm4.24-4.24l1.41-1.41C15.68 10.39 13.93 9.5 12 9.5s-3.68.89-5.65 2.85l1.41 1.41C9.25 12.27 10.57 11.5 12 11.5s2.75.77 4.24 2.26zm2.83-2.83l1.41-1.41C17.61 6.66 14.93 5 12 5s-5.61 1.66-8.48 4.52l1.41 1.41C7.45 8.41 9.64 7 12 7s4.55 1.41 7.07 3.93z"
      fill={COLORS.white}
      fillOpacity={0.8}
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
  const { width, height } = DIMENSIONS.esimCard;  // 390x240 (scaled 3x)

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        background: COLORS.background,
        borderRadius: 24,
        transform: `rotate(${rotation}deg)`,
        opacity,
        boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
      }}
    >
      {/* Dotted silver border */}
      <div
        style={{
          position: "absolute",
          inset: 15,
          border: `3px dashed ${COLORS.silver}`,
          borderRadius: 20,
          opacity: 0.9,
        }}
      />

      {/* Gold chip */}
      <div
        style={{
          position: "absolute",
          left: 36,
          top: 95,
          width: 90,
          height: 72,
          background: COLORS.gold,
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        {/* Chip lines */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            height: 3,
            background: COLORS.goldDark,
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            width: 3,
            background: COLORS.goldDark,
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            right: 10,
            bottom: 10,
            border: `3px solid ${COLORS.goldDark}`,
            borderRadius: 6,
            opacity: 0.3,
          }}
        />
      </div>

      {/* Brand text "theesim" */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 52,
          color: COLORS.white,
          fontSize: 30,
          fontWeight: 500,
          fontFamily: "Nunito, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        theesim
      </div>

      {/* eSIM/SIM global text */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 125,
          color: COLORS.white,
          fontSize: 56,
          fontWeight: 700,
          fontFamily: "Nunito, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {variant === "front" ? "eSIM global" : "SIM global"}
      </div>

      {/* WiFi icon */}
      <WifiIcon
        style={{
          position: "absolute",
          right: 42,
          top: 42,
          transform: "scale(1.8)",
        }}
      />
    </div>
  );
};
