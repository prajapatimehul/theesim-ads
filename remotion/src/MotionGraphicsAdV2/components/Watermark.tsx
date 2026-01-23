import React from "react";
import { COLORS } from "../constants";

interface WatermarkProps {
  opacity: number;
}

export const Watermark: React.FC<WatermarkProps> = ({ opacity }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 50,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {/* Small accent square */}
      <div
        style={{
          width: 8,
          height: 8,
          background: COLORS.accent,
          borderRadius: 2,
        }}
      />
      <span
        style={{
          color: COLORS.text,
          fontSize: 22,
          fontWeight: 600,
          fontFamily: "Syne, sans-serif",
          letterSpacing: "0.02em",
        }}
      >
        theesim.io
      </span>
    </div>
  );
};
