import Section from "@/components/site/Section";

const staffHighlights = [
  {
    name: "新谷 陸斗",
    role: "訪問介護事業所（クラージュ）／訪問ヘルパー",
    message: "生活のリズムに寄り添い、安心できる支援を心がけています。",
  },
  {
    name: "鈴木 裕一郎",
    role: "放課後等デイサービス／管理者",
    message: "子どもたちが安心して過ごせる居場所づくりを大切にしています。",
  },
  {
    name: "新垣 優",
    role: "放課後等デイサービス／スタッフ",
    message: "一人ひとりの成長に寄り添う関わりを心がけています。",
  },
];

export default function HomeStaff() {
  return (
    <Section
      eyebrow="Staff"
      title="スタッフの想い"
      lead="安心とあたたかさをつくる人たちをご紹介します。"
      className="bg-white"
    >
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
        <div>
          <a
            href="/staff"
            className="block"
            aria-label="スタッフ紹介ページへ移動"
          >
            <img
              src="/images/staff/staff-hero.jpg"
              alt="スタッフのチームワーク"
              className="w-full h-[300px] md:h-[360px] object-cover rounded-xl"
            />
          </a>
        </div>
        <div className="space-y-6">
          {staffHighlights.map((staff) => (
            <div
              key={staff.name}
              className="bg-sage-50/70 rounded-lg p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
            >
              <h3>{staff.name}</h3>
              <p className="mt-1 text-sm text-sage-700">{staff.role}</p>
              <p className="mt-4 text-sm text-slate-600">{staff.message}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
