import Link from "next/link";

const navItems = [
  { href: "/about", label: "法人について" },
  { href: "/services", label: "事業一覧" },
  { href: "/services#facilities", label: "事業所" },
  { href: "/staff", label: "スタッフ" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className="text-lg md:text-2xl font-semibold text-slate-900 hover:text-sage-700 transition-colors"
          >
            株式会社NewValley
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-2 px-5 py-2 text-sm font-semibold text-white bg-sage-600 hover:bg-sage-700 rounded-lg transition-colors"
            >
              相談する
            </Link>
          </nav>

          <Link
            href="/contact"
            className="md:hidden px-4 py-2 text-xs font-semibold text-white bg-sage-600 hover:bg-sage-700 rounded-lg transition-colors"
          >
            相談する
          </Link>
        </div>

        <nav className="md:hidden flex items-center gap-3 pb-4 -mt-2 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

