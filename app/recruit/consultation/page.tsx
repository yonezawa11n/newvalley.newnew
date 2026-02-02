import HeroImage from "@/components/recruit/HeroImage";
import Section from "@/components/recruit/Section";
import CTA from "@/components/recruit/CTA";

export const metadata = {
  title: "相談支援の求人 | NewValley",
  description: "『つなぐ』仕事。支援の全体像をつくる役割。相談支援の仕事内容、1日の流れ、研修・サポートについてご紹介します。",
};

export default function ConsultationPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* ヒーロー画像 */}
      <div className="max-w-6xl mx-auto px-6 py-8 md:py-12">
        <HeroImage imagePath="/images/consultation-hero.jpg" alt="相談支援" />
      </div>

      {/* 仕事内容 */}
      <Section title="仕事内容" id="job-content">
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-base md:text-lg">
            利用者様やご家族の相談に寄り添い、最適な支援を提案する相談支援の仕事です。「つなぐ」仕事として、支援の全体像をつくる重要な役割を担います。
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">利用者様の相談対応</h3>
              <p className="text-sm text-slate-600">
                利用者様やご家族からの様々な相談に対応し、ニーズを把握します。
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">支援計画の作成</h3>
              <p className="text-sm text-slate-600">
                利用者様の状況を踏まえ、最適な支援計画を作成します。
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">関係機関との連携</h3>
              <p className="text-sm text-slate-600">
                医療機関や福祉施設など、様々な関係機関と連携して支援を行います。
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-3">モニタリング・見直し</h3>
              <p className="text-sm text-slate-600">
                支援の効果を確認し、必要に応じて計画を見直します。
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* 1日の流れ */}
      <Section title="1日の流れ" id="daily-schedule" className="bg-slate-50">
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border-l-4 border-violet-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-violet-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">1</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">出勤・準備</h3>
                <p className="text-sm text-slate-600">オフィスに到着し、その日のスケジュールを確認します。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-violet-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-violet-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">2</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">相談対応・面談</h3>
                <p className="text-sm text-slate-600">利用者様やご家族との面談を行い、相談内容を把握します。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-violet-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-violet-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">3</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">関係機関との連絡・調整</h3>
                <p className="text-sm text-slate-600">医療機関や福祉施設などと連絡を取り、支援を調整します。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-violet-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-violet-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">4</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">支援計画の作成・更新</h3>
                <p className="text-sm text-slate-600">利用者様に最適な支援計画を作成・更新します。</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border-l-4 border-violet-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-violet-500 text-white rounded-lg flex items-center justify-center font-bold mr-4">5</div>
              <div>
                <h3 className="font-bold text-slate-900 mb-2">記録・報告</h3>
                <p className="text-sm text-slate-600">相談内容や支援の経過を記録し、必要に応じて報告します。</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 研修・サポート */}
      <Section title="研修・サポート" id="training">
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <div className="bg-slate-50 rounded-xl p-6 md:p-8">
            <h3 className="font-bold text-slate-900 mb-4 text-lg">『つなぐ』仕事をチームでサポート。困ったときにすぐ聞ける。</h3>
            <ul className="space-y-3 text-sm md:text-base">
              <li className="flex items-start">
                <span className="text-violet-600 mr-3">✓</span>
                <span>先輩スタッフが丁寧に指導してくれます</span>
              </li>
              <li className="flex items-start">
                <span className="text-violet-600 mr-3">✓</span>
                <span>相談支援の知識・技術を学べる研修制度</span>
              </li>
              <li className="flex items-start">
                <span className="text-violet-600 mr-3">✓</span>
                <span>定期的な事例検討会でスキルアップ</span>
              </li>
              <li className="flex items-start">
                <span className="text-violet-600 mr-3">✓</span>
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
            <p className="text-slate-600 text-sm">未経験OK（研修あり）</p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section title="よくある質問" id="faq">
        <div className="space-y-4">
          <details className="bg-slate-50 rounded-xl p-6 cursor-pointer">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              相談支援の経験がなくても大丈夫ですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              はい、大丈夫です。未経験の方でも、先輩スタッフが丁寧に指導してくれます。相談支援の知識・技術を学べる研修制度があり、定期的な事例検討会でスキルアップできます。
            </p>
          </details>
          <details className="bg-slate-50 rounded-xl p-6 cursor-pointer">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              「つなぐ」仕事とはどういうことですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              利用者様と様々な関係機関（医療機関、福祉施設など）をつなぎ、支援の全体像をつくる役割です。連携が前提の現場なので、チームで働く環境が整っています。
            </p>
          </details>
          <details className="bg-slate-50 rounded-xl p-6 cursor-pointer">
            <summary className="font-bold text-slate-900 mb-2 list-none cursor-pointer">
              関係機関との連携は難しいですか？
            </summary>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              最初は戸惑うかもしれませんが、先輩スタッフがサポートしてくれます。連携が前提の現場なので、困ったときにすぐ相談できる環境が整っています。
            </p>
          </details>
        </div>
      </Section>

      {/* CTA */}
      <CTA />
    </main>
  );
}

