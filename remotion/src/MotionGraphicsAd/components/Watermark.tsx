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
        top: 40,
        opacity,
      }}
    >
      <span
        style={{
          color: COLORS.white,
          fontSize: 18,
          fontWeight: 600,
          fontFamily: "Nunito, sans-serif",
          letterSpacing: 0.5,
        }}
      >
        theesim.io
      </span>
    </div>
  );
};
