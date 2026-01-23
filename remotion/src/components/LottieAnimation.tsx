import { Lottie, LottieAnimationData } from "@remotion/lottie";
import { useEffect, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";

interface LottieAnimationProps {
  src: string;
  style?: React.CSSProperties;
  playbackRate?: number;
  loop?: boolean;
}

export const LottieAnimation: React.FC<LottieAnimationProps> = ({
  src,
  style,
  playbackRate = 1,
  loop = true,
}) => {
  const [handle] = useState(() => delayRender("Loading Lottie animation"));
  const [animationData, setAnimationData] =
    useState<LottieAnimationData | null>(null);

  useEffect(() => {
    fetch(staticFile(src))
      .then((res) => res.json())
      .then((json) => {
        setAnimationData(json);
        continueRender(handle);
      })
      .catch((err) => {
        cancelRender(err);
      });
  }, [handle, src]);

  if (!animationData) {
    return null;
  }

  return (
    <Lottie
      animationData={animationData}
      style={style}
      playbackRate={playbackRate}
      loop={loop}
    />
  );
};
