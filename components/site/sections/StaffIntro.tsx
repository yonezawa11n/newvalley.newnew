import Section from "@/components/site/Section";
import { staffIntro } from "@/app/data/staff";

export default function StaffIntro() {
  return (
    <Section
      eyebrow="Staff"
      title={staffIntro.title}
      lead={staffIntro.lead}
      className="bg-white"
    >
      <div className="max-w-2xl text-slate-600">
        <p>
          訪問介護と放課後等デイサービスの現場で、日々の小さな変化に寄り添いながら
          支援を行っています。
        </p>
      </div>
    </Section>
  );
}
