import React from "react";
import { COLORS } from "../constants";

interface ChecklistItemProps {
  text: string;
  opacity: number;
  y: number;
  dark?: boolean;  // Use dark text for white panel (Scene 2)
}

// Simple checkmark without circle - matches reference
const CheckmarkIcon: React.FC<{ size: number; dark?: boolean }> = ({ size, dark }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M5 12l5 5 9-9"
      stroke={dark ? "#1F2937" : COLORS.checkmark}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChecklistItem: React.FC<ChecklistItemProps> = ({
  text,
  opacity,
  y,
  dark = false,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        opacity,
        transform: `translateY(${y}px)`,
        marginBottom: 45,
      }}
    >
      <CheckmarkIcon size={42} dark={dark} />
      <span
        style={{
          color: dark ? "#1F2937" : COLORS.white,
          fontSize: 38,
          fontFamily: "Nunito, sans-serif",
          fontWeight: 600,
        }}
      >
        {text}
      </span>
    </div>
  );
};
