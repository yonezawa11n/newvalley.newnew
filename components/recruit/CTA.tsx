import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-12 md:py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-xl p-8 md:p-12 text-center border border-slate-200">
          <h2 className="text-2xl md:text-3xl font-medium text-slate-900 mb-4">
            一緒に働きませんか？
          </h2>
          <p className="text-base md:text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            見学や面談は随時受け付けています。<br />
            まずはお気軽にお問い合わせください。
          </p>
          <Link
            href="/entry"
            className="inline-flex items-center justify-center px-8 py-4 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors duration-300 shadow-sm hover:shadow-md text-base md:text-lg"
          >
            見学・話を聞く（30分）
          </Link>
        </div>
      </div>
    </section>
  );
}

