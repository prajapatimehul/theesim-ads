import { Composition } from "remotion";

// Motion Graphics Ad (MeSIM clone)
import { MotionGraphicsAd } from "./MotionGraphicsAd";
import { VIDEO_CONFIG } from "./MotionGraphicsAd/constants";

// Motion Graphics Ad V2 (Clean Light)
import { MotionGraphicsAdV2 } from "./MotionGraphicsAdV2";
import { VIDEO_CONFIG as VIDEO_CONFIG_V2 } from "./MotionGraphicsAdV2/constants";

// Ad Variations
import {
  Ad05_Memphis90s,
  VIDEO_CONFIG as AD_VIDEO_CONFIG,
} from "./AdVariations";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* MotionGraphicsAd - TheeSIM 30-second motion graphics ad (Original) */}
      <Composition
        id="MotionGraphicsAd"
        component={MotionGraphicsAd}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />

      {/* MotionGraphicsAdV2 - Clean Light Modern Design */}
      <Composition
        id="MotionGraphicsAdV2"
        component={MotionGraphicsAdV2}
        durationInFrames={VIDEO_CONFIG_V2.durationInFrames}
        fps={VIDEO_CONFIG_V2.fps}
        width={VIDEO_CONFIG_V2.width}
        height={VIDEO_CONFIG_V2.height}
      />

      {/* Ad05 - Memphis 90s Style */}
      <Composition
        id="Ad05-Memphis90s"
        component={Ad05_Memphis90s}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />
    </>
  );
};
