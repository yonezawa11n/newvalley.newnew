import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import { facilities, services } from "@/app/data/site";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="bg-sage-50">
      <PageHero
        eyebrow="Services"
        title="事業一覧"
        lead="一人ひとりの生活リズムに合わせた支援を、複数の事業で提供しています。"
        image="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=80"
        imageAlt="穏やかなケアのイメージ"
      />

      <Section
        eyebrow="Programs"
        title="提供している支援"
        lead="生活と仕事の両面から、やさしく支えます。"
        className="bg-white"
      >
        <div className="space-y-10">
          {services.map((service) => (
            <div
              key={service.slug}
              id={service.slug}
              className="group grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center bg-sage-50/70 rounded-xl p-6 md:p-8 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
            >
              {/* TODO: ここを実際の写真URLに差し替え */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[220px] md:h-[260px] object-cover rounded-lg soft-fade-in transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
              <div>
                <h3>{service.title}</h3>
                <p className="mt-3 text-sm text-slate-600 whitespace-pre-line">
                  {service.summary}
                </p>
                <p className="mt-4 text-sm text-slate-600">{service.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Facilities"
        title="事業所"
        lead="各事業所で提供しているサービスと特徴をご紹介します。"
        className="bg-sage-50"
      >
        <div id="facilities" className="grid gap-6 lg:grid-cols-3">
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
                className="w-full h-40 object-cover rounded-lg transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
