import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
  AbsoluteFill,
  Img,
  staticFile,
  Audio,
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

  // Phone entrance from LEFT - positioned more center to show cards behind
  const t1PhoneX = interpolate(
    frame,
    [FRAMES.transition1.phoneEntrance.start, FRAMES.transition1.phoneEntrance.end],
    [-400, 320],  // Phone positioned center-left, cards visible on left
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
    [320, -50],  // Start from Scene 2 position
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
  // CARD POSITION INTERPOLATIONS
  // Smooth transitions between scenes
  // =====================

  // Scene positions - adjusted for larger cards
  const scene1BackCard = { x: LAYOUT.backCard.x, y: LAYOUT.backCard.y, rotation: -25 };
  const scene1FrontCard = { x: LAYOUT.frontCard.x, y: LAYOUT.frontCard.y, rotation: 12 };
  const scene2BackCard = { x: -100, y: 160, rotation: -35 };
  const scene2FrontCard = { x: 30, y: 360, rotation: -20 };
  const scene3BackCard = { x: LAYOUT.backCard.x, y: LAYOUT.backCard.y + 60, rotation: -25 };
  const scene3FrontCard = { x: LAYOUT.frontCard.x, y: LAYOUT.frontCard.y, rotation: 12 };

  // Interpolate card positions during T1 (Scene 1 -> Scene 2)
  const t1CardProgress = interpolate(
    frame,
    [FRAMES.transition1.fadeIn.start, FRAMES.transition1.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  // Interpolate card positions during T2 (Scene 2 -> Scene 3)
  const t2CardProgress = interpolate(
    frame,
    [FRAMES.transition2.fadeIn.start, FRAMES.transition2.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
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
  // Cards are hidden during Scene 2 (phone mockup scene) - only phone visible
  let cardsOpacity = 0;
  if (isScene1) {
    cardsOpacity = interpolate(
      frame,
      [FRAMES.scene1.cardsEntrance.start, FRAMES.scene1.cardsEntrance.end],
      [0, 1],
      { extrapolateRight: "clamp" }
    );
  } else if (isTransition1) {
    // Fade out cards completely during transition to Scene 2
    cardsOpacity = t1FadeOut;
  } else if (isScene2) {
    // No cards in Scene 2 - only phone is visible
    cardsOpacity = 0;
  } else if (isTransition2) {
    // Fade cards back in for Scene 3
    cardsOpacity = t2FadeIn;
  } else if (isScene3 || isTransition3) {
    cardsOpacity = isTransition3 ? t3FadeOut : 1;
  }

  // Phone opacity
  let phoneOpacity = 0;
  let phoneX = -400;
  if (isTransition1) {
    phoneOpacity = frame >= FRAMES.transition1.phoneEntrance.start ? t1FadeIn : 0;
    phoneX = interpolate(
      frame,
      [FRAMES.transition1.phoneEntrance.start, FRAMES.transition1.phoneEntrance.end],
      [-400, 180],  // Phone centered on left side
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );
  } else if (isScene2) {
    phoneOpacity = 1;
    phoneX = 180;  // Centered on left side, no cards behind
  } else if (isTransition2) {
    phoneOpacity = t2PhoneOpacity;
    phoneX = interpolate(
      frame,
      [FRAMES.transition2.phoneFade.start, FRAMES.transition2.phoneFade.end],
      [180, -50],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  // Calculate interpolated card positions
  let backCardX = scene1BackCard.x;
  let backCardY = scene1BackCard.y;
  let backCardRotation = scene1BackCard.rotation;
  let frontCardX = scene1FrontCard.x;
  let frontCardY = scene1FrontCard.y;
  let frontCardRotation = scene1FrontCard.rotation;

  if (isScene1) {
    // Scene 1: Default positions
    backCardX = scene1BackCard.x;
    backCardY = scene1BackCard.y;
    backCardRotation = scene1BackCard.rotation;
    frontCardX = scene1FrontCard.x;
    frontCardY = scene1FrontCard.y;
    frontCardRotation = scene1FrontCard.rotation;
  } else if (isTransition1) {
    // T1: Interpolate from Scene 1 to Scene 2
    backCardX = interpolate(t1CardProgress, [0, 1], [scene1BackCard.x, scene2BackCard.x]);
    backCardY = interpolate(t1CardProgress, [0, 1], [scene1BackCard.y, scene2BackCard.y]);
    backCardRotation = interpolate(t1CardProgress, [0, 1], [scene1BackCard.rotation, scene2BackCard.rotation]);
    frontCardX = interpolate(t1CardProgress, [0, 1], [scene1FrontCard.x, scene2FrontCard.x]);
    frontCardY = interpolate(t1CardProgress, [0, 1], [scene1FrontCard.y, scene2FrontCard.y]);
    frontCardRotation = interpolate(t1CardProgress, [0, 1], [scene1FrontCard.rotation, scene2FrontCard.rotation]);
  } else if (isScene2) {
    // Scene 2: Behind phone positions
    backCardX = scene2BackCard.x;
    backCardY = scene2BackCard.y;
    backCardRotation = scene2BackCard.rotation;
    frontCardX = scene2FrontCard.x;
    frontCardY = scene2FrontCard.y;
    frontCardRotation = scene2FrontCard.rotation;
  } else if (isTransition2) {
    // T2: Interpolate from Scene 2 to Scene 3
    backCardX = interpolate(t2CardProgress, [0, 1], [scene2BackCard.x, scene3BackCard.x]);
    backCardY = interpolate(t2CardProgress, [0, 1], [scene2BackCard.y, scene3BackCard.y]);
    backCardRotation = interpolate(t2CardProgress, [0, 1], [scene2BackCard.rotation, scene3BackCard.rotation]);
    frontCardX = interpolate(t2CardProgress, [0, 1], [scene2FrontCard.x, scene3FrontCard.x]);
    frontCardY = interpolate(t2CardProgress, [0, 1], [scene2FrontCard.y, scene3FrontCard.y]);
    frontCardRotation = interpolate(t2CardProgress, [0, 1], [scene2FrontCard.rotation, scene3FrontCard.rotation]);
  } else if (isScene3 || isTransition3) {
    // Scene 3: Final positions
    backCardX = scene3BackCard.x;
    backCardY = scene3BackCard.y;
    backCardRotation = scene3BackCard.rotation;
    frontCardX = scene3FrontCard.x;
    frontCardY = scene3FrontCard.y;
    frontCardRotation = scene3FrontCard.rotation;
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
      {/* Voiceover Audio */}
      <Audio src={staticFile("theesim_voiceover.mp3")} />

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

          {/* eSIM Cards - smooth position interpolation between scenes */}
          <ESIMCard
            variant="back"
            x={backCardX}
            y={backCardY + cardY}
            rotation={backCardRotation + cardRotation}
            opacity={cardsOpacity}
          />
          <ESIMCard
            variant="front"
            x={frontCardX}
            y={frontCardY + cardY * 0.8}
            rotation={frontCardRotation + cardRotation * 0.7}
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

          {/* Search Bar (Scene 2 only) - positioned below checklist */}
          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start)) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.checklist.x,
                top: 680,  // Below checklist (adjusted for larger items)
                opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1,
              }}
            >
              <SearchBar opacity={1} />
            </div>
          )}

          {/* Headlines - consistent styling for all scenes */}
          {/* Scene 1 Headline */}
          {(isScene1 || isTransition1) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 750,
                textAlign: "left",
                opacity: isTransition1 ? t1FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 72,
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.2,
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

          {/* Scene 2 Headline */}
          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start)) && !isScene3 && !isTransition3 && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 750,
                textAlign: "left",
                opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 72,
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.2,
                  margin: 0,
                }}
              >
                {HEADLINES.scene2}
              </h1>
            </div>
          )}

          {/* Scene 3 Headline */}
          {(isScene3 || isTransition3 || (isTransition2 && frame >= FRAMES.transition2.fadeIn.start)) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 750,
                textAlign: "left",
                opacity: isTransition2 ? t2FadeIn : isTransition3 ? t3FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.white,
                  fontSize: 72,
                  fontWeight: 800,
                  fontFamily: "Nunito, sans-serif",
                  lineHeight: 1.2,
                  margin: 0,
                }}
              >
                {HEADLINES.scene3}
              </h1>
            </div>
          )}

          {/* Checklists - consistent positioning for all scenes */}
          {/* Scene 1 Checklist */}
          {(isScene1 || isTransition1) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.checklist.x,
                top: LAYOUT.checklist.y,
                opacity: isTransition1 ? t1FadeOut : 1,
              }}
            >
              {CHECKLIST.scene1.map((item, index) => (
                <ChecklistItem
                  key={index}
                  text={item}
                  opacity={getScene1ChecklistOpacity(index)}
                  y={getScene1ChecklistY(index)}
                />
              ))}
            </div>
          )}

          {/* Scene 2 Checklist */}
          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start)) && !isScene3 && !isTransition3 && (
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
          {(isScene3 || isTransition3 || (isTransition2 && frame >= FRAMES.transition2.fadeIn.start)) && (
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

          {/* Footer with CTA Button */}
          <Footer opacity={footerOpacity} y={footerY} ctaOpacity={ctaOpacity} />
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
          {/* Logo - 4x bigger */}
          <Img
            src={staticFile("theesim-logo-white.svg")}
            style={{
              width: 600,
              height: "auto",
              marginBottom: 60,
            }}
          />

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
