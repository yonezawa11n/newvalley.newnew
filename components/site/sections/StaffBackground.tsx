import Section from "@/components/site/Section";
import { staffBackgroundText } from "@/app/data/staff";

export default function StaffBackground() {
  return (
    <Section
      eyebrow="Background"
      title="スタッフの背景"
      lead="多様な専門性が集まり、穏やかな支援を形づくります。"
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="space-y-5 text-slate-600">
          {staffBackgroundText.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <div>
          {/* TODO: ここを実際の写真URLに差し替え */}
          <img
            src="/images/staff/staff-background.jpg"
            alt="スタッフのミーティング"
            className="w-full h-[260px] md:h-[320px] object-cover rounded-lg"
          />
        </div>
      </div>
    </Section>
  );
}
