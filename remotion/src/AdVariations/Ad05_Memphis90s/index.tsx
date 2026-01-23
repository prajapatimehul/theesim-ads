/**
 * AD 05: MEMPHIS / 90S REVIVAL
 *
 * Aesthetic: Playful geometric chaos, squiggles, bold patterns
 * Typography: Chunky display fonts, tilted text, mixed sizes
 * Layout: Deliberately "wrong" compositions, floating shapes
 * Motion: Bouncy springs, wobble effects, cartoon energy
 * Memorable: Feels like a music video or album cover
 */

import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
  Img,
  staticFile,
  Audio,
  spring,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { MESSAGES, BRAND } from "../shared/constants";

const { fontFamily: displayFont } = loadFont();
const { fontFamily: bodyFont } = loadSpaceGrotesk();

// Memphis color palette
const MEMPHIS = {
  pink: "#FF6B9D",
  yellow: "#FFE156",
  mint: "#7FDBDA",
  coral: "#FF8A5C",
  purple: "#9B6EFF",
  black: "#1A1A1A",
  cream: "#FFF9E6",
};

// Subtitles timed to voiceover (15 second video = 450 frames at 30fps)
const SUBTITLES = [
  { start: 0, end: 45, text: "Going overseas?" },
  { start: 45, end: 95, text: "TheeSIM gets you unlimited data" },
  { start: 95, end: 135, text: "in under one minute" },
  { start: 135, end: 185, text: "with instant eSIM activation." },
  { start: 185, end: 240, text: "Avoid expensive roaming fees." },
  { start: 240, end: 295, text: "Get your TheeSIM today." },
  { start: 295, end: 350, text: "Multi-country plans available." },
  { start: 350, end: 400, text: "theesim.io" },
  { start: 400, end: 450, text: "Stay connected anywhere you go." },
];

// Squiggle SVG component
const Squiggle: React.FC<{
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

// Floating shape component
const FloatingShape: React.FC<{
  shape: "circle" | "triangle" | "squiggle" | "cross";
  color: string;
  size: number;
  x: number;
  y: number;
  frame: number;
  delay: number;
}> = ({ shape, color, size, x, y, frame, delay }) => {
  const wobble = Math.sin((frame + delay * 10) * 0.08) * 8;
  const rotate = Math.sin((frame + delay * 5) * 0.05) * 15;
  const scale = spring({
    frame: frame - delay,
    fps: 30,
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

  return (
    <div style={shapeStyle}>
      <Squiggle color={color} width={size} />
    </div>
  );
};

export const Ad05_Memphis90s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene timing
  const scene1End = 4.5 * fps;
  const scene2End = 10.5 * fps;
  const scene3End = 13 * fps;

  // Bouncy text animations
  const mainTextScale = spring({
    frame: frame - 0.3 * fps,
    fps,
    config: { damping: 6, stiffness: 60 },
  });

  const mainTextRotate = interpolate(mainTextScale, [0, 1], [-10, -3]);

  const subTextProgress = spring({
    frame: frame - 1 * fps,
    fps,
    config: { damping: 8, stiffness: 80 },
  });

  // Card with wobble
  const cardProgress = spring({
    frame: frame - 1.5 * fps,
    fps,
    config: { damping: 6, stiffness: 50 },
  });
  const cardWobble = Math.sin(frame * 0.1) * 5;

  // Scene transitions
  const scene1Out = interpolate(frame, [scene1End - 0.4 * fps, scene1End], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 2: Benefits
  const benefits = [
    { text: "200+ Countries", color: MEMPHIS.pink },
    { text: "60s Setup", color: MEMPHIS.mint },
    { text: "90% Savings", color: MEMPHIS.yellow },
    { text: "Unlimited Data", color: MEMPHIS.coral },
  ];

  const getBenefitAnim = (index: number) => {
    const startFrame = scene1End + 0.2 * fps + index * 0.2 * fps;
    const progress = spring({
      frame: frame - startFrame,
      fps,
      config: { damping: 6, stiffness: 70 },
    });
    return {
      scale: progress,
      rotate: interpolate(progress, [0, 1], [20, -5 + index * 3]),
      y: interpolate(progress, [0, 1], [100, 0]),
    };
  };

  const scene2Out = interpolate(frame, [scene2End - 0.4 * fps, scene2End], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scene 3: CTA
  const ctaProgress = spring({
    frame: frame - scene2End,
    fps,
    config: { damping: 8, stiffness: 60 },
  });

  const scene3Out = interpolate(frame, [scene3End - 0.3 * fps, scene3End], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // End card
  const endProgress = spring({
    frame: frame - scene3End,
    fps,
    config: { damping: 10, stiffness: 50 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: MEMPHIS.cream, fontFamily: displayFont }}>
      <Audio src={staticFile("theesim_voiceover.mp3")} volume={1} />

      {/* Background pattern - dots */}
      <AbsoluteFill style={{ opacity: 0.15 }}>
        {Array.from({ length: 20 }).map((_, i) =>
          Array.from({ length: 12 }).map((_, j) => (
            <div
              key={`dot-${i}-${j}`}
              style={{
                position: "absolute",
                left: i * 100 + 20,
                top: j * 100 + 20,
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: MEMPHIS.black,
              }}
            />
          ))
        )}
      </AbsoluteFill>

      {/* === SCENE 1: Playful Opening === */}
      {frame < scene1End && (
        <AbsoluteFill style={{ opacity: scene1Out }}>
          {/* Floating shapes */}
          <FloatingShape shape="circle" color={MEMPHIS.pink} size={120} x={100} y={80} frame={frame} delay={5} />
          <FloatingShape shape="triangle" color={MEMPHIS.mint} size={80} x={1700} y={150} frame={frame} delay={10} />
          <FloatingShape shape="squiggle" color={MEMPHIS.coral} size={150} x={1500} y={700} frame={frame} delay={15} />
          <FloatingShape shape="cross" color={MEMPHIS.purple} size={60} x={200} y={800} frame={frame} delay={8} />
          <FloatingShape shape="circle" color={MEMPHIS.yellow} size={100} x={1650} y={500} frame={frame} delay={12} />

          {/* Main text - tilted and chunky */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 200,
              transform: `scale(${mainTextScale}) rotate(${mainTextRotate}deg)`,
            }}
          >
            <div
              style={{
                fontSize: 180,
                fontWeight: 700,
                color: MEMPHIS.black,
                lineHeight: 1,
                textShadow: `8px 8px 0 ${MEMPHIS.pink}`,
              }}
            >
              UNLIMITED
            </div>
            <div
              style={{
                fontSize: 180,
                fontWeight: 700,
                color: MEMPHIS.purple,
                lineHeight: 1,
                marginTop: -20,
                textShadow: `8px 8px 0 ${MEMPHIS.yellow}`,
              }}
            >
              DATA!
            </div>
          </div>

          {/* Subtext */}
          <div
            style={{
              position: "absolute",
              left: 150,
              top: 580,
              transform: `scale(${subTextProgress}) rotate(2deg)`,
            }}
          >
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 36,
                fontWeight: 500,
                color: MEMPHIS.black,
                backgroundColor: MEMPHIS.yellow,
                padding: "15px 30px",
                display: "inline-block",
              }}
            >
              Ready in 60 seconds!
            </div>
          </div>

          {/* eSIM Card */}
          <div
            style={{
              position: "absolute",
              right: 150,
              bottom: 150,
              transform: `scale(${cardProgress}) rotate(${12 + cardWobble}deg)`,
            }}
          >
            <div
              style={{
                width: 380,
                height: 240,
                backgroundColor: MEMPHIS.purple,
                borderRadius: 24,
                position: "relative",
                boxShadow: `12px 12px 0 ${MEMPHIS.pink}`,
                border: `4px solid ${MEMPHIS.black}`,
              }}
            >
              {/* Chip */}
              <div
                style={{
                  position: "absolute",
                  left: 35,
                  top: 75,
                  width: 55,
                  height: 45,
                  backgroundColor: MEMPHIS.yellow,
                  borderRadius: 8,
                  border: `3px solid ${MEMPHIS.black}`,
                }}
              />
              {/* Brand */}
              <div
                style={{
                  position: "absolute",
                  left: 110,
                  top: 55,
                  fontFamily: bodyFont,
                  fontSize: 20,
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
                  left: 110,
                  top: 85,
                  fontSize: 32,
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
                  right: 30,
                  top: 30,
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  backgroundColor: MEMPHIS.mint,
                  border: `3px solid ${MEMPHIS.black}`,
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* === SCENE 2: Benefits === */}
      {frame >= scene1End && frame < scene2End && (
        <AbsoluteFill style={{ opacity: scene2Out }}>
          {/* Floating shapes */}
          <FloatingShape shape="squiggle" color={MEMPHIS.pink} size={180} x={50} y={50} frame={frame} delay={0} />
          <FloatingShape shape="triangle" color={MEMPHIS.yellow} size={100} x={1700} y={800} frame={frame} delay={5} />

          {/* Title */}
          <div
            style={{
              position: "absolute",
              left: 100,
              top: 80,
              transform: "rotate(-2deg)",
            }}
          >
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: 24,
                fontWeight: 600,
                color: MEMPHIS.black,
                backgroundColor: MEMPHIS.mint,
                padding: "10px 25px",
              }}
            >
              WHY THEESIM?
            </span>
          </div>

          {/* Benefits - scattered layout */}
          <div style={{ position: "absolute", left: 120, top: 200 }}>
            {benefits.map((benefit, i) => {
              const anim = getBenefitAnim(i);
              const positions = [
                { x: 0, y: 0 },
                { x: 600, y: 80 },
                { x: 100, y: 280 },
                { x: 700, y: 350 },
              ];
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: positions[i].x,
                    top: positions[i].y + anim.y,
                    transform: `scale(${anim.scale}) rotate(${anim.rotate}deg)`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 56,
                      fontWeight: 700,
                      color: MEMPHIS.black,
                      backgroundColor: benefit.color,
                      padding: "20px 40px",
                      border: `4px solid ${MEMPHIS.black}`,
                      boxShadow: `8px 8px 0 ${MEMPHIS.black}`,
                    }}
                  >
                    {benefit.text}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* === SCENE 3: CTA === */}
      {frame >= scene2End && frame < scene3End && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: scene3Out,
          }}
        >
          <div style={{ transform: `scale(${ctaProgress})`, textAlign: "center" }}>
            <div
              style={{
                fontSize: 80,
                fontWeight: 700,
                color: MEMPHIS.black,
                marginBottom: 50,
                textShadow: `6px 6px 0 ${MEMPHIS.coral}`,
              }}
            >
              GET YOURS!
            </div>

            <div
              style={{
                display: "inline-block",
                padding: "30px 80px",
                backgroundColor: MEMPHIS.pink,
                color: MEMPHIS.cream,
                fontFamily: bodyFont,
                fontSize: 40,
                fontWeight: 700,
                border: `5px solid ${MEMPHIS.black}`,
                boxShadow: `10px 10px 0 ${MEMPHIS.black}`,
                transform: "rotate(-2deg)",
              }}
            >
              {MESSAGES.cta}
            </div>

            <div
              style={{
                marginTop: 50,
                fontFamily: bodyFont,
                fontSize: 28,
                fontWeight: 500,
                color: MEMPHIS.black,
                backgroundColor: MEMPHIS.yellow,
                padding: "12px 30px",
                display: "inline-block",
              }}
            >
              {BRAND.website}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* === SCENE 4: End Card === */}
      {frame >= scene3End && (
        <AbsoluteFill style={{ backgroundColor: MEMPHIS.cream }}>
          {/* Background pattern - dots (matching other scenes) */}
          <AbsoluteFill style={{ opacity: 0.15 }}>
            {Array.from({ length: 20 }).map((_, i) =>
              Array.from({ length: 12 }).map((_, j) => (
                <div
                  key={`end-dot-${i}-${j}`}
                  style={{
                    position: "absolute",
                    left: i * 100 + 20,
                    top: j * 100 + 20,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: MEMPHIS.black,
                  }}
                />
              ))
            )}
          </AbsoluteFill>

          {/* Floating shapes - more chaos like scene 1 */}
          <FloatingShape shape="circle" color={MEMPHIS.pink} size={140} x={80} y={60} frame={frame} delay={0} />
          <FloatingShape shape="triangle" color={MEMPHIS.yellow} size={100} x={1700} y={120} frame={frame} delay={3} />
          <FloatingShape shape="squiggle" color={MEMPHIS.coral} size={160} x={1550} y={750} frame={frame} delay={6} />
          <FloatingShape shape="cross" color={MEMPHIS.purple} size={70} x={150} y={820} frame={frame} delay={4} />
          <FloatingShape shape="circle" color={MEMPHIS.mint} size={90} x={1680} y={480} frame={frame} delay={8} />
          <FloatingShape shape="triangle" color={MEMPHIS.pink} size={80} x={250} y={350} frame={frame} delay={2} />
          <FloatingShape shape="squiggle" color={MEMPHIS.yellow} size={120} x={80} y={550} frame={frame} delay={10} />

          {/* Main content - tilted like scene 1 */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) scale(${endProgress})`,
              zIndex: 1,
            }}
          >
            {/* Logo container with Memphis styling */}
            <div
              style={{
                transform: "rotate(-3deg)",
                marginBottom: 40,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: MEMPHIS.purple,
                  padding: "40px 60px",
                  borderRadius: 24,
                  border: `5px solid ${MEMPHIS.black}`,
                  boxShadow: `12px 12px 0 ${MEMPHIS.pink}`,
                }}
              >
                <Img
                  src={staticFile("theesim-logo-white.svg")}
                  style={{ width: 320 }}
                />
              </div>
            </div>

            {/* Tagline with Memphis styling */}
            <div
              style={{
                transform: "rotate(2deg)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  fontSize: 44,
                  fontWeight: 700,
                  color: MEMPHIS.black,
                  backgroundColor: MEMPHIS.yellow,
                  padding: "20px 50px",
                  border: `4px solid ${MEMPHIS.black}`,
                  boxShadow: `8px 8px 0 ${MEMPHIS.black}`,
                }}
              >
                {MESSAGES.endTagline}
              </div>
            </div>

            {/* Website badge */}
            <div
              style={{
                transform: "rotate(-1deg)",
                textAlign: "center",
                marginTop: 35,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  fontFamily: bodyFont,
                  fontSize: 32,
                  fontWeight: 600,
                  color: MEMPHIS.cream,
                  backgroundColor: MEMPHIS.pink,
                  padding: "15px 40px",
                  border: `4px solid ${MEMPHIS.black}`,
                  boxShadow: `6px 6px 0 ${MEMPHIS.black}`,
                }}
              >
                {BRAND.website}
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SUBTITLES - Memphis style */}
      {(() => {
        const currentSubtitle = SUBTITLES.find(
          (sub) => frame >= sub.start && frame < sub.end
        );
        if (!currentSubtitle) return null;

        const subtitleIn = spring({
          frame: frame - currentSubtitle.start,
          fps,
          config: { damping: 12, stiffness: 100 },
        });
        const subtitleOut = interpolate(
          frame,
          [currentSubtitle.end - 6, currentSubtitle.end],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const wobble = Math.sin(frame * 0.1) * 2;

        return (
          <div
            style={{
              position: "absolute",
              bottom: 60,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: Math.min(subtitleIn, subtitleOut),
              transform: `translateY(${interpolate(subtitleIn, [0, 1], [30, 0])}px)`,
              zIndex: 100,
            }}
          >
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 32,
                fontWeight: 600,
                color: MEMPHIS.black,
                backgroundColor: MEMPHIS.cream,
                padding: "14px 36px",
                border: `4px solid ${MEMPHIS.black}`,
                boxShadow: `6px 6px 0 ${MEMPHIS.purple}`,
                transform: `rotate(${wobble}deg)`,
              }}
            >
              {currentSubtitle.text}
            </div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};
