import Link from "next/link";
import FadeInSection from "@/components/site/FadeInSection";

export const metadata = {
  title: "見学・話を聞く | NewValley",
  description: "NewValleyの見学や面談は随時受け付けています。まずはお気軽にお問い合わせください。",
};

export default function EntryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-50 pattern-background">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* ヒーローセクション */}
        <FadeInSection>
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-slate-900 mb-6">
            見学・話を聞く
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            NewValleyの見学や面談は随時受け付けています。<br />
            まずはお気軽にお問い合わせください。
          </p>
        </div>
        </FadeInSection>

        {/* フォーム案内 */}
        <FadeInSection>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12 mb-8">
          <h2 className="text-xl md:text-2xl font-medium text-slate-900 mb-4 text-center">
            お問い合わせ方法
          </h2>
          <p className="text-sm md:text-base text-slate-600 text-center mb-8">
            以下のいずれかの方法でお問い合わせください。
          </p>

          <div className="space-y-4 md:space-y-6">
            {/* Googleフォーム */}
            <a
              href="https://forms.gle/example"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-white border-2 border-slate-200 rounded-xl p-6 hover:border-blue-500 hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 mb-1">Googleフォームから応募</h3>
                    <p className="text-sm text-slate-600">フォームに記入してお問い合わせください</p>
                  </div>
                </div>
                <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>

            {/* LINE */}
            <a
              href="https://line.me/R/ti/p/@newvalley"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-white border-2 border-slate-200 rounded-xl p-6 hover:border-green-500 hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center group-hover:bg-green-100 transition-colors">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.086.766.062 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900 mb-1">LINEから応募</h3>
                    <p className="text-sm text-slate-600">LINEでお気軽にお問い合わせください</p>
                  </div>
                </div>
                <svg className="w-5 h-5 text-slate-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          </div>
        </div>
        </FadeInSection>

        {/* その他の情報 */}
        <FadeInSection>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12">
          <h2 className="text-xl md:text-2xl font-medium text-slate-900 mb-6">
            見学・面談について
          </h2>
          <div className="space-y-4 text-sm md:text-base text-slate-600 leading-relaxed">
            <div className="flex items-start">
              <span className="text-blue-600 mr-3 mt-1">✓</span>
              <p>見学・面談は随時受け付けています（平日・土日対応可能）</p>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-3 mt-1">✓</span>
              <p>所要時間は約30分です</p>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-3 mt-1">✓</span>
              <p>職場見学も可能です（事前にご相談ください）</p>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 mr-3 mt-1">✓</span>
              <p>質問や不安な点があれば、遠慮なくお聞きください</p>
            </div>
          </div>
        </div>
        </FadeInSection>

        {/* トップに戻る */}
        <FadeInSection>
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors text-sm md:text-base"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            トップページに戻る
          </Link>
        </div>
        </FadeInSection>
      </div>
    </main>
  );
}

