"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  durationSec?: number; // 流れる速さ（秒）
  switchMs?: number; // 切替（ms）
  heightPx?: number; // 画像高さ
};

function Row({
  images,
  active,
  durationSec,
  heightPx,
}: {
  images: string[];
  active: boolean;
  durationSec: number;
  heightPx: number;
}) {
  const row = [...images, ...images]; // 途切れない用に2回

  return (
    <div
      className={[
        "absolute left-0 top-0 flex w-max items-end gap-8",
        "animate-marquee",
        "transition-opacity duration-500 ease-out",
        active ? "opacity-100" : "opacity-0",
      ].join(" ")}
      style={{
        animationDuration: `${durationSec}s`,
        animationName: "marquee",
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
      }}
      aria-hidden="true"
    >
      {row.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt=""
          draggable={false}
          className="select-none object-contain drop-shadow-sm"
          style={{ height: `${heightPx}px` }}
        />
      ))}
    </div>
  );
}

export default function StaffMarquee({
  durationSec = 18,
  switchMs = 3000,
  heightPx = 220,
}: Props) {
  const setA = useMemo(
    () => [
      "/staff/staff-01.png",
      "/staff/staff-02.png",
      "/staff/staff-03.png",
      "/staff/staff-04.png",
    ],
    []
  );

  const setB = useMemo(
    () => [
      "/staff/staff-05.png",
      "/staff/staff-06.png",
      "/staff/staff-07.png",
      "/staff/staff-08.png",
    ],
    []
  );

  const [showB, setShowB] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setShowB((v) => !v), switchMs);
    return () => window.clearInterval(id);
  }, [switchMs]);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: `${heightPx + 24}px` }}>
      <Row images={setA} active={!showB} durationSec={durationSec} heightPx={heightPx} />
      <Row images={setB} active={showB} durationSec={durationSec} heightPx={heightPx} />

      {/* Tailwindに依存しないで確実に動くCSS */}
      <style jsx>{`
        .animate-marquee {
          animation-name: marquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}