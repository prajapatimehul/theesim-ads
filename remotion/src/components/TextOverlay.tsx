import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { TextOverlayConfig } from "../types/config";

// Load Inter font for text overlays
const { fontFamily } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

interface TextOverlayProps {
  config: TextOverlayConfig;
  videoHeight: number;
}

export const TextOverlay: React.FC<TextOverlayProps> = ({
  config,
  videoHeight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const {
    text,
    startFrame,
    endFrame,
    y,
    size,
    color,
    boxColor = "rgba(0, 0, 0, 0.6)",
    boxPadding = 12,
    animation,
    animationDurationFrames = Math.round(0.3 * fps),
  } = config;

  // Check if overlay is visible
  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const relativeFrame = frame - startFrame;
  const duration = endFrame - startFrame;

  // Parse y position
  let yPosition: number;
  if (typeof y === "string") {
    if (y.startsWith("h-")) {
      yPosition = videoHeight - parseInt(y.replace("h-", ""), 10);
    } else {
      yPosition = parseInt(y, 10);
    }
  } else {
    yPosition = y;
  }

  // Calculate animation values
  let opacity = 1;
  let scale = 1;

  if (animation === "fade") {
    // Fade in at start
    const fadeInOpacity = interpolate(
      relativeFrame,
      [0, animationDurationFrames],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    // Fade out at end
    const fadeOutOpacity = interpolate(
      relativeFrame,
      [duration - animationDurationFrames, duration],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    opacity = Math.min(fadeInOpacity, fadeOutOpacity);
  } else if (animation === "pop") {
    // Spring pop in animation - snappy with minimal bounce
    const popIn = spring({
      frame: relativeFrame,
      fps,
      config: {
        damping: 20,
        stiffness: 200,
      },
    });

    // Fade out at end
    const fadeOutOpacity = interpolate(
      relativeFrame,
      [duration - animationDurationFrames, duration],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    scale = interpolate(popIn, [0, 1], [0.5, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    opacity = popIn * fadeOutOpacity;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: yPosition,
        transform: `translateX(-50%) scale(${scale})`,
        opacity,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: boxColor,
          padding: `${boxPadding}px ${boxPadding * 1.5}px`,
          borderRadius: 8,
        }}
      >
        <span
          style={{
            color,
            fontSize: size,
            fontFamily,
            fontWeight: 700,
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
