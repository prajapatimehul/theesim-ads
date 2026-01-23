import React from "react";
import { COLORS } from "../constants";

interface SearchBarProps {
  opacity: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({ opacity }) => {
  return (
    <div
      style={{
        opacity,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: COLORS.surface,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 12,
        padding: "16px 100px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <span
        style={{
          color: COLORS.accent,
          fontSize: 22,
          fontWeight: 600,
          fontFamily: "Syne, sans-serif",
        }}
      >
        theesim.io
      </span>
    </div>
  );
};
