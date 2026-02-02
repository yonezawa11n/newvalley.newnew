import Link from "next/link";
import Container from "@/components/site/Container";

export default function HomeHero() {
  return (
    <section className="bg-white pt-10 md:pt-16 pb-14 md:pb-20">
      <Container>
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
          <div>
            <p className="text-xs md:text-sm tracking-[0.2em] text-sage-600">
              株式会社NewValley
            </p>
            <h1 className="mt-3 whitespace-nowrap">
              自らの幸福の、たゆまぬ追及
            </h1>
            <p className="mt-5 text-base md:text-lg text-slate-600">
              私たちは自らの仕事を通じて、自らの幸福を追求しその結果として、世の中の発展と繁栄に貢献します。
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="px-6 py-3 rounded-lg bg-sage-600 text-white text-sm font-semibold hover:bg-sage-700 transition-colors"
              >
                事業一覧を見る
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-sage-100 text-sage-700 text-sm font-semibold hover:bg-sage-200 transition-colors"
              >
                相談・見学を予約
              </Link>
            </div>
          </div>
          <div className="relative">
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src="/images/home/home-hero.jpg"
              alt="木漏れ日のある施設のイメージ"
              className="w-full h-[300px] md:h-[420px] object-cover rounded-xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
