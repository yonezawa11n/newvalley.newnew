"use client";

type Props = {
  // 高さを大きくしたい場合
  minHMobile?: number; // 例: 420
  minHDesktop?: number; // 例: 620
};

export default function HeroSlideshow({
  minHMobile = 420,
  minHDesktop = 620,
}: Props) {
  return (
    <div
      className="relative overflow-hidden rounded-xl shadow-sm"
      style={{ minHeight: `${minHMobile}px` }}
    >
      {/* PC時の高さ */}
      <style jsx>{`
        @media (min-width: 768px) {
          div[data-video-hero="true"] {
            min-height: ${minHDesktop}px;
          }
        }
      `}</style>

      <div data-video-hero="true" className="absolute inset-0 w-full h-full">
        <video
          src="/video/hero.mp4.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>
    </div>
  );
}
