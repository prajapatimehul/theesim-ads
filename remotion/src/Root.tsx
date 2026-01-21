import { Composition, getInputProps } from "remotion";
import { VideoAdComposition } from "./VideoAdComposition";
import { RenderConfig } from "./types/config";

export const RemotionRoot: React.FC = () => {
  const props = getInputProps() as RenderConfig;

  // Default values for Remotion Studio preview
  const defaultProps: RenderConfig = {
    inputVideoPath: "input.mp4",
    videoDuration: 8,
    fps: 30,
    width: 720,
    height: 1280,
    textOverlays: [
      {
        text: "Don't travel without this!",
        startFrame: 0,
        endFrame: 75,
        y: "100",
        size: 52,
        color: "white",
        animation: "pop",
      },
      {
        text: "200+ countries | No roaming bills",
        startFrame: 75,
        endFrame: 165,
        y: "h-140",
        size: 44,
        color: "#3357FF",
        animation: "fade",
      },
      {
        text: "Visit theesim.io now!",
        startFrame: 165,
        endFrame: 240,
        y: "h-140",
        size: 48,
        color: "#51B37F",
        animation: "pop",
      },
    ],
    phoneMockup: {
      enabled: true,
      startFrame: 60,
      endFrame: 180,
      screenshotPath: "app_home.png",
    },
    logoWatermark: {
      enabled: true,
      logoPath: "theesim_logo.png",
      height: 60,
    },
    endCard: {
      enabled: true,
      imagePath: "Video_End_Image.png",
      durationSeconds: 2.5,
    },
  };

  const config = props.inputVideoPath ? props : defaultProps;
  const endCardFrames = config.endCard.enabled
    ? Math.round(config.endCard.durationSeconds * config.fps)
    : 0;
  const totalFrames = Math.round(config.videoDuration * config.fps) + endCardFrames;

  return (
    <>
      <Composition
        id="VideoAd"
        component={VideoAdComposition}
        durationInFrames={totalFrames}
        fps={config.fps}
        width={config.width}
        height={config.height}
        defaultProps={config}
      />
    </>
  );
};
