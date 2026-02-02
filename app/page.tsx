import HomeHero from "@/components/site/sections/HomeHero";
import HomeAbout from "@/components/site/sections/HomeAbout";
import HomeServices from "@/components/site/sections/HomeServices";
import HomeFacilities from "@/components/site/sections/HomeFacilities";
import HomeStaff from "@/components/site/sections/HomeStaff";
import HomeContact from "@/components/site/sections/HomeContact";
import FadeInSection from "@/components/site/FadeInSection";

export default function Home() {
  return (
    <main className="bg-sage-50">
      <FadeInSection>
        <HomeHero />
      </FadeInSection>
      <FadeInSection>
        <HomeAbout />
      </FadeInSection>
      <FadeInSection>
        <HomeServices />
      </FadeInSection>
      <FadeInSection>
        <HomeFacilities />
      </FadeInSection>
      <FadeInSection>
        <HomeStaff />
      </FadeInSection>
      <FadeInSection>
        <HomeContact />
      </FadeInSection>
    </main>
  );
}
