import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import { staffMembers } from "@/app/data/staff";
import { notFound } from "next/navigation";

type StaffPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return staffMembers.map((member) => ({ slug: member.slug }));
}

export default function StaffDetailPage({ params }: StaffPageProps) {
  const member = staffMembers.find((item) => item.slug === params.slug);

  if (!member) {
    notFound();
  }

  return (
    <main className="bg-sage-50">
      <PageHero
        eyebrow="Staff"
        title={member.name}
        lead={member.comment}
        image={member.image}
        imageAlt={member.name}
      />

      <Section
        eyebrow="Profile"
        title="プロフィール"
        lead="担当や働き方をご紹介します。"
        className="bg-white"
      >
        <div className="bg-sage-50/70 rounded-xl p-6 max-w-2xl text-slate-600 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <ul className="space-y-3 text-sm">
            <li>所属・職種: {member.department ?? member.role}</li>
            <li>入社: {member.joined ?? member.years}</li>
            {member.career && <li>経歴: {member.career}</li>}
          </ul>
        </div>
      </Section>

      <Section
        eyebrow="Message"
        title="メッセージ"
        lead="スタッフからのひとことです。"
        className="bg-sage-50"
      >
        <div className="max-w-3xl text-slate-600">
          <p className="whitespace-pre-line">{member.message ?? member.comment}</p>
        </div>
      </Section>

      {member.values?.length ? (
        <Section
          eyebrow="Values"
          title="大切にしていること"
          lead="日々の関わりで大切にしている姿勢です。"
          className="bg-white"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {member.values.map((value) => (
              <div
                key={value}
                className="bg-sage-50/70 rounded-xl p-4 text-sm text-slate-600 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
              >
                {value}
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {member.management?.length ? (
        <Section
          eyebrow="Management"
          title="管理者として心がけていること"
          lead="チーム全体の安心につながる取り組みです。"
          className="bg-sage-50"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {member.management.map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl p-4 text-sm text-slate-600 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
              >
                {item}
              </div>
            ))}
          </div>
        </Section>
      ) : null}
    </main>
  );
}
