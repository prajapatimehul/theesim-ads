import React from "react";
import { COLORS, LAYOUT } from "../constants";

interface CTAButtonProps {
  opacity: number;
}

export const CTAButton: React.FC<CTAButtonProps> = ({ opacity }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.cta.x,
        top: LAYOUT.cta.y,  // ~290px at 640x360 * 3 = 870
        opacity,
      }}
    >
      <div
        style={{
          background: COLORS.white,
          color: COLORS.background,
          padding: "21px 45px",  // ~7x15 at 640x360 * 3
          borderRadius: 60,
          fontSize: 27,  // ~9px * 3
          fontWeight: 700,
          fontFamily: "Nunito, sans-serif",
          boxShadow: "0 6px 24px rgba(0,0,0,0.2)",
        }}
      >
        SHOP NOW
      </div>
    </div>
  );
};
