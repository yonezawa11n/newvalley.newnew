import Section from "@/components/site/Section";

export default function HomeAbout() {
  return (
    <Section
      eyebrow="About"
      title="私たちについて"
      lead="大和市周辺隣接地域において、「障害福祉のプロ」と言われる誇り高き企業を目指しています。"
      className="bg-sage-50"
    >
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
        <div className="order-2 lg:order-1 space-y-4 text-slate-600">
          <p className="text-sm md:text-base">
            <span className="text-base md:text-lg font-semibold text-slate-900">
              目指す企業像
            </span>
            : 出店先市区町村の人々から最も愛され、必要とされる企業となることです。
          </p>
          <p className="text-sm md:text-base">
            <span className="text-base md:text-lg font-semibold text-slate-900">
              目指す精神
            </span>
            : <strong>「努力は楽しい」</strong>を合言葉に、
            「ながく、成長し続ける企業」であることを重視しています。企業が成長し続けることで初めて、
            お客様とスタッフの心理的安全性（安心）を確保できると考えています。
          </p>
        </div>
        <div className="order-1 lg:order-2">
          {/* TODO: ここを実際の写真URLに差し替え */}
          <img
            src="/images/home/home-about.jpg"
            alt="温かな日差しのある空間"
            className="w-full h-[260px] md:h-[320px] object-cover rounded-lg"
          />
        </div>
      </div>
    </Section>
  );
}
