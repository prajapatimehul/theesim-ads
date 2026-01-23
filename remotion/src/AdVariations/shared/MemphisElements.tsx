/**
 * MEMPHIS DESIGN SYSTEM
 * Shared components for consistent Memphis 90s aesthetic
 */

import React from "react";
import { spring, interpolate } from "remotion";

// Memphis color palette - playful and bold
export const MEMPHIS = {
  pink: "#FF6B9D",
  yellow: "#FFE156",
  mint: "#7FDBDA",
  coral: "#FF8A5C",
  purple: "#9B6EFF",
  blue: "#4ECDC4",
  orange: "#FF9F43",
  lime: "#A8E6CF",
  black: "#1A1A1A",
  cream: "#FFF9E6",
  white: "#FFFFFF",
};

// Squiggle SVG component
export const Squiggle: React.FC<{
  color: string;
  width?: number;
  rotation?: number;
  style?: React.CSSProperties;
}> = ({ color, width = 200, rotation = 0, style }) => (
  <svg
    width={width}
    height={width * 0.3}
    viewBox="0 0 200 60"
    style={{ transform: `rotate(${rotation}deg)`, ...style }}
  >
    <path
      d="M10 30 Q 30 10, 50 30 T 90 30 T 130 30 T 170 30 T 190 30"
      stroke={color}
      strokeWidth="8"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

// Zigzag pattern
export const Zigzag: React.FC<{
  color: string;
  width?: number;
  style?: React.CSSProperties;
}> = ({ color, width = 200, style }) => (
  <svg width={width} height={width * 0.25} viewBox="0 0 200 50" style={style}>
    <path
      d="M0 25 L20 5 L40 25 L60 5 L80 25 L100 5 L120 25 L140 5 L160 25 L180 5 L200 25"
      stroke={color}
      strokeWidth="6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Floating shape component with wobble animation
export const FloatingShape: React.FC<{
  shape: "circle" | "triangle" | "squiggle" | "cross" | "donut" | "star" | "zigzag";
  color: string;
  size: number;
  x: number;
  y: number;
  frame: number;
  delay: number;
  fps?: number;
}> = ({ shape, color, size, x, y, frame, delay, fps = 30 }) => {
  const wobble = Math.sin((frame + delay * 10) * 0.08) * 8;
  const rotate = Math.sin((frame + delay * 5) * 0.05) * 15;
  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 8, stiffness: 80 },
  });

  const shapeStyle: React.CSSProperties = {
    position: "absolute",
    left: x,
    top: y + wobble,
    transform: `scale(${scale}) rotate(${rotate}deg)`,
  };

  if (shape === "circle") {
    return (
      <div
        style={{
          ...shapeStyle,
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
    );
  }

  if (shape === "donut") {
    return (
      <div
        style={{
          ...shapeStyle,
          width: size,
          height: size,
          borderRadius: "50%",
          border: `${size / 5}px solid ${color}`,
          backgroundColor: "transparent",
        }}
      />
    );
  }

  if (shape === "triangle") {
    return (
      <div
        style={{
          ...shapeStyle,
          width: 0,
          height: 0,
          borderLeft: `${size / 2}px solid transparent`,
          borderRight: `${size / 2}px solid transparent`,
          borderBottom: `${size}px solid ${color}`,
        }}
      />
    );
  }

  if (shape === "cross") {
    return (
      <div style={shapeStyle}>
        <div
          style={{
            width: size,
            height: size / 5,
            backgroundColor: color,
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
          }}
        />
        <div
          style={{
            width: size / 5,
            height: size,
            backgroundColor: color,
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />
      </div>
    );
  }

  if (shape === "star") {
    return (
      <div style={shapeStyle}>
        <svg width={size} height={size} viewBox="0 0 100 100">
          <polygon
            points="50,5 61,40 98,40 68,62 79,97 50,75 21,97 32,62 2,40 39,40"
            fill={color}
          />
        </svg>
      </div>
    );
  }

  if (shape === "zigzag") {
    return (
      <div style={shapeStyle}>
        <Zigzag color={color} width={size} />
      </div>
    );
  }

  return (
    <div style={shapeStyle}>
      <Squiggle color={color} width={size} />
    </div>
  );
};

// Dot pattern background
export const DotPattern: React.FC<{
  opacity?: number;
  color?: string;
  spacing?: number;
}> = ({ opacity = 0.15, color = MEMPHIS.black, spacing = 100 }) => (
  <div style={{ position: "absolute", inset: 0, opacity }}>
    {Array.from({ length: Math.ceil(1920 / spacing) }).map((_, i) =>
      Array.from({ length: Math.ceil(1080 / spacing) }).map((_, j) => (
        <div
          key={`dot-${i}-${j}`}
          style={{
            position: "absolute",
            left: i * spacing + 20,
            top: j * spacing + 20,
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: color,
          }}
        />
      ))
    )}
  </div>
);

// Memphis-style card with offset shadow
export const MemphisCard: React.FC<{
  children: React.ReactNode;
  bgColor: string;
  shadowColor?: string;
  borderColor?: string;
  style?: React.CSSProperties;
}> = ({ children, bgColor, shadowColor = MEMPHIS.black, borderColor = MEMPHIS.black, style }) => (
  <div
    style={{
      backgroundColor: bgColor,
      border: `4px solid ${borderColor}`,
      boxShadow: `8px 8px 0 ${shadowColor}`,
      ...style,
    }}
  >
    {children}
  </div>
);

// Memphis-style button
export const MemphisButton: React.FC<{
  text: string;
  bgColor: string;
  textColor?: string;
  rotation?: number;
  fontSize?: number;
}> = ({ text, bgColor, textColor = MEMPHIS.cream, rotation = -2, fontSize = 40 }) => (
  <div
    style={{
      display: "inline-block",
      padding: "30px 80px",
      backgroundColor: bgColor,
      color: textColor,
      fontSize,
      fontWeight: 700,
      border: `5px solid ${MEMPHIS.black}`,
      boxShadow: `10px 10px 0 ${MEMPHIS.black}`,
      transform: `rotate(${rotation}deg)`,
    }}
  >
    {text}
  </div>
);

// Tilted label badge
export const TiltedLabel: React.FC<{
  text: string;
  bgColor: string;
  textColor?: string;
  rotation?: number;
  fontSize?: number;
}> = ({ text, bgColor, textColor = MEMPHIS.black, rotation = -2, fontSize = 24 }) => (
  <span
    style={{
      fontSize,
      fontWeight: 600,
      color: textColor,
      backgroundColor: bgColor,
      padding: "10px 25px",
      display: "inline-block",
      transform: `rotate(${rotation}deg)`,
    }}
  >
    {text}
  </span>
);

// eSIM Card visual
export const ESIMCard: React.FC<{
  primaryColor: string;
  accentColor: string;
  rotation?: number;
  scale?: number;
}> = ({ primaryColor, accentColor, rotation = 12, scale = 1 }) => (
  <div
    style={{
      width: 380 * scale,
      height: 240 * scale,
      backgroundColor: primaryColor,
      borderRadius: 24 * scale,
      position: "relative",
      boxShadow: `${12 * scale}px ${12 * scale}px 0 ${accentColor}`,
      border: `${4 * scale}px solid ${MEMPHIS.black}`,
      transform: `rotate(${rotation}deg)`,
    }}
  >
    {/* Chip */}
    <div
      style={{
        position: "absolute",
        left: 35 * scale,
        top: 75 * scale,
        width: 55 * scale,
        height: 45 * scale,
        backgroundColor: MEMPHIS.yellow,
        borderRadius: 8 * scale,
        border: `${3 * scale}px solid ${MEMPHIS.black}`,
      }}
    />
    {/* Brand */}
    <div
      style={{
        position: "absolute",
        left: 110 * scale,
        top: 55 * scale,
        fontSize: 20 * scale,
        fontWeight: 600,
        color: MEMPHIS.cream,
      }}
    >
      theesim
    </div>
    {/* Type */}
    <div
      style={{
        position: "absolute",
        left: 110 * scale,
        top: 85 * scale,
        fontSize: 32 * scale,
        fontWeight: 700,
        color: MEMPHIS.cream,
      }}
    >
      eSIM Global
    </div>
    {/* Decorative circle */}
    <div
      style={{
        position: "absolute",
        right: 30 * scale,
        top: 30 * scale,
        width: 50 * scale,
        height: 50 * scale,
        borderRadius: "50%",
        backgroundColor: accentColor,
        border: `${3 * scale}px solid ${MEMPHIS.black}`,
      }}
    />
  </div>
);
