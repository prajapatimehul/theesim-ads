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
  PhoneMockup,
  SearchBar,
} from "../components";
import {
  COLORS,
  CHECKLIST,
  HEADLINES,
  ANIMATION,
} from "../constants";

interface Scene2Props {
  transitionOpacity?: number;
  phoneX?: number;
}

export const Scene2_Phone: React.FC<Scene2Props> = ({
  transitionOpacity = 1,
  phoneX = 150,
}) => {
  const frame = useCurrentFrame();

  // Floating animation (continuous)
  const cardY = Math.sin(frame * ANIMATION.cardFloat.yFrequency) * ANIMATION.cardFloat.yAmplitude;
  const cardRotation = Math.sin(frame * ANIMATION.cardFloat.rotationFrequency) * ANIMATION.cardFloat.rotationAmplitude;

  // Phone float
  const phoneFloat = Math.sin(frame * ANIMATION.phoneFloat.frequency) * ANIMATION.phoneFloat.amplitude;

  // Card positions (left side, behind phone)
  const card1X = 80;
  const card1Y = 350 + cardY;
  const card1Rotation = -15 + cardRotation;

  const card2X = 160;
  const card2Y = 430 + cardY * 0.8;
  const card2Rotation = 10 + cardRotation * 0.7;

  // Headline - use scene2 headline
  const headlineText = HEADLINES.scene2;

  // Checklist animations (staggered entrance)
  const getChecklistOpacity = (index: number) => {
    const startFrame = 15 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateRight: "clamp",
    });
  };

  const getChecklistY = (index: number) => {
    const startFrame = 15 + index * ANIMATION.checklistStagger;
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

      {/* eSIM Cards (behind phone) */}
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

      {/* Phone Mockup */}
      <PhoneMockup
        x={phoneX}
        y={200 + phoneFloat}
        rotation={-5}
        opacity={transitionOpacity}
      />

      {/* Search Bar */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 140,
        }}
      >
        <SearchBar opacity={transitionOpacity} />
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 220,
          width: 700,
          textAlign: "right",
        }}
      >
        <h1
          style={{
            color: COLORS.white,
            fontSize: 48,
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
        {CHECKLIST.scene2.map((item, index) => (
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
