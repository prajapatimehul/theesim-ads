import { Composition } from "remotion";

// Motion Graphics Ad (MeSIM clone)
import { MotionGraphicsAd } from "./MotionGraphicsAd";
import { VIDEO_CONFIG } from "./MotionGraphicsAd/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* MotionGraphicsAd - TheeSIM 30-second motion graphics ad (MeSIM clone) */}
      <Composition
        id="MotionGraphicsAd"
        component={MotionGraphicsAd}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
