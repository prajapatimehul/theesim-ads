import React from "react";
import { useCurrentFrame, useVideoConfig, Img, staticFile } from "remotion";
import { EndCardConfig } from "../types/config";

interface EndCardProps {
  config: EndCardConfig;
  mainVideoDurationFrames: number;
}

export const EndCard: React.FC<EndCardProps> = ({
  config,
  mainVideoDurationFrames,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const { enabled, imagePath } = config;

  if (!enabled || frame < mainVideoDurationFrames) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Img
        src={staticFile(imagePath)}
        style={{
          maxWidth: width,
          maxHeight: height,
          objectFit: "contain",
        }}
      />
    </div>
  );
};
