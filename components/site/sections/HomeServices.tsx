import Link from "next/link";
import Section from "@/components/site/Section";
import { services } from "@/app/data/site";

export default function HomeServices() {
  return (
    <Section
      eyebrow="Services"
      title="事業一覧"
      lead="暮らしを支える4つの事業を展開しています。"
      className="bg-white"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.title}
            href="/services"
            className="group bg-sage-50/60 rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)] flex flex-col"
          >
          <div
            className="flex flex-col"
          >
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-40 object-cover rounded-lg soft-fade-in transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
            <h3 className="mt-6">{service.title}</h3>
            <p className="mt-3 text-sm text-slate-600 whitespace-pre-line">
              {service.summary}
            </p>
            <p className="mt-4 text-sm text-slate-600">{service.detail}</p>
            <span className="mt-6 text-sm font-semibold text-sage-700 group-hover:text-sage-800">
              詳しく見る
            </span>
          </div>
        </Link>
        ))}
      </div>
    </Section>
  );
}
