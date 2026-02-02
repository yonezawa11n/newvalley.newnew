import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";

const values = [
  {
    title: "No.1を目指す",
    description:
      "やる以上は一番を目指し、圧倒的な成果で新たな可能性を広げます。",
  },
  {
    title: "スピードと執念",
    description:
      "「1週間後の100%より2日後の7割」のスピード感を持ち、最後までやり抜きます。",
  },
  {
    title: "逆算と挑戦",
    description:
      "失敗を恐れず高い壁に挑み、ゴールから逆算して行動を決定します。",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-sage-50">
      <PageHero
        eyebrow="About"
        title="法人について"
        lead="障害福祉を主軸に、地域の暮らしを支える事業を展開しています。"
        image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
        imageAlt="穏やかな空間のイメージ"
      />

      <Section eyebrow="About" title="NewValleyについて" className="bg-white">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div className="space-y-5 text-slate-600">
            <p>
              NewValleyは、障害福祉を主軸に、放課後等デイサービス・訪問介護・相談支援を
              展開し、さらに携帯事業なども含めて、地域の「生活そのもの」を支える
              取り組みを行っています。
            </p>
            <p>
              私たちが目指しているのは、単なる多角経営ではありません。障害のある方を
              「点」で支援するのではなく、人生全体を見据えて寄り添い続けることです。
            </p>
            <p>
              「福祉＝奉仕」だけで終わらせません。ITツールや計画的な経営手法を取り入れ、
              持続可能で生産性の高い福祉経営を実践しています。
            </p>
          </div>
          <div>
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1600&q=80"
              alt="くつろぎの空間"
              className="w-full h-[260px] md:h-[320px] object-cover rounded-lg"
            />
          </div>
        </div>
      </Section>

      <Section eyebrow="Philosophy" title="私たちについて" className="bg-white">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div className="space-y-4 text-slate-600">
            <p>
              私たちは「自らの幸福の追求」を理念に掲げ、スタッフ自身が輝くことで最高の
              サービスを提供する障害福祉のプロ集団です。
            </p>
            <p>
              「努力は楽しい」を合言葉に、放課後等デイサービス、訪問介護、相談支援を
              軸としつつ、携帯ショップや子ども食堂など多角的に展開。科学的経営と
              圧倒的な熱量で、障害のある方の人生と地域生活をまるごと支える
              「大きな包括システム」の構築に挑戦し続けています。
            </p>
          </div>
          <div>
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
              alt="私たちの姿勢を表すイメージ"
              className="w-full h-[220px] md:h-[280px] object-cover rounded-lg"
            />
          </div>
        </div>
      </Section>

      <Section eyebrow="For Staff" title="従業員へ" className="bg-white">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div className="space-y-4 text-slate-600">
            <p>
              私たちは終身雇用を基本とし、地域同業他社より10％高い給与水準を目指します。
            </p>
            <p>
              利益は会社のためではなく、従業員の生活と未来を守るために使うことを大切にしています。
            </p>
          </div>
          <div>
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
              alt="従業員を支える環境のイメージ"
              className="w-full h-[220px] md:h-[280px] object-cover rounded-lg"
            />
          </div>
        </div>
      </Section>

      <Section eyebrow="For Customers" title="お客様へ" className="bg-white">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div className="space-y-4 text-slate-600">
            <p>私たちは「サービスは人そのもの」だと考えています。</p>
            <p>
              スタッフ一人ひとりが安心して働ける環境をつくることで、お客様にも安心・安全なサービスを届けることができると信じています。
            </p>
          </div>
          <div>
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1600&q=80"
              alt="お客様に寄り添うイメージ"
              className="w-full h-[220px] md:h-[280px] object-cover rounded-lg"
            />
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Values"
        title="大切にしていること"
        lead="挑戦と成長を続けるための姿勢を大切にしています。"
        className="bg-sage-50"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="group bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)] transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
            >
              <h3 className="transition-colors duration-300 group-hover:text-sage-700">
                {value.title}
              </h3>
              <p className="mt-4 text-sm text-slate-600">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
