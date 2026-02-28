import React, { useEffect, useRef } from 'react';
import introVideo from "../racepace-intro.mp4";  // 👈 your video in src

interface IntroSplashProps {
  onComplete: () => void;
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const failSafeTimeout = setTimeout(() => {
      console.warn("Intro video fail-safe triggered");
      onComplete();
    }, 10000);

    return () => clearTimeout(failSafeTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 w-full h-full bg-black flex items-center justify-center overflow-hidden z-[9999]">
      <video
        ref={videoRef}
        src={introVideo}
        autoPlay
        muted
        playsInline
        onEnded={onComplete}
        className="w-full h-full object-cover"
        onError={(e) => {
          console.error("Error playing intro video:", e);
          onComplete();
        }}
      />


    </div>
  );
}