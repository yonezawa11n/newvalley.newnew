const numbers = [
  {
    value: "◯%",
    label: "未経験スタート",
    description: "未経験からスタート",
  },
  {
    value: "月◯時間",
    label: "平均残業",
    description: "残業時間の目安",
  },
  {
    value: "◯日/年",
    label: "有給取得",
    description: "年間有給取得日数",
  },
  {
    value: "◯%",
    label: "子育て世代",
    description: "子育て中のスタッフ",
  },
];

export default function NumbersSection() {
  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-12 md:mb-16">
          数字で見るNewValley
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {numbers.map((item, index) => (
            <div key={index} className="text-center bg-slate-50/30 rounded-xl p-6 border border-slate-100">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-2 leading-tight">
                {item.value}
              </div>
              <div className="text-sm md:text-base font-semibold text-slate-700 mb-1">
                {item.label}
              </div>
              <div className="text-xs md:text-sm text-slate-500">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
