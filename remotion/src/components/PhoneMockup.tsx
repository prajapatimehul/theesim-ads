import React from "react";
import {
  useCurrentFrame,
  spring,
  useVideoConfig,
  Img,
  staticFile,
  interpolate,
} from "remotion";
import { PhoneMockupConfig } from "../types/config";

interface PhoneMockupProps {
  config: PhoneMockupConfig;
  videoWidth: number;
  videoHeight: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  config,
  videoWidth,
  videoHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const {
    enabled,
    startFrame,
    endFrame,
    screenshotPath,
    widthPercent = 25,
    paddingXPercent = 5,
    paddingYPercent = 15,
  } = config;

  if (!enabled || frame < startFrame || frame > endFrame) {
    return null;
  }

  const relativeFrame = frame - startFrame;
  const duration = endFrame - startFrame;

  // Slide in animation from right
  const slideIn = spring({
    frame: relativeFrame,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
      mass: 0.8,
    },
  });

  // Fade out at end
  const fadeOut = interpolate(
    relativeFrame,
    [duration - fps * 0.5, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const mockupWidth = (videoWidth * widthPercent) / 100;
  const paddingX = (videoWidth * paddingXPercent) / 100;
  const paddingY = (videoHeight * paddingYPercent) / 100;

  // Calculate x position with slide animation
  const xOffset = interpolate(slideIn, [0, 1], [mockupWidth + paddingX, 0]);

  return (
    <div
      style={{
        position: "absolute",
        right: paddingX,
        bottom: paddingY,
        transform: `translateX(${xOffset}px)`,
        opacity: fadeOut,
      }}
    >
      {/* Phone frame/shadow */}
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          borderRadius: 12,
          padding: 4,
        }}
      >
        <Img
          src={staticFile(screenshotPath)}
          style={{
            width: mockupWidth,
            height: "auto",
            borderRadius: 8,
            display: "block",
          }}
        />
      </div>
    </div>
  );
};
