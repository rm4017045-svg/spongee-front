import HeroBanner from "./components/landing/HeroBanner";
import PopularServices from "./components/landing/PopularServices";
import HowItWorks from "./components/landing/HowItWorks";
import Whyspongee from "./components/landing/WhyUs";
import JoinUs from "./components/landing/JoinUs";
import OurStorySection from "./components/landing/OurStorySection";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <main>
        <HeroBanner />
        <HowItWorks />
        <PopularServices />
        <Whyspongee />
        <JoinUs />
        <OurStorySection />
      </main>
    </div>
  );
}
