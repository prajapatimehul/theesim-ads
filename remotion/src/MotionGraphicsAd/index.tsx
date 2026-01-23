import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
  AbsoluteFill,
  Img,
  staticFile,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import {
  Scene1_Intro,
  Scene2_Phone,
  Scene3_Benefits,
  Scene4_EndCard,
} from "./scenes";
import {
  ESIMCard,
  ChecklistItem,
  CTAButton,
  Watermark,
  Footer,
  PhoneMockup,
  SearchBar,
} from "./components";
import {
  COLORS,
  FRAMES,
  CHECKLIST,
  HEADLINES,
  ANIMATION,
  END_CARD,
  LAYOUT,
} from "./constants";

// Load Nunito font
const { fontFamily } = loadFont();

export const MotionGraphicsAd: React.FC = () => {
  const frame = useCurrentFrame();

  // Determine current scene based on frame
  const isScene1 = frame < FRAMES.transition1.start;
  const isTransition1 = frame >= FRAMES.transition1.start && frame < FRAMES.scene2.start;
  const isScene2 = frame >= FRAMES.scene2.start && frame < FRAMES.transition2.start;
  const isTransition2 = frame >= FRAMES.transition2.start && frame < FRAMES.scene3.start;
  const isScene3 = frame >= FRAMES.scene3.start && frame < FRAMES.transition3.start;
  const isTransition3 = frame >= FRAMES.transition3.start && frame < FRAMES.scene4.start;
  const isScene4 = frame >= FRAMES.scene4.start;

  // =====================
  // TRANSITION 1 CALCULATIONS (243-291)
  // Pattern: ANCHOR FADE (headline STAYS visible)
  // =====================

  // Other elements fade out (NOT headline)
  const t1FadeOut = interpolate(
    frame,
    [FRAMES.transition1.fadeOut.start, FRAMES.transition1.fadeOut.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Phone entrance from LEFT
  const t1PhoneX = interpolate(
    frame,
    [FRAMES.transition1.phoneEntrance.start, FRAMES.transition1.phoneEntrance.end],
    [-400, 80],  // Target position more to left to match reference
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // New elements fade in
  const t1FadeIn = interpolate(
    frame,
    [FRAMES.transition1.fadeIn.start, FRAMES.transition1.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =====================
  // TRANSITION 2 CALCULATIONS (486-531)
  // Pattern: TOTAL FADE (only CTA stays)
  // =====================

  // Everything fades including headline
  const t2FadeOut = interpolate(
    frame,
    [FRAMES.transition2.fadeOut.start, FRAMES.transition2.headlineFade.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Phone fades and slides left
  const t2PhoneOpacity = interpolate(
    frame,
    [FRAMES.transition2.phoneFade.start, FRAMES.transition2.phoneFade.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t2PhoneX = interpolate(
    frame,
    [FRAMES.transition2.phoneFade.start, FRAMES.transition2.phoneFade.end],
    [80, -50],  // Start from Scene 2 position
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // New elements fade in
  const t2FadeIn = interpolate(
    frame,
    [FRAMES.transition2.fadeIn.start, FRAMES.transition2.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =====================
  // TRANSITION 3 CALCULATIONS (696-720)
  // Pattern: COMPLETE FADE (nothing stays, background changes)
  // =====================

  const t3FadeOut = interpolate(
    frame,
    [FRAMES.transition3.fadeOut.start, FRAMES.transition3.headlineFade.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Gradient fade in
  const t3GradientOpacity = interpolate(
    frame,
    [FRAMES.transition3.headlineFade.end, FRAMES.transition3.logoFadeIn.start],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Logo fade in
  const t3LogoOpacity = interpolate(
    frame,
    [FRAMES.transition3.logoFadeIn.start, FRAMES.transition3.logoFadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // =====================
  // CONTINUOUS ANIMATIONS
  // =====================

  // Floating cards animation (never stops)
  const cardY = Math.sin(frame * ANIMATION.cardFloat.yFrequency) * ANIMATION.cardFloat.yAmplitude;
  const cardRotation = Math.sin(frame * ANIMATION.cardFloat.rotationFrequency) * ANIMATION.cardFloat.rotationAmplitude;

  // Phone float
  const phoneFloat = Math.sin(frame * ANIMATION.phoneFloat.frequency) * ANIMATION.phoneFloat.amplitude;

  // =====================
  // HEADLINE TYPING for Scene 1
  // =====================
  const headline1Text = HEADLINES.scene1;
  const headline1Progress = interpolate(
    frame,
    [FRAMES.scene1.headlineType.start, FRAMES.scene1.headlineType.end],
    [0, headline1Text.length],
    { extrapolateRight: "clamp" }
  );
  const visibleHeadline1 = headline1Text.slice(0, Math.floor(headline1Progress));

  // =====================
  // CHECKLIST ANIMATIONS
  // =====================
  const getScene1ChecklistOpacity = (index: number) => {
    const startFrame = 60 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateRight: "clamp",
    });
  };

  const getScene1ChecklistY = (index: number) => {
    const startFrame = 60 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [30, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

  // Scene 2 checklist (relative to scene 2 start)
  const getScene2ChecklistOpacity = (index: number) => {
    const sceneFrame = frame - FRAMES.scene2.start;
    const startFrame = 15 + index * ANIMATION.checklistStagger;
    return interpolate(sceneFrame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  const getScene2ChecklistY = (index: number) => {
    const sceneFrame = frame - FRAMES.scene2.start;
    const startFrame = 15 + index * ANIMATION.checklistStagger;
    return interpolate(sceneFrame, [startFrame, startFrame + 15], [30, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

  // Scene 3 checklist (relative to scene 3 start)
  const getScene3ChecklistOpacity = (index: number) => {
    const sceneFrame = frame - FRAMES.scene3.start;
    const startFrame = 10 + index * ANIMATION.checklistStagger;
    return interpolate(sceneFrame, [startFrame, startFrame + 15], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  const getScene3ChecklistY = (index: number) => {
    const sceneFrame = frame - FRAMES.scene3.start;
    const startFrame = 10 + index * ANIMATION.checklistStagger;
    return interpolate(sceneFrame, [startFrame, startFrame + 15], [30, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

  // =====================
  // END CARD TAGLINE
  // =====================
  const scene4Frame = Math.max(0, frame - FRAMES.scene4.start);
  const taglineVisibleChars = Math.floor(scene4Frame * END_CARD.charsPerFrame);
  const taglineDisplayText = END_CARD.tagline.slice(
    0,
    Math.min(taglineVisibleChars, END_CARD.tagline.length)
  );

  // =====================
  // ELEMENT OPACITIES
  // =====================

  // Watermark opacity
  let watermarkOpacity = 0;
  if (isScene1) {
    watermarkOpacity = interpolate(
      frame,
      [FRAMES.scene1.watermarkFadeIn.start, FRAMES.scene1.watermarkFadeIn.end],
      [0, 1],
      { extrapolateRight: "clamp" }
    );
  } else if (isTransition1) {
    watermarkOpacity = t1FadeOut;
  } else if (isScene2 || isTransition2) {
    watermarkOpacity = isTransition2 ? t2FadeOut : 1;
  } else if (isScene3 || isTransition3) {
    watermarkOpacity = isTransition3 ? t3FadeOut : 1;
  }

  // CTA opacity - stays through transitions 1 and 2, fades in transition 3
  let ctaOpacity = 0;
  if (isScene1) {
    ctaOpacity = interpolate(
      frame,
      [FRAMES.scene1.ctaFadeIn.start, FRAMES.scene1.ctaFadeIn.end],
      [0, 1],
      { extrapolateRight: "clamp" }
    );
  } else if (isTransition1 || isScene2 || isTransition2 || isScene3) {
    ctaOpacity = 1;
  } else if (isTransition3) {
    ctaOpacity = t3FadeOut;
  }

  // Footer opacity
  let footerOpacity = 0;
  let footerY = 20;
  if (isScene1) {
    footerOpacity = interpolate(
      frame,
      [FRAMES.scene1.footerFadeIn.start, FRAMES.scene1.footerFadeIn.end],
      [0, 1],
      { extrapolateRight: "clamp" }
    );
    footerY = interpolate(
      frame,
      [FRAMES.scene1.footerFadeIn.start, FRAMES.scene1.footerFadeIn.end],
      [20, 0],
      { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
    );
  } else if (isTransition1) {
    footerOpacity = t1FadeOut;
    footerY = 0;
  } else if (isScene2 || isTransition2) {
    footerOpacity = isTransition2 ? t2FadeOut : 1;
    footerY = 0;
  } else if (isScene3 || isTransition3) {
    footerOpacity = isTransition3 ? t3FadeOut : 1;
    footerY = 0;
  }

  // Cards opacity and entrance
  let cardsOpacity = 0;
  if (isScene1) {
    cardsOpacity = interpolate(
      frame,
      [FRAMES.scene1.cardsEntrance.start, FRAMES.scene1.cardsEntrance.end],
      [0, 1],
      { extrapolateRight: "clamp" }
    );
  } else if (isTransition1) {
    // Fade out then back in
    if (frame < FRAMES.transition1.fadeIn.start) {
      cardsOpacity = t1FadeOut;
    } else {
      cardsOpacity = t1FadeIn;
    }
  } else if (isScene2 || isTransition2) {
    cardsOpacity = isTransition2 ? t2FadeOut : 1;
  } else if (isScene3 || isTransition3) {
    cardsOpacity = isTransition3 ? t3FadeOut : 1;
  }

  // Phone opacity
  let phoneOpacity = 0;
  let phoneX = -400;
  if (isTransition1) {
    phoneOpacity = frame >= FRAMES.transition1.phoneEntrance.start ? t1FadeIn : 0;
    phoneX = t1PhoneX;
  } else if (isScene2) {
    phoneOpacity = 1;
    phoneX = 80;  // More to the left to match reference
  } else if (isTransition2) {
    phoneOpacity = t2PhoneOpacity;
    phoneX = t2PhoneX;
  }

  // Background gradient for end card
  const showGradient = isTransition3 || isScene4;
  const gradientOpacity = isScene4 ? 1 : t3GradientOpacity;

  // End card elements
  const showEndCard = isTransition3 || isScene4;
  const endCardOpacity = isScene4 ? 1 : t3LogoOpacity;

  return (
    <AbsoluteFill
      style={{
        fontFamily,
      }}
    >
      {/* Blue background */}
      <AbsoluteFill
        style={{
          background: COLORS.background,
        }}
      />

      {/* Gradient background for end card */}
      {showGradient && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(180deg, ${COLORS.backgroundDark} 0%, ${COLORS.background} 50%, ${COLORS.backgroundLight} 100%)`,
            opacity: gradientOpacity,
          }}
        />
      )}

      {/* ============= SCENE 1 & TRANSITIONS ============= */}
      {!isScene4 && (
        <>
          {/* Watermark */}
          <Watermark opacity={watermarkOpacity} />

          {/* eSIM Cards - using LAYOUT positions scaled from 640x360 */}
          <ESIMCard
            variant="back"
            x={isScene2 || isTransition2 ? LAYOUT.backCard.x - 30 : LAYOUT.backCard.x}
            y={(isScene2 || isTransition2 ? LAYOUT.backCard.y + 150 : isScene3 || isTransition3 ? LAYOUT.backCard.y + 90 : LAYOUT.backCard.y) + cardY}
            rotation={-25 + cardRotation}
            opacity={cardsOpacity}
          />
          <ESIMCard
            variant="front"
            x={isScene2 || isTransition2 ? LAYOUT.frontCard.x - 30 : LAYOUT.frontCard.x}
            y={(isScene2 || isTransition2 ? LAYOUT.frontCard.y + 90 : isScene3 || isTransition3 ? LAYOUT.frontCard.y + 30 : LAYOUT.frontCard.y) + cardY * 0.8}
            rotation={12 + cardRotation * 0.7}
            opacity={cardsOpacity}
          />

          {/* Phone Mockup (Scene 2 only) */}
          {(isTransition1 || isScene2 || isTransition2) && (
            <PhoneMockup
              x={phoneX}
              y={200 + phoneFloat}
              rotation={-5}
              opacity={phoneOpacity}
            />
          )}

          {/* Search Bar (Scene 2 only) - positioned below checklist on white panel */}
          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start)) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.checklist.x,
                top: 600,  // Below checklist
                opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1,
              }}
            >
              <SearchBar opacity={1} />
            </div>
          )}

          {/* Headlines */}
          {/* Scene 1 Headline - white text on blue, positioned using LAYOUT */}
          {(isScene1 || isTransition1) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 700,
                textAlign: "left",
                opacity: 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 66,  // Adjusted to match reference
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                {visibleHeadline1}
                {isScene1 && frame < FRAMES.scene1.headlineType.end && (
                  <span style={{ opacity: frame % 30 < 15 ? 1 : 0, marginLeft: 2 }}>|</span>
                )}
              </h1>
            </div>
          )}

          {/* Scene 2 Headline - white text on blue */}
          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start + 9)) && !isTransition2 && !isScene3 && !isTransition3 && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 600,
                textAlign: "left",
                opacity: isTransition1 ? t1FadeIn : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 54,
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                {HEADLINES.scene2}
              </h1>
            </div>
          )}

          {/* Scene 2 Headline during T2 - fades out */}
          {isTransition2 && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 600,
                textAlign: "left",
                opacity: t2FadeOut,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 54,
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                {HEADLINES.scene2}
              </h1>
            </div>
          )}

          {/* Scene 3 Headline */}
          {(isScene3 || isTransition3 || (isTransition2 && frame >= FRAMES.transition2.fadeIn.start + 6)) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 700,
                textAlign: "left",
                opacity: isTransition2 ? t2FadeIn : isTransition3 ? t3FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 48,
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                {HEADLINES.scene3}
              </h1>
            </div>
          )}

          {/* Checklists */}
          {/* Scene 1 Checklist - positioned using LAYOUT */}
          {(isScene1 || isTransition1) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.checklist.x,
                top: LAYOUT.checklist.y,
              }}
            >
              {CHECKLIST.scene1.map((item, index) => {
                // Staggered fade out during T1
                const checklistT1Opacity = isTransition1
                  ? interpolate(
                      frame,
                      [249 + index * 3, 255 + index * 3],
                      [1, 0],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    )
                  : 1;
                return (
                  <ChecklistItem
                    key={index}
                    text={item}
                    opacity={getScene1ChecklistOpacity(index) * checklistT1Opacity}
                    y={getScene1ChecklistY(index)}
                  />
                );
              })}
            </div>
          )}

          {/* Scene 2 Checklist - white text on blue */}
          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start + 12)) && !isTransition3 && !isScene3 && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.checklist.x,
                top: LAYOUT.checklist.y,
                opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1,
              }}
            >
              {CHECKLIST.scene2.map((item, index) => (
                <ChecklistItem
                  key={index}
                  text={item}
                  opacity={getScene2ChecklistOpacity(index)}
                  y={getScene2ChecklistY(index)}
                />
              ))}
            </div>
          )}

          {/* Scene 3 Checklist */}
          {(isScene3 || isTransition3 || (isTransition2 && frame >= FRAMES.transition2.fadeIn.start + 9)) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.checklist.x,
                top: LAYOUT.checklist.y,
                opacity: isTransition2 ? t2FadeIn : isTransition3 ? t3FadeOut : 1,
              }}
            >
              {CHECKLIST.scene3.map((item, index) => (
                <ChecklistItem
                  key={index}
                  text={item}
                  opacity={getScene3ChecklistOpacity(index)}
                  y={getScene3ChecklistY(index)}
                />
              ))}
            </div>
          )}

          {/* CTA Button */}
          <CTAButton opacity={ctaOpacity} />

          {/* Footer */}
          <Footer opacity={footerOpacity} y={footerY} />
        </>
      )}

      {/* ============= SCENE 4: END CARD ============= */}
      {showEndCard && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: endCardOpacity,
          }}
        >
          {/* Logo */}
          <Img
            src={staticFile("theesim-logo-white.svg")}
            style={{
              width: 300,
              height: "auto",
              marginBottom: 40,
            }}
          />

          {/* Tagline - letter by letter */}
          <div
            style={{
              color: COLORS.white,
              fontSize: 32,
              fontWeight: 500,
              fontFamily: "Nunito, sans-serif",
              letterSpacing: 1,
              minHeight: 40,
            }}
          >
            {taglineDisplayText}
            {taglineDisplayText.length < END_CARD.tagline.length && (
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
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
