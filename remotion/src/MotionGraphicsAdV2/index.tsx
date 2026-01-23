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
import { loadFont } from "@remotion/google-fonts/Syne";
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

// Load Syne - distinctive geometric display font
const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const MotionGraphicsAdV2: React.FC = () => {
  const frame = useCurrentFrame();

  // Determine current scene
  const isScene1 = frame < FRAMES.transition1.start;
  const isTransition1 = frame >= FRAMES.transition1.start && frame < FRAMES.scene2.start;
  const isScene2 = frame >= FRAMES.scene2.start && frame < FRAMES.transition2.start;
  const isTransition2 = frame >= FRAMES.transition2.start && frame < FRAMES.scene3.start;
  const isScene3 = frame >= FRAMES.scene3.start && frame < FRAMES.transition3.start;
  const isTransition3 = frame >= FRAMES.transition3.start && frame < FRAMES.scene4.start;
  const isScene4 = frame >= FRAMES.scene4.start;

  // TRANSITION 1 (243-291)
  const t1FadeOut = interpolate(
    frame,
    [FRAMES.transition1.fadeOut.start, FRAMES.transition1.fadeOut.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t1FadeIn = interpolate(
    frame,
    [FRAMES.transition1.fadeIn.start, FRAMES.transition1.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // TRANSITION 2 (486-531)
  const t2FadeOut = interpolate(
    frame,
    [FRAMES.transition2.fadeOut.start, FRAMES.transition2.headlineFade.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t2PhoneOpacity = interpolate(
    frame,
    [FRAMES.transition2.phoneFade.start, FRAMES.transition2.phoneFade.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t2FadeIn = interpolate(
    frame,
    [FRAMES.transition2.fadeIn.start, FRAMES.transition2.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Card positions
  const scene1BackCard = { x: LAYOUT.backCard.x, y: LAYOUT.backCard.y, rotation: -20 };
  const scene1FrontCard = { x: LAYOUT.frontCard.x, y: LAYOUT.frontCard.y, rotation: 8 };
  const scene2BackCard = { x: -80, y: 180, rotation: -30 };
  const scene2FrontCard = { x: 40, y: 380, rotation: -15 };
  const scene3BackCard = { x: LAYOUT.backCard.x, y: LAYOUT.backCard.y + 40, rotation: -20 };
  const scene3FrontCard = { x: LAYOUT.frontCard.x, y: LAYOUT.frontCard.y, rotation: 8 };

  const t1CardProgress = interpolate(
    frame,
    [FRAMES.transition1.fadeIn.start, FRAMES.transition1.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  const t2CardProgress = interpolate(
    frame,
    [FRAMES.transition2.fadeIn.start, FRAMES.transition2.fadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );

  // TRANSITION 3 (696-720)
  const t3FadeOut = interpolate(
    frame,
    [FRAMES.transition3.fadeOut.start, FRAMES.transition3.headlineFade.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t3GradientOpacity = interpolate(
    frame,
    [FRAMES.transition3.headlineFade.end, FRAMES.transition3.logoFadeIn.start],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const t3LogoOpacity = interpolate(
    frame,
    [FRAMES.transition3.logoFadeIn.start, FRAMES.transition3.logoFadeIn.end],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Subtle float animations
  const cardY = Math.sin(frame * ANIMATION.cardFloat.yFrequency) * ANIMATION.cardFloat.yAmplitude;
  const cardRotation = Math.sin(frame * ANIMATION.cardFloat.rotationFrequency) * ANIMATION.cardFloat.rotationAmplitude;
  const phoneFloat = Math.sin(frame * ANIMATION.phoneFloat.frequency) * ANIMATION.phoneFloat.amplitude;

  // Headline typing
  const headline1Text = HEADLINES.scene1;
  const headline1Progress = interpolate(
    frame,
    [FRAMES.scene1.headlineType.start, FRAMES.scene1.headlineType.end],
    [0, headline1Text.length],
    { extrapolateRight: "clamp" }
  );
  const visibleHeadline1 = headline1Text.slice(0, Math.floor(headline1Progress));

  // Checklist animations
  const getScene1ChecklistOpacity = (index: number) => {
    const startFrame = 60 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [0, 1], { extrapolateRight: "clamp" });
  };

  const getScene1ChecklistY = (index: number) => {
    const startFrame = 60 + index * ANIMATION.checklistStagger;
    return interpolate(frame, [startFrame, startFrame + 15], [20, 0], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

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
    return interpolate(sceneFrame, [startFrame, startFrame + 15], [20, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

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
    return interpolate(sceneFrame, [startFrame, startFrame + 15], [20, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  };

  // End card tagline
  const scene4Frame = Math.max(0, frame - FRAMES.scene4.start);
  const taglineVisibleChars = Math.floor(scene4Frame * END_CARD.charsPerFrame);
  const taglineDisplayText = END_CARD.tagline.slice(0, Math.min(taglineVisibleChars, END_CARD.tagline.length));

  // Element opacities
  let watermarkOpacity = 0;
  if (isScene1) {
    watermarkOpacity = interpolate(frame, [FRAMES.scene1.watermarkFadeIn.start, FRAMES.scene1.watermarkFadeIn.end], [0, 1], { extrapolateRight: "clamp" });
  } else if (isTransition1) {
    watermarkOpacity = t1FadeOut;
  } else if (isScene2 || isTransition2) {
    watermarkOpacity = isTransition2 ? t2FadeOut : 1;
  } else if (isScene3 || isTransition3) {
    watermarkOpacity = isTransition3 ? t3FadeOut : 1;
  }

  let ctaOpacity = 0;
  if (isScene1) {
    ctaOpacity = interpolate(frame, [FRAMES.scene1.ctaFadeIn.start, FRAMES.scene1.ctaFadeIn.end], [0, 1], { extrapolateRight: "clamp" });
  } else if (isTransition1 || isScene2 || isTransition2 || isScene3) {
    ctaOpacity = 1;
  } else if (isTransition3) {
    ctaOpacity = t3FadeOut;
  }

  let footerOpacity = 0;
  let footerY = 20;
  if (isScene1) {
    footerOpacity = interpolate(frame, [FRAMES.scene1.footerFadeIn.start, FRAMES.scene1.footerFadeIn.end], [0, 1], { extrapolateRight: "clamp" });
    footerY = interpolate(frame, [FRAMES.scene1.footerFadeIn.start, FRAMES.scene1.footerFadeIn.end], [20, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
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

  let cardsOpacity = 0;
  if (isScene1) {
    cardsOpacity = interpolate(frame, [FRAMES.scene1.cardsEntrance.start, FRAMES.scene1.cardsEntrance.end], [0, 1], { extrapolateRight: "clamp" });
  } else if (isTransition1) {
    cardsOpacity = t1FadeOut;
  } else if (isScene2) {
    cardsOpacity = 0;
  } else if (isTransition2) {
    cardsOpacity = t2FadeIn;
  } else if (isScene3 || isTransition3) {
    cardsOpacity = isTransition3 ? t3FadeOut : 1;
  }

  let phoneOpacity = 0;
  let phoneX = -400;
  if (isTransition1) {
    phoneOpacity = frame >= FRAMES.transition1.phoneEntrance.start ? t1FadeIn : 0;
    phoneX = interpolate(frame, [FRAMES.transition1.phoneEntrance.start, FRAMES.transition1.phoneEntrance.end], [-400, LAYOUT.phone.x], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  } else if (isScene2) {
    phoneOpacity = 1;
    phoneX = LAYOUT.phone.x;
  } else if (isTransition2) {
    phoneOpacity = t2PhoneOpacity;
    phoneX = interpolate(frame, [FRAMES.transition2.phoneFade.start, FRAMES.transition2.phoneFade.end], [LAYOUT.phone.x, -50], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }

  // Card positions
  let backCardX = scene1BackCard.x;
  let backCardY = scene1BackCard.y;
  let backCardRotation = scene1BackCard.rotation;
  let frontCardX = scene1FrontCard.x;
  let frontCardY = scene1FrontCard.y;
  let frontCardRotation = scene1FrontCard.rotation;

  if (isScene1) {
    // Default
  } else if (isTransition1) {
    backCardX = interpolate(t1CardProgress, [0, 1], [scene1BackCard.x, scene2BackCard.x]);
    backCardY = interpolate(t1CardProgress, [0, 1], [scene1BackCard.y, scene2BackCard.y]);
    backCardRotation = interpolate(t1CardProgress, [0, 1], [scene1BackCard.rotation, scene2BackCard.rotation]);
    frontCardX = interpolate(t1CardProgress, [0, 1], [scene1FrontCard.x, scene2FrontCard.x]);
    frontCardY = interpolate(t1CardProgress, [0, 1], [scene1FrontCard.y, scene2FrontCard.y]);
    frontCardRotation = interpolate(t1CardProgress, [0, 1], [scene1FrontCard.rotation, scene2FrontCard.rotation]);
  } else if (isScene2) {
    backCardX = scene2BackCard.x;
    backCardY = scene2BackCard.y;
    backCardRotation = scene2BackCard.rotation;
    frontCardX = scene2FrontCard.x;
    frontCardY = scene2FrontCard.y;
    frontCardRotation = scene2FrontCard.rotation;
  } else if (isTransition2) {
    backCardX = interpolate(t2CardProgress, [0, 1], [scene2BackCard.x, scene3BackCard.x]);
    backCardY = interpolate(t2CardProgress, [0, 1], [scene2BackCard.y, scene3BackCard.y]);
    backCardRotation = interpolate(t2CardProgress, [0, 1], [scene2BackCard.rotation, scene3BackCard.rotation]);
    frontCardX = interpolate(t2CardProgress, [0, 1], [scene2FrontCard.x, scene3FrontCard.x]);
    frontCardY = interpolate(t2CardProgress, [0, 1], [scene2FrontCard.y, scene3FrontCard.y]);
    frontCardRotation = interpolate(t2CardProgress, [0, 1], [scene2FrontCard.rotation, scene3FrontCard.rotation]);
  } else if (isScene3 || isTransition3) {
    backCardX = scene3BackCard.x;
    backCardY = scene3BackCard.y;
    backCardRotation = scene3BackCard.rotation;
    frontCardX = scene3FrontCard.x;
    frontCardY = scene3FrontCard.y;
    frontCardRotation = scene3FrontCard.rotation;
  }

  const showGradient = isTransition3 || isScene4;
  const gradientOpacity = isScene4 ? 1 : t3GradientOpacity;
  const showEndCard = isTransition3 || isScene4;
  const endCardOpacity = isScene4 ? 1 : t3LogoOpacity;

  return (
    <AbsoluteFill style={{ fontFamily }}>
      {/* Voiceover Audio */}
      <Audio src={staticFile("theesim_voiceover.mp3")} />

      {/* Clean off-white background */}
      <AbsoluteFill style={{ background: COLORS.background }} />

      {/* End card: bold blue background */}
      {showGradient && (
        <AbsoluteFill
          style={{
            background: COLORS.accent,
            opacity: gradientOpacity,
          }}
        />
      )}

      {/* Main content */}
      {!isScene4 && (
        <>
          <Watermark opacity={watermarkOpacity} />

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

          {(isTransition1 || isScene2 || isTransition2) && (
            <PhoneMockup
              x={phoneX}
              y={LAYOUT.phone.y + phoneFloat}
              rotation={0}
              opacity={phoneOpacity}
            />
          )}

          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start)) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.searchBar.x,
                top: LAYOUT.searchBar.y,
                opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1,
              }}
            >
              <SearchBar opacity={1} />
            </div>
          )}

          {/* Scene 1 Headline */}
          {(isScene1 || isTransition1) && (
            <div
              style={{
                position: "absolute",
                left: LAYOUT.headline.x,
                top: LAYOUT.headline.y,
                width: 800,
                textAlign: "left",
                opacity: isTransition1 ? t1FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.text,
                  fontSize: 64,
                  fontWeight: 700,
                  fontFamily,
                  lineHeight: 1.1,
                  margin: 0,
                  whiteSpace: "pre-wrap",
                }}
              >
                {visibleHeadline1}
                {isScene1 && frame < FRAMES.scene1.headlineType.end && (
                  <span style={{ opacity: frame % 30 < 15 ? 1 : 0.2, color: COLORS.accent }}>|</span>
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
                width: 800,
                textAlign: "left",
                opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.text,
                  fontSize: 64,
                  fontWeight: 700,
                  fontFamily,
                  lineHeight: 1.1,
                  margin: 0,
                  whiteSpace: "pre-wrap",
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
                width: 800,
                textAlign: "left",
                opacity: isTransition2 ? t2FadeIn : isTransition3 ? t3FadeOut : 1,
              }}
            >
              <h1
                style={{
                  color: COLORS.text,
                  fontSize: 64,
                  fontWeight: 700,
                  fontFamily,
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                {HEADLINES.scene3}
              </h1>
            </div>
          )}

          {/* Checklists */}
          {(isScene1 || isTransition1) && (
            <div style={{ position: "absolute", left: LAYOUT.checklist.x, top: LAYOUT.checklist.y, opacity: isTransition1 ? t1FadeOut : 1 }}>
              {CHECKLIST.scene1.map((item, index) => (
                <ChecklistItem key={index} text={item} opacity={getScene1ChecklistOpacity(index)} y={getScene1ChecklistY(index)} />
              ))}
            </div>
          )}

          {(isScene2 || (isTransition1 && frame >= FRAMES.transition1.fadeIn.start)) && !isScene3 && !isTransition3 && (
            <div style={{ position: "absolute", left: LAYOUT.checklist.x, top: LAYOUT.checklist.y, opacity: isTransition1 ? t1FadeIn : isTransition2 ? t2FadeOut : 1 }}>
              {CHECKLIST.scene2.map((item, index) => (
                <ChecklistItem key={index} text={item} opacity={getScene2ChecklistOpacity(index)} y={getScene2ChecklistY(index)} />
              ))}
            </div>
          )}

          {(isScene3 || isTransition3 || (isTransition2 && frame >= FRAMES.transition2.fadeIn.start)) && (
            <div style={{ position: "absolute", left: LAYOUT.checklist.x, top: LAYOUT.checklist.y, opacity: isTransition2 ? t2FadeIn : isTransition3 ? t3FadeOut : 1 }}>
              {CHECKLIST.scene3.map((item, index) => (
                <ChecklistItem key={index} text={item} opacity={getScene3ChecklistOpacity(index)} y={getScene3ChecklistY(index)} />
              ))}
            </div>
          )}

          <Footer opacity={footerOpacity} y={footerY} ctaOpacity={ctaOpacity} />
        </>
      )}

      {/* END CARD */}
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
          <Img
            src={staticFile("theesim-logo-white.svg")}
            style={{
              width: 500,
              height: "auto",
              marginBottom: 48,
            }}
          />
          <div
            style={{
              color: COLORS.white,
              fontSize: 56,
              fontWeight: 500,
              fontFamily,
              letterSpacing: "-0.02em",
              minHeight: 70,
            }}
          >
            {taglineDisplayText}
            {taglineDisplayText.length < END_CARD.tagline.length && (
              <span style={{ opacity: frame % 20 < 10 ? 1 : 0.3, marginLeft: 2 }}>|</span>
            )}
          </div>
        </AbsoluteFill>
      )}

    </AbsoluteFill>
  );
};
