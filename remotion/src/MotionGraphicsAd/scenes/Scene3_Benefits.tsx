import React from "react";
import {
  useCurrentFrame,
  interpolate,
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
  CHECKLIST,
  HEADLINES,
  ANIMATION,
} from "../constants";

interface Scene3Props {
  transitionOpacity?: number;
}

export const Scene3_Benefits: React.FC<Scene3Props> = ({
  transitionOpacity = 1,
}) => {
  const frame = useCurrentFrame();

  // Floating animation (continuous)
  const cardY = Math.sin(frame * ANIMATION.cardFloat.yFrequency) * ANIMATION.cardFloat.yAmplitude;
  const cardRotation = Math.sin(frame * ANIMATION.cardFloat.rotationFrequency) * ANIMATION.cardFloat.rotationAmplitude;

  // Card positions (left side)
  const card1X = 100;
  const card1Y = 280 + cardY;
  const card1Rotation = -15 + cardRotation;

  const card2X = 180;
  const card2Y = 360 + cardY * 0.8;
  const card2Rotation = 10 + cardRotation * 0.7;

  // Headline
  const headlineText = HEADLINES.scene3;

  // Checklist animations (staggered entrance)
  const getChecklistOpacity = (index: number) => {
    const startFrame = 10 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateRight: "clamp",
    });
  };

  const getChecklistY = (index: number) => {
    const startFrame = 10 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [30, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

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
      <Watermark opacity={transitionOpacity} />

      {/* eSIM Cards */}
      <ESIMCard
        variant="back"
        x={card1X}
        y={card1Y}
        rotation={card1Rotation}
        opacity={transitionOpacity}
      />
      <ESIMCard
        variant="front"
        x={card2X}
        y={card2Y}
        rotation={card2Rotation}
        opacity={transitionOpacity}
      />

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 200,
          width: 800,
          textAlign: "right",
        }}
      >
        <h1
          style={{
            color: COLORS.white,
            fontSize: 52,
            fontWeight: 800,
            fontFamily: "Nunito, sans-serif",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {headlineText}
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
        {CHECKLIST.scene3.map((item, index) => (
          <ChecklistItem
            key={index}
            text={item}
            opacity={getChecklistOpacity(index) * transitionOpacity}
            y={getChecklistY(index)}
          />
        ))}
      </div>

      {/* CTA Button */}
      <CTAButton opacity={transitionOpacity} />

      {/* Footer */}
      <Footer opacity={transitionOpacity} y={0} />
    </div>
  );
};
