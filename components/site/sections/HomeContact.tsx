import Link from "next/link";
import Container from "@/components/site/Container";

export default function HomeContact() {
  return (
    <section className="py-16 md:py-24 bg-sage-100">
      <Container>
        <div className="bg-white rounded-xl p-8 md:p-12 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-sage-600">
            Contact
          </p>
          <h2 className="mt-3">まずは気軽にご相談ください</h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            見学や利用相談、採用に関するご質問まで、丁寧にご案内します。
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-sage-600 text-white text-sm font-semibold hover:bg-sage-700 transition-colors"
            >
              お問い合わせフォームへ
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white text-sage-700 text-sm font-semibold border border-sage-200 hover:border-sage-300 transition-colors"
            >
              電話で相談する
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
