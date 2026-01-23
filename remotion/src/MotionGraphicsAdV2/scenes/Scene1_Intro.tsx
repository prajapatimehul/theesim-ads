import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Easing,
} from "remotion";
import {
  ESIMCard,
  ChecklistItem,
  CTAButton,
  Watermark,
  Footer,
} from "../components";
import {
  COLORS,
  FRAMES,
  CHECKLIST,
  HEADLINES,
  ANIMATION,
} from "../constants";

interface Scene1Props {
  transitionOpacity?: number;
}

export const Scene1_Intro: React.FC<Scene1Props> = ({
  transitionOpacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Watermark fade in
  const watermarkOpacity = interpolate(
    frame,
    [FRAMES.scene1.watermarkFadeIn.start, FRAMES.scene1.watermarkFadeIn.end],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // eSIM Cards spring entrance
  const cardEntrance = spring({
    frame: frame - FRAMES.scene1.cardsEntrance.start,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Floating animation (continuous)
  const cardY = Math.sin(frame * ANIMATION.cardFloat.yFrequency) * ANIMATION.cardFloat.yAmplitude;
  const cardRotation = Math.sin(frame * ANIMATION.cardFloat.rotationFrequency) * ANIMATION.cardFloat.rotationAmplitude;

  // Card positions
  const card1X = 100;
  const card1Y = 200 + cardY;
  const card1Rotation = -15 + cardRotation;

  const card2X = 180;
  const card2Y = 280 + cardY * 0.8;
  const card2Rotation = 10 + cardRotation * 0.7;

  // Headline typing animation
  const headlineText = HEADLINES.scene1;
  const headlineStartFrame = FRAMES.scene1.headlineType.start;
  const headlineEndFrame = FRAMES.scene1.headlineType.end;
  const headlineProgress = interpolate(
    frame,
    [headlineStartFrame, headlineEndFrame],
    [0, headlineText.length],
    { extrapolateRight: "clamp" }
  );
  const visibleHeadline = headlineText.slice(0, Math.floor(headlineProgress));

  // Checklist animations
  const getChecklistOpacity = (index: number) => {
    const startFrame = 60 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateRight: "clamp",
    });
  };

  const getChecklistY = (index: number) => {
    const startFrame = 60 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [30, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

  // CTA fade in
  const ctaOpacity = interpolate(
    frame,
    [FRAMES.scene1.ctaFadeIn.start, FRAMES.scene1.ctaFadeIn.end],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  // Footer fade in with slide
  const footerOpacity = interpolate(
    frame,
    [FRAMES.scene1.footerFadeIn.start, FRAMES.scene1.footerFadeIn.end],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const footerY = interpolate(
    frame,
    [FRAMES.scene1.footerFadeIn.start, FRAMES.scene1.footerFadeIn.end],
    [20, 0],
    { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  return (
    <div
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background: COLORS.background,
        opacity: transitionOpacity,
      }}
    >
      {/* Watermark */}
      <Watermark opacity={watermarkOpacity * transitionOpacity} />

      {/* eSIM Cards */}
      <ESIMCard
        variant="back"
        x={card1X}
        y={card1Y}
        rotation={card1Rotation}
        opacity={cardEntrance * transitionOpacity}
      />
      <ESIMCard
        variant="front"
        x={card2X}
        y={card2Y}
        rotation={card2Rotation}
        opacity={cardEntrance * transitionOpacity}
      />

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 180,
          width: 800,
          textAlign: "right",
        }}
      >
        <h1
          style={{
            color: COLORS.white,
            fontSize: 56,
            fontWeight: 800,
            fontFamily: "Nunito, sans-serif",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {visibleHeadline}
          <span
            style={{
              opacity: frame % 30 < 15 ? 1 : 0,
              marginLeft: 2,
            }}
          >
            |
          </span>
        </h1>
      </div>

      {/* Checklist */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 420,
        }}
      >
        {CHECKLIST.scene1.map((item, index) => (
          <ChecklistItem
            key={index}
            text={item}
            opacity={getChecklistOpacity(index) * transitionOpacity}
            y={getChecklistY(index)}
          />
        ))}
      </div>

      {/* CTA Button */}
      <CTAButton opacity={ctaOpacity * transitionOpacity} />

      {/* Footer */}
      <Footer
        opacity={footerOpacity * transitionOpacity}
        y={footerY}
      />
    </div>
  );
};
