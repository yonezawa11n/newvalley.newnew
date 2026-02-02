"use client";

export default function StaffSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-amber-50/40 via-orange-50/20 to-rose-50/30">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-medium text-slate-900 text-center mb-4 md:mb-6">
          スタッフの雰囲気
        </h2>
        <p className="text-center text-sm md:text-base text-slate-600 mb-12 md:mb-16 max-w-2xl mx-auto">
          働くスタッフの日常の様子をご紹介します。チームで支え合いながら、一人ひとりが活躍できる環境です。
        </p>

        <div className="relative w-full overflow-hidden rounded-xl shadow-sm" style={{ minHeight: '420px' }}>
          <style jsx>{`
            @media (min-width: 768px) {
              .staff-section-video-container {
                min-height: 620px;
              }
            }
            .staff-section-video-container video {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
              position: absolute;
              top: 0;
              left: 0;
            }
          `}</style>
          <div className="staff-section-video-container" style={{ position: 'relative', width: '100%', height: '100%', minHeight: '420px' }}>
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

        {/* 補足メッセージ */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            チームで働く楽しさ、利用者様との関わり、<br className="hidden md:block" />
            一人ひとりが大切にされる環境。<br />
            実際の雰囲気を感じていただけるよう、見学も受け付けています。
          </p>
        </div>
      </div>
    </section>
  );
}
