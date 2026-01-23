import { Composition } from "remotion";

// Motion Graphics Ad (MeSIM clone)
import { MotionGraphicsAd } from "./MotionGraphicsAd";
import { VIDEO_CONFIG } from "./MotionGraphicsAd/constants";

// Ad Variations - 14 unique designs
import {
  Ad04_BoldSplit,
  Ad05_Memphis90s,
  Ad06_FilmNoir,
  Ad10_SwissDesign,
  Ad21_MemphisArrival,
  Ad22_MemphisNightmare,
  Ad23_MemphisExplorer,
  Ad24_MemphisSmart,
  Ad25_MemphisLocal,
  Ad26_MemphisComparison,
  Ad27_MemphisTrust,
  Ad28_MemphisPeace,
  Ad29_MemphisInstant,
  Ad30_MemphisGoodbye,
  VIDEO_CONFIG as AD_VIDEO_CONFIG,
} from "./AdVariations";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* MotionGraphicsAd - TheeSIM 30-second motion graphics ad */}
      <Composition
        id="MotionGraphicsAd"
        component={MotionGraphicsAd}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />

      {/* === ORIGINAL STYLES === */}

      <Composition
        id="Ad04-BoldSplit"
        component={Ad04_BoldSplit}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      <Composition
        id="Ad05-Memphis90s"
        component={Ad05_Memphis90s}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      <Composition
        id="Ad06-FilmNoir"
        component={Ad06_FilmNoir}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      <Composition
        id="Ad10-SwissDesign"
        component={Ad10_SwissDesign}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* === MEMPHIS CONVERSION VARIANTS (10 unique hooks) === */}

      {/* Arrival - "Arrive Connected" - Instant connection at landing */}
      <Composition
        id="Ad21-MemphisArrival"
        component={Ad21_MemphisArrival}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Nightmare - "$847 Bill" - Problem agitation */}
      <Composition
        id="Ad22-MemphisNightmare"
        component={Ad22_MemphisNightmare}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Explorer - "Explore Unlimited" - Adventure/freedom */}
      <Composition
        id="Ad23-MemphisExplorer"
        component={Ad23_MemphisExplorer}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Smart - "Smart Travelers Know" - Insider knowledge */}
      <Composition
        id="Ad24-MemphisSmart"
        component={Ad24_MemphisSmart}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Local - "Travel Like a Local" - Authenticity */}
      <Composition
        id="Ad25-MemphisLocal"
        component={Ad25_MemphisLocal}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Comparison - "eSIM vs SIM" - Direct comparison */}
      <Composition
        id="Ad26-MemphisComparison"
        component={Ad26_MemphisComparison}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Trust - "2M+ Travelers" - Social proof */}
      <Composition
        id="Ad27-MemphisTrust"
        component={Ad27_MemphisTrust}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Peace - "Zero Surprise Bills" - Peace of mind */}
      <Composition
        id="Ad28-MemphisPeace"
        component={Ad28_MemphisPeace}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Instant - "Connected Before Takeoff" - Speed */}
      <Composition
        id="Ad29-MemphisInstant"
        component={Ad29_MemphisInstant}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />

      {/* Goodbye - "Goodbye Roaming" - Emotional farewell */}
      <Composition
        id="Ad30-MemphisGoodbye"
        component={Ad30_MemphisGoodbye}
        durationInFrames={AD_VIDEO_CONFIG.durationInFrames}
        fps={AD_VIDEO_CONFIG.fps}
        width={AD_VIDEO_CONFIG.width}
        height={AD_VIDEO_CONFIG.height}
      />
    </>
  );
};
