import HeroImage from "@/components/recruit/HeroImage";
import Section from "@/components/recruit/Section";
import CTA from "@/components/recruit/CTA";

export const metadata = {
  title: "放課後等デイサービスの求人 | NewValley",
  description: "子どもの成長に寄り添う。チームで支える現場。放課後等デイサービスの仕事内容、1日の流れ、研修・サポートについてご紹介します。",
};

export default function DayServicePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* ヒーロー画像 */}
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-12">
        <HeroImage imagePath="/images/day-service-hero.jpg" alt="放課後等デイサービス" />
      </div>

      {/* 仕事内容 */}
      <Section title="仕事内容" id="job-content">
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-base md:text-lg">
            障がいのあるお子様の放課後や長期休暇中の支援を行う放課後等デイサービスの仕事です。
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">生活・学習支援</h3>
              <p className="text-sm text-slate-600">
                お子様の日常生活のサポートや学習支援を行います。
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">集団活動の企画・実施</h3>
              <p className="text-sm text-slate-600">
                お子様たちが楽しめる活動を企画し、チームで実施します。
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">送迎サポート</h3>
              <p className="text-sm text-slate-600">
                学校から施設への送迎や、ご自宅への送迎を行います。
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">保護者連携</h3>
              <p className="text-sm text-slate-600">
                お子様の様子を保護者様に報告し、連携してサポートします。
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 1日の流れ */}
      <Section title="1日の流れ" id="daily-schedule" className="bg-slate-50">
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border-l-4 border-emerald-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">1</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">出勤・準備</h3>
                <p className="text-sm text-slate-600">施設に到着し、その日の活動の準備をします。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-emerald-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">2</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">学校へお迎え</h3>
                <p className="text-sm text-slate-600">車で学校へ向かい、お子様をお迎えします。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-emerald-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">3</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">施設での活動</h3>
                <p className="text-sm text-slate-600">おやつタイム、学習、遊び、運動など、お子様と一緒に活動します。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-emerald-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">4</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">ご自宅へお送り</h3>
                <p className="text-sm text-slate-600">活動終了後、お子様を安全にご自宅へお送りします。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-emerald-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">5</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">記録・報告</h3>
                <p className="text-sm text-slate-600">その日の活動内容を記録し、保護者様に報告します。</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 研修・サポート */}
      <Section title="研修・サポート" id="training">
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <div className="bg-slate-50 rounded-xl p-6 md:p-8">
            <h3 className="font-bold text-slate-900 mb-4 text-lg">チームで支える現場。困ったときにすぐ聞ける。</h3>
            <ul className="space-y-3 text-sm md:text-base">
              <li className="flex items-start">
                <span className="text-emerald-600 mr-3">✓</span>
                <span>先輩スタッフが丁寧に指導してくれます</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-3">✓</span>
                <span>チームで動くので、一人で悩むことがありません</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-3">✓</span>
                <span>定期的なミーティングで情報共有</span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-600 mr-3">✓</span>
                <span>連携が前提の現場なので、相談しやすい環境です</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 募集要項（仮） */}
      <Section title="募集要項" id="requirements" className="bg-slate-50">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-slate-900 mb-4">雇用形態</h3>
            <p className="text-slate-600 text-sm">正社員・パート・時短</p>
          </div>
          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-slate-900 mb-4">勤務時間</h3>
            <p className="text-slate-600 text-sm">相談可能（時短・曜日固定対応）</p>
          </div>
          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-slate-900 mb-4">給与</h3>
            <p className="text-slate-600 text-sm">経験・資格に応じて決定（詳しくは面談で）</p>
          </div>
          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-slate-900 mb-4">応募資格</h3>
            <p className="text-slate-600 text-sm">未経験OK（同行研修あり）</p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section title="よくある質問" id="faq">
        <div className="space-y-4">
          <details className="bg-slate-50 rounded-xl p-6 cursor-pointer">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              子どもの経験がなくても大丈夫ですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              はい、大丈夫です。先輩スタッフが丁寧に指導してくれます。チームで動く現場なので、一人で悩むことがありません。連携が前提の現場です。
            </p>
          </details>
          <details className="bg-slate-50 rounded-xl p-6 cursor-pointer">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              送迎の運転は必要ですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              送迎業務はありますが、運転ができない方でも他の業務を担当していただくことができます。詳しくは面談でご相談ください。
            </p>
          </details>
          <details className="bg-slate-50 rounded-xl p-6 cursor-pointer">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              チームで動くとはどういうことですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              複数のスタッフが一緒に活動をサポートします。困ったときにすぐ聞ける環境が整っており、連携して働くことが前提です。
            </p>
          </details>
        </div>
      </Section>

      {/* CTA */}
      <CTA />
    </main>
  );
}

