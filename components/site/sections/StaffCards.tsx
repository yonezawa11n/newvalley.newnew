import Link from "next/link";
import Section from "@/components/site/Section";
import { staffMembers } from "@/app/data/staff";

export default function StaffCards() {
  return (
    <Section
      eyebrow="Members"
      title="スタッフ紹介"
      lead="現場で活躍するスタッフの声をお届けします。"
      className="bg-sage-50"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {staffMembers.map((member) => (
          <Link
            key={member.name}
            href={`/staff/${member.slug}`}
            className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition-shadow"
          >
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h3 className="mt-5">{member.name}</h3>
            <p className="mt-1 text-sm text-sage-700">{member.role}</p>
            <p className="mt-3 text-sm text-slate-600">{member.years}</p>
            <p className="mt-4 text-sm text-slate-600">{member.comment}</p>
            <span className="mt-5 inline-flex text-sm font-medium text-sage-700">
              詳しく見てみる
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
