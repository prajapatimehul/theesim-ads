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
        background: COLORS.white,
        borderRadius: 15,
        padding: "18px 120px",  // Larger padding like reference
        boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
        minWidth: 300,
      }}
    >
      <span
        style={{
          color: COLORS.background,
          fontSize: 24,
          fontWeight: 600,
          fontFamily: "Nunito, sans-serif",
        }}
      >
        theesim.io
      </span>
    </div>
  );
};
