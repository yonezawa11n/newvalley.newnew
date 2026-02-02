import Link from "next/link";
import Section from "@/components/site/Section";
import { facilities } from "@/app/data/site";

export default function HomeFacilities() {
  return (
    <Section
      eyebrow="Facilities"
      title="事業所紹介"
      lead="暮らしを支える6つの拠点をご紹介します。"
      className="bg-sage-50"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {facilities.map((facility) => (
          <Link
            key={facility.slug}
            href={`/facilities/${facility.slug}`}
            className="group bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
          >
            {/* TODO: ここを実際の写真URLに差し替え */}
            <img
              src={facility.image}
              alt={facility.name}
              className="w-full h-44 object-cover rounded-lg transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-sage-600">
              {facility.type}
            </p>
            <h3 className="mt-2 text-base md:text-lg leading-snug">
              {facility.name}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{facility.area}</p>
            <p className="mt-4 text-sm text-slate-600">
              {facility.description}
            </p>
            <span className="mt-5 inline-flex text-sm font-semibold text-sage-700 group-hover:text-sage-800">
              詳細を見る
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
