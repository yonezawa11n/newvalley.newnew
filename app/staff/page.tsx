import PageHero from "@/components/site/PageHero";
import StaffMetrics from "@/components/site/sections/StaffMetrics";
import StaffBackground from "@/components/site/sections/StaffBackground";
import StaffCards from "@/components/site/sections/StaffCards";
import StaffVoices from "@/components/site/sections/StaffVoices";
import StaffStories from "@/components/site/sections/StaffStories";

export default function StaffPage() {
  return (
    <main className="bg-sage-50">
      <PageHero
        eyebrow="Staff"
        title="スタッフ紹介"
        lead="現場を支えるスタッフの想いと人柄をご紹介します。"
        image="/images/staff/staff-hero.jpg"
        imageAlt="スタッフの様子"
      />

      <StaffCards />
      <StaffBackground />
      <StaffMetrics />
      <StaffVoices />
      <StaffStories />
    </main>
  );
}
