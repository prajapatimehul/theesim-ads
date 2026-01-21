import React from "react";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { Video } from "@remotion/media";
import { RenderConfig } from "./types/config";
import { TextOverlay } from "./components/TextOverlay";
import { PhoneMockup } from "./components/PhoneMockup";
import { LogoWatermark } from "./components/LogoWatermark";
import { EndCard } from "./components/EndCard";

export const VideoAdComposition: React.FC<RenderConfig> = (props) => {
  const {
    inputVideoPath,
    videoDuration,
    fps,
    width,
    height,
    textOverlays,
    phoneMockup,
    logoWatermark,
    endCard,
  } = props;

  const frame = useCurrentFrame();
  const { fps: configFps } = useVideoConfig();

  const mainVideoDurationFrames = Math.round(videoDuration * fps);
  const isInMainVideo = frame < mainVideoDurationFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {/* Main video - only show during main video portion */}
      {isInMainVideo && (
        <Video
          src={staticFile(inputVideoPath)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      {/* Logo watermark - only during main video */}
      {isInMainVideo && <LogoWatermark config={logoWatermark} />}

      {/* Text overlays - only during main video */}
      {isInMainVideo &&
        textOverlays.map((overlay, index) => (
          <TextOverlay
            key={index}
            config={overlay}
            videoHeight={height}
          />
        ))}

      {/* Phone mockup - only during main video */}
      {isInMainVideo && (
        <PhoneMockup
          config={phoneMockup}
          videoWidth={width}
          videoHeight={height}
        />
      )}

      {/* End card - after main video */}
      <EndCard
        config={endCard}
        mainVideoDurationFrames={mainVideoDurationFrames}
      />
    </AbsoluteFill>
  );
};
