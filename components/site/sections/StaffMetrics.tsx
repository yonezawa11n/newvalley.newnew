import Section from "@/components/site/Section";
import DonutChart from "@/components/site/charts/DonutChart";
import BarChart from "@/components/site/charts/BarChart";
import { staffMetrics } from "@/app/data/staff";

export default function StaffMetrics() {
  return (
    <Section
      eyebrow="Numbers"
      title="数字で見るNewValley"
      lead="データから見る、スタッフの構成と働き方の特徴です。"
      className="bg-sage-50"
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <h3 className="text-base md:text-lg">男女比</h3>
          <div className="mt-6 space-y-4">
            <p className="text-2xl md:text-3xl font-semibold text-slate-900">
              {staffMetrics.genderRatio[0].label} {staffMetrics.genderRatio[0].value}% / {staffMetrics.genderRatio[1].label} {staffMetrics.genderRatio[1].value}%
            </p>
            <BarChart
              ariaLabel="男女比の横棒グラフ"
              items={staffMetrics.genderRatio.map((group) => ({
                label: group.label,
                value: group.value,
                colorClass: group.label === "女性" ? "bg-sage-600" : "bg-sage-400",
              }))}
            />
            <p className="text-sm text-slate-600">
              女性スタッフが多く、落ち着いた雰囲気の職場です。
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <h3 className="text-base md:text-lg">年代構成</h3>
          <div className="mt-6 space-y-4">
            <p className="text-2xl md:text-3xl font-semibold text-slate-900">
              平均年齢 {staffMetrics.averageAge}歳
            </p>
            <BarChart
              ariaLabel="年代構成の横棒グラフ"
              items={staffMetrics.ageGroups.map((group) => ({
                label: group.label,
                value: group.value,
                colorClass:
                  group.label === "30代" || group.label === "40代"
                    ? "bg-sage-600"
                    : "bg-sage-400",
              }))}
            />
            <p className="text-sm text-slate-600">
              30〜40代を中心に、経験と柔軟さを兼ね備えたチームです。
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <h3 className="text-base md:text-lg">平均勤続年数</h3>
          <p className="mt-6 text-4xl md:text-5xl font-semibold text-sage-700">
            {staffMetrics.averageTenure}
          </p>
          <p className="mt-3 text-sm text-slate-600">
            穏やかな職場づくりとチーム連携を大切にしています。
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <h3 className="text-base md:text-lg">勤続年数分布</h3>
          <div className="mt-6">
            <BarChart
              ariaLabel="勤続年数分布の横棒グラフ"
              items={staffMetrics.tenureDistribution}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
