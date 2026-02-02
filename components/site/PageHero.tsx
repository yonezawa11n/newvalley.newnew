import type { ReactNode } from "react";
import Container from "@/components/site/Container";
import FadeInSection from "@/components/site/FadeInSection";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  imageFooter?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  children,
  imageFooter,
}: PageHeroProps) {
  return (
    <section className="pt-10 md:pt-16 pb-14 md:pb-20 bg-white">
      <Container>
        <FadeInSection>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
            <div>
              {eyebrow && (
                <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-sage-600">
                  {eyebrow}
                </p>
              )}
              <h1 className="mt-3">{title}</h1>
              <p className="mt-5 text-base md:text-lg text-slate-600">{lead}</p>
              {children && <div className="mt-4">{children}</div>}
            </div>
            <div className="relative">
              {/* TODO: ここを実際の写真URLに差し替え */}
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-[280px] md:h-[360px] object-cover rounded-xl"
              />
              {imageFooter && <div className="mt-3">{imageFooter}</div>}
            </div>
          </div>
        </FadeInSection>
      </Container>
    </section>
  );
}
