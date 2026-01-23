import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from "remotion";

type AnimationType =
  | "fade"
  | "pop"
  | "slideUp"
  | "slideLeft"
  | "slideRight"
  | "typewriter"
  | "blur"
  | "scale"
  | "wave";

interface AnimatedTextProps {
  text: string;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
  className?: string;
  staggerDelay?: number;
  splitBy?: "none" | "word" | "char";
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  animation = "fade",
  delay = 0,
  duration = 30,
  style,
  className,
  staggerDelay = 3,
  splitBy = "none",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  const getAnimationStyle = (
    itemFrame: number,
    index: number = 0
  ): React.CSSProperties => {
    const itemDelay = index * staggerDelay;
    const f = Math.max(0, itemFrame - itemDelay);

    switch (animation) {
      case "fade": {
        const opacity = interpolate(f, [0, duration], [0, 1], {
          extrapolateRight: "clamp",
        });
        return { opacity };
      }

      case "pop": {
        const scale = spring({
          frame: f,
          fps,
          config: { damping: 12, stiffness: 200, mass: 0.5 },
        });
        const opacity = interpolate(f, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          transform: `scale(${scale})`,
          opacity,
        };
      }

      case "slideUp": {
        const progress = spring({
          frame: f,
          fps,
          config: { damping: 20, stiffness: 100 },
        });
        const y = interpolate(progress, [0, 1], [60, 0]);
        const opacity = interpolate(f, [0, 15], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          transform: `translateY(${y}px)`,
          opacity,
        };
      }

      case "slideLeft": {
        const progress = spring({
          frame: f,
          fps,
          config: { damping: 20, stiffness: 100 },
        });
        const x = interpolate(progress, [0, 1], [-100, 0]);
        const opacity = interpolate(f, [0, 15], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          transform: `translateX(${x}px)`,
          opacity,
        };
      }

      case "slideRight": {
        const progress = spring({
          frame: f,
          fps,
          config: { damping: 20, stiffness: 100 },
        });
        const x = interpolate(progress, [0, 1], [100, 0]);
        const opacity = interpolate(f, [0, 15], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          transform: `translateX(${x}px)`,
          opacity,
        };
      }

      case "blur": {
        const blur = interpolate(f, [0, duration], [20, 0], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const opacity = interpolate(f, [0, duration * 0.5], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          filter: `blur(${blur}px)`,
          opacity,
        };
      }

      case "scale": {
        const scale = interpolate(f, [0, duration], [0.3, 1], {
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.back(1.5)),
        });
        const opacity = interpolate(f, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          transform: `scale(${scale})`,
          opacity,
        };
      }

      case "wave": {
        const waveOffset = Math.sin((f - index * 2) * 0.15) * 10;
        const opacity = interpolate(f, [0, 15], [0, 1], {
          extrapolateRight: "clamp",
        });
        return {
          transform: `translateY(${waveOffset}px)`,
          opacity,
        };
      }

      case "typewriter": {
        const charProgress = Math.floor(f / 2);
        const visible = index <= charProgress;
        return {
          opacity: visible ? 1 : 0,
        };
      }

      default:
        return {};
    }
  };

  if (splitBy === "none") {
    return (
      <span style={{ ...style, ...getAnimationStyle(adjustedFrame) }} className={className}>
        {text}
      </span>
    );
  }

  const items = splitBy === "word" ? text.split(" ") : text.split("");

  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", ...style }} className={className}>
      {items.map((item, index) => (
        <span
          key={index}
          style={{
            display: "inline-block",
            whiteSpace: splitBy === "word" ? "pre" : "pre-wrap",
            ...getAnimationStyle(adjustedFrame, index),
          }}
        >
          {item}
          {splitBy === "word" && index < items.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
};
