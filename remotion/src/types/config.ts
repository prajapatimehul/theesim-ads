export type AnimationType = "fade" | "pop";

export interface TextOverlayConfig {
  text: string;
  startFrame: number;
  endFrame: number;
  x?: string;
  y: string;
  size: number;
  color: string;
  boxColor?: string;
  boxPadding?: number;
  animation: AnimationType;
  animationDurationFrames?: number;
}

export interface PhoneMockupConfig {
  enabled: boolean;
  startFrame: number;
  endFrame: number;
  screenshotPath: string;
  widthPercent?: number;
  paddingXPercent?: number;
  paddingYPercent?: number;
}

export interface LogoWatermarkConfig {
  enabled: boolean;
  logoPath: string;
  height?: number;
  paddingX?: number;
  paddingY?: number;
}

export interface EndCardConfig {
  enabled: boolean;
  imagePath: string;
  durationSeconds: number;
}

export interface RenderConfig {
  inputVideoPath: string;
  videoDuration: number;
  fps: number;
  width: number;
  height: number;
  textOverlays: TextOverlayConfig[];
  phoneMockup: PhoneMockupConfig;
  logoWatermark: LogoWatermarkConfig;
  endCard: EndCardConfig;
}
