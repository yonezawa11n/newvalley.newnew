"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-6">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* 左側：コピー */}
          <div className={`space-y-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-slate-900 leading-tight">
              NewValleyで、<br />
              仕事とプライベートを<br />
              両立して働こう。
            </h1>
            <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium">
              神奈川県県央エリアを中心に。<br />
              未経験からでも、安心して続けられる福祉の仕事。
            </p>
            <div className="text-xs md:text-sm text-slate-500 leading-relaxed space-y-1">
              <div>同行研修あり</div>
              <div>相談できる体制</div>
              <div>働き方は柔軟に調整できます</div>
            </div>
            
            {/* CTAボタン */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link
                href="/entry"
                className="inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-300 shadow-sm hover:shadow-md"
              >
                見学・話を聞く（30分）
              </Link>
              <Link
                href="#service-cards"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 rounded-xl font-semibold border-2 border-slate-200 hover:border-slate-300 transition-colors duration-300"
              >
                募集職種を見る
              </Link>
            </div>
          </div>

          {/* 右側：ビジュアル（動画） */}
          <div className={`transition-all duration-700 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="relative w-full overflow-hidden rounded-xl shadow-sm" style={{ minHeight: '420px' }}>
              <style jsx>{`
                @media (min-width: 768px) {
                  .hero-video-container {
                    min-height: 620px;
                  }
                }
                .hero-video-container video {
                  width: 100%;
                  height: 100%;
                  object-fit: cover;
                  display: block;
                  position: absolute;
                  top: 0;
                  left: 0;
                }
              `}</style>
              <div className="hero-video-container" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '420px' }}>
                <video
                  src="/video/hero.mp4.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
                <div className="absolute inset-0 bg-black/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
