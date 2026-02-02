import HeroImage from "@/components/recruit/HeroImage";
import Section from "@/components/recruit/Section";
import CTA from "@/components/recruit/CTA";

export const metadata = {
  title: "訪問介護の求人 | NewValley",
  description: "直行直帰OK。まずは同行からスタート。訪問介護の提供サービス、対応エリア、1日の流れ、研修・サポートについてご紹介します。",
};

const services = [
  {
    title: "同行援護",
    description: "視覚障害のある方の外出時の安全をサポートします。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    color: "blue",
  },
  {
    title: "行動援護",
    description: "知的・精神障害のある方の行動時の支援を行います。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "emerald",
  },
  {
    title: "重度訪問介護",
    description: "重度の肢体不自由や知的障害のある方への包括的な支援を行います。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    color: "violet",
  },
  {
    title: "移動支援",
    description: "屋外での移動が困難な方の外出をサポートします。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "amber",
    areas: ["大和市", "横浜市", "藤沢市", "海老名市", "町田市", "相模原市", "綾瀬市"],
  },
];

const colorClasses = {
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  violet: "bg-violet-50 text-violet-600",
  amber: "bg-amber-50 text-amber-600",
};

export default function VisitingCarePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* ヒーロー画像 */}
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-12">
        <HeroImage imagePath="/images/visiting-care-hero.jpg" alt="訪問介護" />
      </div>

      {/* 提供サービス */}
      <Section title="提供サービス" id="services">
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-xl p-6 md:p-8 border border-slate-100 hover:border-slate-200 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${colorClasses[service.color as keyof typeof colorClasses]} flex items-center justify-center mb-4`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {service.description}
              </p>
              {service.areas && (
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-700 mb-3">対応エリア</p>
                  <div className="flex flex-wrap gap-2">
                    {service.areas.map((area, areaIndex) => (
                      <span
                        key={areaIndex}
                        className="px-3 py-1.5 bg-blue-100 text-blue-700 text-xs font-medium rounded-md border border-blue-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 1日の流れ */}
      <Section title="1日の流れ" id="daily-schedule" className="bg-slate-50">
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">1</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">出発（直行直帰OK）</h3>
                <p className="text-sm text-slate-600">ご自宅や施設から直接訪問先へ向かいます。出社・退社の必要がなく、通勤時間を有効活用できます。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">2</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">訪問・サービス提供</h3>
                <p className="text-sm text-slate-600">利用者様のご自宅で、計画に沿ったサービスを提供します。身体介護や生活援助など、利用者様のニーズに合わせて対応します。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">3</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">記録・報告</h3>
                <p className="text-sm text-slate-600">サービス提供内容を記録し、必要に応じて報告します。利用者様の状況を適切に把握し、次の支援につなげます。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">4</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">次の訪問先へ移動</h3>
                <p className="text-sm text-slate-600">次の利用者様のお宅へ移動し、同様のサービスを提供します。1日のスケジュールに沿って、効率的に訪問します。</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 研修・同行 */}
      <Section title="研修・同行" id="training">
        <div className="bg-slate-50 rounded-xl p-6 md:p-8 border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-4 text-lg">いきなり一人にしません。同行・研修から始めます。</h3>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-md flex items-center justify-center text-xs mr-2">1</span>
                同行研修
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed ml-8">
                先輩スタッフと一緒に実務を学びます。実際の現場を見ながら、一人ひとり丁寧に指導します。
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-md flex items-center justify-center text-xs mr-2">2</span>
                定期的な研修会
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed ml-8">
                スキルアップのための研修会を開催。新しい知識や技術を学び、より良い支援を目指します。
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-md flex items-center justify-center text-xs mr-2">3</span>
                相談できる体制
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed ml-8">
                困ったときにすぐ相談できる体制が整っています。先輩スタッフや管理職がサポートします。
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-md flex items-center justify-center text-xs mr-2">4</span>
                未経験OK
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed ml-8">
                未経験の方も安心してスタートできます。基礎から丁寧に指導し、一人前になるまでサポートします。
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 働き方 */}
      <Section title="働き方" id="work-style" className="bg-slate-50">
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center">
              <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              直行直帰OK
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              出社・退社の必要がなく、ご自宅や施設から直接訪問先へ向かうことができます。通勤時間を有効活用でき、仕事とプライベートの両立がしやすくなります。
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center">
              <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              時短・曜日固定対応
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              時短勤務や曜日固定など、生活に合わせた働き方を相談できます。一人ひとりの事情に合わせて調整しています。
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center">
              <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              チームで支え合う
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              一人で悩むことがありません。チームで連携し、困ったときにすぐ相談できる環境が整っています。
            </p>
          </div>
        </div>
      </Section>

      {/* 募集要項（仮） */}
      <Section title="募集要項" id="requirements">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4">雇用形態</h3>
            <p className="text-slate-600 text-sm">正社員・パート・時短</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4">勤務時間</h3>
            <p className="text-slate-600 text-sm">相談可能（時短・曜日固定対応）</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4">給与</h3>
            <p className="text-slate-600 text-sm">経験・資格に応じて決定（詳しくは面談で）</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4">応募資格</h3>
            <p className="text-slate-600 text-sm">未経験OK（同行研修あり）</p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section title="よくある質問" id="faq" className="bg-slate-50">
        <div className="space-y-4">
          <details className="bg-white rounded-xl p-6 cursor-pointer border border-slate-200">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              未経験でも大丈夫ですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              はい、大丈夫です。いきなり一人で訪問することはありません。先輩スタッフと一緒の同行研修から始め、徐々に一人で対応できるようサポートします。
            </p>
          </details>
          <details className="bg-white rounded-xl p-6 cursor-pointer border border-slate-200">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              直行直帰とはどういうことですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              出社・退社の必要がなく、ご自宅や施設から直接訪問先へ向かうことができます。そのため、通勤時間を有効活用でき、仕事とプライベートの両立がしやすくなります。
            </p>
          </details>
          <details className="bg-white rounded-xl p-6 cursor-pointer border border-slate-200">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              時短や曜日固定は可能ですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              はい、可能です。生活に合わせた働き方を相談できます。時短勤務や曜日固定など、一人ひとりの事情に合わせて調整しています。
            </p>
          </details>
        </div>
      </Section>

      {/* CTA */}
      <CTA />
    </main>
  );
}