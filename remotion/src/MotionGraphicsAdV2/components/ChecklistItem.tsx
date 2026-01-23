import React from "react";
import { COLORS } from "../constants";

interface ChecklistItemProps {
  text: string;
  opacity: number;
  y: number;
}

// Clean checkmark with circle
const CheckmarkIcon: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: COLORS.checkmark,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
      <path
        d="M5 12l5 5 9-9"
        stroke={COLORS.white}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const ChecklistItem: React.FC<ChecklistItemProps> = ({
  text,
  opacity,
  y,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity,
        transform: `translateY(${y}px)`,
        marginBottom: 36,
      }}
    >
      <CheckmarkIcon size={36} />
      <span
        style={{
          color: COLORS.text,
          fontSize: 32,
          fontFamily: "Syne, sans-serif",
          fontWeight: 500,
        }}
      >
        {text}
      </span>
    </div>
  );
};
