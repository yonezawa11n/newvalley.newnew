import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import { facilities } from "@/app/data/site";
import { notFound } from "next/navigation";

type FacilityPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return facilities.map((facility) => ({ slug: facility.slug }));
}

export default function FacilityPage({ params }: FacilityPageProps) {
  const facility = facilities.find((item) => item.slug === params.slug);

  if (!facility) {
    notFound();
  }

  const snsLinks = facility.sns ?? [];
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    facility.address
  )}`;

  return (
    <main className="bg-sage-50">
      <PageHero
        eyebrow={facility.type}
        title={facility.name}
        lead={facility.description}
        image={facility.image}
        imageAlt={facility.name}
        imageFooter={
          !!snsLinks.length && (
            <div className="flex flex-wrap gap-2">
              {snsLinks.map((item) => {
                const isInstagram = item.label.toLowerCase().includes("instagram");
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-sage-200 bg-white px-2.5 py-2 text-xs font-medium text-sage-700 hover:text-sage-800"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-sage-50 text-sage-700">
                      {isInstagram ? (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="3" y="3" width="18" height="18" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle cx="17" cy="7" r="1" />
                        </svg>
                      ) : (
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M15 7h3a2 2 0 0 1 2 2v3" />
                          <path d="M9 17H6a2 2 0 0 1-2-2v-3" />
                          <path d="M8 12l8-8" />
                        </svg>
                      )}
                    </span>
                    {item.label} ここをクリック
                  </a>
                );
              })}
            </div>
          )
        }
      />

      <Section
        eyebrow="Overview"
        title="概要"
        lead="ゆったりとした空間と、丁寧な関わりを大切にしています。"
        className="bg-white"
      >
        <div className="max-w-3xl text-slate-600">
          <div className="space-y-4 text-slate-600">
            <p>
              {facility.name}は、{facility.area}にある{facility.type}
              の拠点です。白を基調とした空間で、落ち着いた時間を過ごしていただけます。
            </p>
            <p>
              スタッフ一同、日々の小さな変化を大切にしながら、安心できる支援を行っています。
            </p>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Features"
        title="特徴"
        lead="ゆとりと安心を感じるポイントをご紹介します。"
        className="bg-sage-50"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {facility.features.map((feature) => (
            <div
              key={feature}
              className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
            >
              <h3>{feature}</h3>
              <p className="mt-3 text-sm text-slate-600">
                日々の支援に取り入れている大切な要素です。
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Gallery"
        title="ギャラリー"
        lead="施設の雰囲気が伝わる写真をご覧ください。"
        className="bg-white"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {facility.gallery.map((image) => (
            <div key={image} className="overflow-hidden rounded-lg">
              {/* TODO: ここを実際の写真URLに差し替え */}
              <img
                src={image}
                alt={`${facility.name}の写真`}
                className="w-full h-48 object-cover transition-transform duration-300 ease-out motion-safe:hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Information"
        title="施設情報"
        lead="所在地や連絡先などの基本情報です。"
        className="bg-sage-50"
      >
        <div className="bg-white rounded-xl p-6 shadow-[0_1px_8px_rgba(0,0,0,0.05)] space-y-5">
          <ul className="space-y-3 text-sm text-slate-600">
            <li>施設名: {facility.name}</li>
            <li>所在地: {facility.address}</li>
            <li>
              地図:{" "}
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sage-700 hover:text-sage-800 underline underline-offset-2"
              >
                Googleマップで見る
              </a>
            </li>
            <li>電話: {facility.phone}</li>
            <li>営業時間: {facility.hours}</li>
            <li>{facility.capacity}</li>
          </ul>
          {facility.mapEmbedUrl ? (
            <div className="overflow-hidden rounded-lg border border-sage-100">
              <iframe
                src={facility.mapEmbedUrl}
                title={`${facility.name}の地図`}
                className="w-full h-64"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : null}
        </div>
      </Section>
    </main>
  );
}
