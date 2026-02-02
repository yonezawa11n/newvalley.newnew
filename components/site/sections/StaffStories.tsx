import Section from "@/components/site/Section";
import { staffStories } from "@/app/data/staff";

export default function StaffStories() {
  if (!staffStories.length) {
    return null;
  }

  return (
    <Section
      eyebrow="Stories"
      title="経験ストーリー"
      lead="現場で生まれる小さな出来事から、支援の姿勢が見えてきます。"
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {staffStories.map((story) => (
          <div
            key={story.title}
            className="bg-sage-50/70 rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
          >
            <h3>{story.title}</h3>
            <p className="mt-2 text-sm text-sage-700">{story.meta}</p>
            <p className="mt-4 text-sm text-slate-600">{story.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
