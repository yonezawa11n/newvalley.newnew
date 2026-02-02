import FadeInSection from "@/components/site/FadeInSection";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export default function Section({ title, children, id, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-12 md:py-16 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 md:mb-12">
            {title}
          </h2>
          <div className="prose prose-slate max-w-none">
            {children}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
