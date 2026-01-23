import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { COLORS, FRAMES, END_CARD } from "../constants";

interface Scene4Props {
  transitionOpacity?: number;
}

export const Scene4_EndCard: React.FC<Scene4Props> = ({
  transitionOpacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoScale = spring({
    frame: frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const logoOpacity = interpolate(
    frame,
    [0, 6],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // Tagline letter-by-letter animation
  // Starts at frame 714 in global timeline, but this is relative frame
  // So we need to calculate based on when scene starts (frame 720 globally)
  // taglineStartFrame in spec is 714, scene starts at 720
  // So relative to scene4: frame 0 = global 720, tagline starts at global 714
  // Actually the spec says tagline starts at 714 but scene4 starts at 720
  // Let me recalculate: scene4.start = 720, taglineStart = 714
  // So tagline actually starts BEFORE scene4 visually
  // But in the scene itself, we show the progress
  // Relative frame would be: taglineStartFrame - scene4.start = 714 - 720 = -6
  // So tagline actually starts 6 frames before scene4 officially "starts"
  // This makes sense - logo fades in at 708-714, tagline starts at 714

  // For simplicity, let's make tagline start right away (frame 0 of scene)
  // and the orchestrator will handle the global timing
  const taglineStartFrame = 0; // relative to scene
  const visibleChars = Math.floor(
    Math.max(0, frame - taglineStartFrame) * END_CARD.charsPerFrame
  );
  const displayText = END_CARD.tagline.slice(
    0,
    Math.min(visibleChars, END_CARD.tagline.length)
  );

  // End card gradient background
  const endCardBackground = `linear-gradient(
    180deg,
    ${COLORS.backgroundDark} 0%,
    ${COLORS.background} 50%,
    ${COLORS.backgroundLight} 100%
  )`;

  return (
    <div
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background: endCardBackground,
        opacity: transitionOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Logo - 4x bigger */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
          marginBottom: 60,
        }}
      >
        <Img
          src={staticFile("theesim-logo-white.svg")}
          style={{
            width: 600,
            height: "auto",
          }}
        />
      </div>

      {/* Tagline - letter by letter - 4x bigger */}
      <div
        style={{
          color: COLORS.white,
          fontSize: 64,
          fontWeight: 500,
          fontFamily: "Nunito, sans-serif",
          letterSpacing: 2,
          minHeight: 80,
        }}
      >
        {displayText}
        {displayText.length < END_CARD.tagline.length && (
          <span
            style={{
              opacity: frame % 20 < 10 ? 1 : 0.3,
              marginLeft: 1,
            }}
          >
            |
          </span>
        )}
      </div>
    </div>
  );
};
