"use client";

import { useEffect, useRef } from "react";

export default function StaffVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch((error) => {
        console.error("動画の再生に失敗しました:", error);
      });
    }
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl shadow-sm"
      style={{ minHeight: '420px' }}
    >
      <style jsx>{`
        @media (min-width: 768px) {
          .staff-video-container {
            min-height: 620px;
          }
        }
        .staff-video-container video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          position: absolute;
          top: 0;
          left: 0;
        }
      `}</style>
      <div className="staff-video-container" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '420px' }}>
        <video
          ref={videoRef}
          src="/video/hero.mp4.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onError={(e) => {
            console.error("動画の読み込みエラー:", e);
            console.log("動画パス: /video/hero.mp4.mp4");
          }}
          onLoadedData={() => {
            console.log("動画の読み込み成功");
          }}
        />
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>
    </div>
  );
}
