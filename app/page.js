import HeroBanner from "./components/landing/HeroBanner";
import PopularServices from "./components/landing/PopularServices";
import HowItWorks from "./components/landing/HowItWorks";
import WhySpongee from "./components/landing/WhyUs";
import FeaturesSection from "./components/landing/Features";
import TrustedBySection from "./components/landing/TrustedBy";
import CustomerTestimonials from "./components/landing/Testimonials";

export default function Home() {
  return (
    <div>
      <main>
        <HeroBanner />
        <HowItWorks />
        <PopularServices />
        <WhySpongee />
        <FeaturesSection />
        <TrustedBySection />
        <CustomerTestimonials />
      </main>
    </div>
  );
}
