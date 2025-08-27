import HeroBanner from "./components/landing/HeroBanner";
import PopularServices from "./components/landing/PopularServices";
import HowItWorks from "./components/landing/HowItWorks";
import WhySpongee from "./components/landing/WhyUs";
import JoinUs from "./components/landing/JoinUs";
import OurStorySection from "./components/landing/OurStorySection";

export default function Home() {
  return (
    <div>
      <main>
        <HeroBanner />
        <HowItWorks />
        <PopularServices />
        <WhySpongee />
        <JoinUs />
        <OurStorySection />
      </main>
    </div>
  );
}
