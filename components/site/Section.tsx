import Container from "@/components/site/Container";
import FadeInSection from "@/components/site/FadeInSection";
import { ReactNode } from "react";

type SectionProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({
  eyebrow,
  title,
  lead,
  children,
  className = "",
}: SectionProps) {
  return (
    <section className={`py-16 md:py-24 ${className}`.trim()}>
      <Container>
        <FadeInSection>
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-sage-600">
                {eyebrow}
              </p>
            )}
            <h2 className="mt-3">{title}</h2>
            {lead && <p className="mt-4 text-base md:text-lg">{lead}</p>}
          </div>
          <div className="mt-10 md:mt-12">{children}</div>
        </FadeInSection>
      </Container>
    </section>
  );
}
