import React from "react";
import { COLORS, LAYOUT } from "../constants";

interface WhitePanelProps {
  opacity: number;
  width?: number;  // Width in pixels
  bottomOffset?: number;  // Leave space for footer
}

export const WhitePanel: React.FC<WhitePanelProps> = ({
  opacity,
  width = 580,  // Default ~45% of 1280
  bottomOffset = LAYOUT.footer.height  // Leave space for white footer
}) => {
  return (
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        bottom: bottomOffset,
        width,
        background: COLORS.white,  // Use COLORS.white instead of whitePanel
        opacity,
      }}
    />
  );
};
