// TheeSIM Motion Graphics Ad V2 - Clean Light Modern Design
// Crisp white, bold typography, sharp geometry, high contrast

export const COLORS = {
  // Core - clean whites
  background: "#FAFAFA",
  surface: "#FFFFFF",

  // Typography - high contrast
  text: "#0A0A0A",
  textMuted: "#525252",

  // Accent - brand blue, used sparingly
  accent: "#2563EB",
  accentLight: "#DBEAFE",

  // UI
  border: "#E5E5E5",
  gold: "#F59E0B",
  goldDark: "#B45309",
  silver: "#D4D4D4",

  // Functional
  checkmark: "#16A34A",
  white: "#FFFFFF",

  // End card uses accent as background
  backgroundDark: "#1E40AF",
  backgroundLight: "#3B82F6",
};

// Video Configuration
export const VIDEO_CONFIG = {
  fps: 30,
  durationInFrames: 994,
  width: 1920,
  height: 1080,
};

// Scene Frame Timings
export const FRAMES = {
  scene1: {
    start: 0,
    end: 243,
    watermarkFadeIn: { start: 0, end: 15 },
    cardsEntrance: { start: 0, end: 20 },
    headlineType: { start: 0, end: 75 },
    checklistItem1: { start: 45, end: 60 },
    checklistItem2: { start: 60, end: 75 },
    checklistItem3: { start: 75, end: 90 },
    ctaFadeIn: { start: 90, end: 105 },
    footerFadeIn: { start: 105, end: 120 },
  },

  transition1: {
    start: 243,
    end: 291,
    fadeOut: { start: 243, end: 258 },
    cleanSlate: { start: 258, end: 270 },
    phoneEntrance: { start: 273, end: 291 },
    fadeIn: { start: 276, end: 291 },
  },

  scene2: {
    start: 291,
    end: 486,
  },

  transition2: {
    start: 486,
    end: 531,
    fadeOut: { start: 486, end: 510 },
    phoneFade: { start: 489, end: 495 },
    headlineFade: { start: 507, end: 510 },
    blankPage: { start: 510, end: 516 },
    fadeIn: { start: 516, end: 531 },
  },

  scene3: {
    start: 531,
    end: 696,
  },

  transition3: {
    start: 696,
    end: 720,
    fadeOut: { start: 696, end: 705 },
    headlineFade: { start: 702, end: 705 },
    blankGradient: { start: 705, end: 708 },
    logoFadeIn: { start: 708, end: 714 },
  },

  scene4: {
    start: 720,
    end: 994,
    taglineStart: 714,
  },
};

// Checklist - punchy, conversion copy
export const CHECKLIST = {
  scene1: [
    "Unlimited data in 200+ countries",
    "Instant activation — no SIM needed",
    "Save up to 90% on roaming",
  ],
  scene2: [
    "5G & LTE speeds worldwide",
    "One plan, multiple countries",
    "Zero queues. Zero stress.",
  ],
  scene3: [
    "Premium coverage, half the price",
    "Set up in under 60 seconds",
    "Trusted by 500K+ travelers",
  ],
};

// Headlines - clean, direct
export const HEADLINES = {
  scene1: "Traveling abroad?\nGet unlimited data instantly.",
  scene2: "Your eSIM.\nSeamlessly connected.",
  scene3: "Why travelers choose TheeSIM",
};

// End card
export const END_CARD = {
  tagline: "The world is waiting.",
  charsPerFrame: 0.6,
};

// Animation - subtle, refined
export const ANIMATION = {
  cardFloat: {
    yAmplitude: 10,
    yFrequency: 0.035,
    rotationAmplitude: 2,
    rotationFrequency: 0.02,
  },
  phoneFloat: {
    amplitude: 5,
    frequency: 0.03,
  },
  checklistStagger: 15,
};

// Dimensions
export const DIMENSIONS = {
  esimCard: {
    width: 480,
    height: 300,
  },
  phone: {
    width: 320,
    height: 660,
  },
};

// Layout
export const LAYOUT = {
  watermark: { x: 60, y: 50 },
  backCard: { x: 40, y: 180 },
  frontCard: { x: 140, y: 360 },
  headline: { x: 700, y: 140 },
  checklist: { x: 700, y: 440 },
  cta: { x: 60, y: 880 },
  footer: { height: 0 },
  phone: { x: 100, y: 140 },
  searchBar: { x: 700, y: 680 },
};

