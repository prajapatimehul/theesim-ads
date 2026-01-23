// TheeSIM Motion Graphics Ad - Constants
// Based on 100% Frame-Accurate Recreation spec

export const COLORS = {
  background: "#2563EB",       // Solid blue (scenes 1-3)
  backgroundDark: "#1D4ED8",   // Gradient top (end card)
  backgroundLight: "#3B82F6",  // Gradient bottom (end card)
  white: "#FFFFFF",
  gold: "#FBBF24",             // eSIM chip
  goldDark: "#B45309",         // Chip lines
  silver: "#C0C0C0",           // Card dotted border
  checkmark: "#FFFFFF",        // Checkmark color
  textGray: "#6B7280",         // Gray text for footer tagline
  footerBlue: "#2563EB",       // Blue text/icons in footer
};

// Video Configuration
export const VIDEO_CONFIG = {
  fps: 30,
  durationInFrames: 994,  // Extended end card (2x duration)
  width: 1920,
  height: 1080,
};

// Scene Frame Timings
export const FRAMES = {
  // Scene 1: Intro + Build (0s - 8.1s)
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

  // Transition 1: Scene 1 → Scene 2 (8.1s - 9.7s)
  transition1: {
    start: 243,
    end: 291,
    fadeOut: { start: 243, end: 258 },
    cleanSlate: { start: 258, end: 270 },
    phoneEntrance: { start: 273, end: 291 },
    fadeIn: { start: 276, end: 291 },
  },

  // Scene 2: Phone Mockup (9.7s - 16.2s)
  scene2: {
    start: 291,
    end: 486,
  },

  // Transition 2: Scene 2 → Scene 3 (16.2s - 17.7s)
  transition2: {
    start: 486,
    end: 531,
    fadeOut: { start: 486, end: 510 },
    phoneFade: { start: 489, end: 495 },
    headlineFade: { start: 507, end: 510 },
    blankPage: { start: 510, end: 516 },
    fadeIn: { start: 516, end: 531 },
  },

  // Scene 3: Why Choose Us (17.7s - 23.2s)
  scene3: {
    start: 531,
    end: 696,
  },

  // Transition 3: Scene 3 → End Card (23.2s - 24.0s)
  transition3: {
    start: 696,
    end: 720,
    fadeOut: { start: 696, end: 705 },
    headlineFade: { start: 702, end: 705 },
    blankGradient: { start: 705, end: 708 },
    logoFadeIn: { start: 708, end: 714 },
  },

  // Scene 4: End Card (24.0s - 33.1s) - 2x duration
  scene4: {
    start: 720,
    end: 994,
    taglineStart: 714,
  },
};

// Checklist content for each scene
export const CHECKLIST = {
  scene1: [
    "Unlimited data plans",
    "Instant eSIM activation",
    "Avoid expensive roaming fees",
  ],
  scene2: [
    "High-speed networks",
    "Multi-country plans",
    "No queues. No roaming stress",
  ],
  scene3: [
    "Better value without the high price tag",
    "Same instant eSIM activation",
    "Unlimited regional & global plans",
  ],
};

// Headlines for each scene
export const HEADLINES = {
  scene1: "Going overseas? get unlimited data in under 1 minute!",
  scene2: "Get your theesim esim an esim for me!",
  scene3: "Why travelers choose TheeSIM over other providers",
};

// End card content
export const END_CARD = {
  tagline: "Stay connected anywhere you go.",
  charsPerFrame: 0.5, // 2 frames per character
};

// Animation parameters
export const ANIMATION = {
  // Floating cards continuous animation
  cardFloat: {
    yAmplitude: 15,
    yFrequency: 0.05,
    rotationAmplitude: 5,
    rotationFrequency: 0.03,
  },
  // Phone float
  phoneFloat: {
    amplitude: 8,
    frequency: 0.04,
  },
  // Checklist stagger
  checklistStagger: 15, // frames between items
};

// Component dimensions - larger to match MeSIM reference
export const DIMENSIONS = {
  esimCard: {
    width: 480,    // Larger cards
    height: 300,   // Larger cards
  },
  phone: {
    width: 340,    // Larger phone
    height: 600,   // Larger phone
  },
};

// Layout positions - adjusted to reduce empty space
export const LAYOUT = {
  watermark: { x: 54, y: 48 },
  backCard: { x: 30, y: 100 },           // Cards positioned more prominently
  frontCard: { x: 150, y: 280 },
  headline: { x: 700, y: 100 },          // Moved left, reduced gap
  checklist: { x: 700, y: 380 },         // Closer to headline
  cta: { x: 54, y: 855 },
  footer: { height: 0 },
  // Scene 2 specific
  phone: { x: 60, y: 120 },
  searchBar: { x: 700, y: 620 },
};
