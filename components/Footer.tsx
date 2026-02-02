import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "法人について" },
  { href: "/services", label: "事業一覧" },
  { href: "/staff", label: "スタッフ" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              株式会社NewValley
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              私たちは、神奈川県県央エリアの障害福祉最後の砦です
            </p>
          </div>

          <div className="grid gap-6">
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-slate-900 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="text-sm text-slate-600">
              <p>〒242-0024 神奈川県大和市福田5523-1</p>
              <p>Tel: 046-206-7238</p>
              <p>Fax: 046-206-7239</p>
              <p>Mail: newvalleykouhou31@gmail.com</p>
              {/* TODO: ここを実際のメールアドレスに差し替え */}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-xs text-slate-400">
          <p>&copy; 2026 株式会社NewValley. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

