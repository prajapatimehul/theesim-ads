import React from "react";
import { Img, staticFile } from "remotion";
import { LogoWatermarkConfig } from "../types/config";

interface LogoWatermarkProps {
  config: LogoWatermarkConfig;
}

export const LogoWatermark: React.FC<LogoWatermarkProps> = ({ config }) => {
  const {
    enabled,
    logoPath,
    height = 60,
    paddingX = 20,
    paddingY = 20,
  } = config;

  if (!enabled) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: paddingY,
        right: paddingX,
      }}
    >
      <Img
        src={staticFile(logoPath)}
        style={{
          height,
          width: "auto",
        }}
      />
    </div>
  );
};
