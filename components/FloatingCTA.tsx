import Link from "next/link";

export default function FloatingCTA() {
  return (
    <Link
      href="/entry"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-slate-900 text-white px-5 py-3 md:px-6 md:py-4 rounded-lg shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all duration-300 flex items-center space-x-2 group text-sm md:text-base"
    >
      <span className="font-semibold whitespace-nowrap">見学・話を聞く（30分）</span>
      <svg
        className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 7l5 5m0 0l-5 5m5-5H6"
        />
      </svg>
    </Link>
  );
}
