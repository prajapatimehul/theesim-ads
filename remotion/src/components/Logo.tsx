import React from "react";
import { Img, staticFile, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface LogoProps {
  variant?: "default" | "white";
  size?: number;
  animation?: "none" | "fade" | "pop" | "slideDown";
  delay?: number;
  style?: React.CSSProperties;
}

export const Logo: React.FC<LogoProps> = ({
  variant = "default",
  size = 120,
  animation = "fade",
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  const src = variant === "white" ? "theesim-logo-white.svg" : "theesim-logo.svg";

  const getAnimationStyle = (): React.CSSProperties => {
    switch (animation) {
      case "fade": {
        const opacity = interpolate(adjustedFrame, [0, 20], [0, 1], {
          extrapolateRight: "clamp",
        });
        return { opacity };
      }

      case "pop": {
        const scale = spring({
          frame: adjustedFrame,
          fps,
          config: { damping: 12, stiffness: 200 },
        });
        return { transform: `scale(${scale})` };
      }

      case "slideDown": {
        const progress = spring({
          frame: adjustedFrame,
          fps,
          config: { damping: 20, stiffness: 100 },
        });
        const y = interpolate(progress, [0, 1], [-50, 0]);
        const opacity = interpolate(adjustedFrame, [0, 15], [0, 1], {
          extrapolateRight: "clamp",
        });
        return { transform: `translateY(${y}px)`, opacity };
      }

      default:
        return {};
    }
  };

  return (
    <Img
      src={staticFile(src)}
      style={{
        width: size,
        height: "auto",
        ...getAnimationStyle(),
        ...style,
      }}
    />
  );
};
