import Image from "next/image";
import { CalendarDays, CarFront, CreditCard } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Choose your car wash",
      description: "Pick from one of our trusted providers.",
      icon: CalendarDays,
      bgColor: "none",
      iconColor: "text-second",
    },
    {
      number: 2,
      title: "Confirm & Pay",
      description: "Book instantly with our secure payment.",
      icon: CreditCard,
      bgColor: "none",
      iconColor: "text-second",
    },
    {
      number: 3,
      title: "Let the secret begin",
      description: "Drive in and let Spongee work its magic.",
      icon: CarFront,
      bgColor: "none",
      iconColor: "text-second",
    },
  ];

  return (
    <section className="relative max-w-7xl mx-auto py-16 mt-[100px] px-4">
      <div className="absolute top-0 right-0 w-96 h-96 translate-x-1/2 -translate-y-1/2 -z-10 bg-[radial-gradient(circle,_#c3c1f9_0%,_transparent_70%)] blur-3xl"></div>
      <div className="absolute top-0 right-0 w-96 h-96 translate-x-1/2 -translate-y-1/2 -z-10 bg-[radial-gradient(circle,_#c3c1f9_0%,_transparent_70%)] blur-3xl"></div>

      {/* Top Left Corner Shadow */}

      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-[32px] md:text-[48px] font-bold text-center text-main mb-20">
          How It Works
        </h2>

        {/* Steps Grid */}
        <div className="relative grid md:grid-cols-3 gap-12 lg:gap-16">

          {/* Bottom Left Corner Shadow */}
          <div className="absolute bottom-0 left-0 w-96 h-96 -translate-x-1/2 translate-y-1/2 z-10 bg-[radial-gradient(circle,_#c3c1f9_0%,_transparent_90%)] blur-3xl"></div>

          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center bg-white group how-it-works-card z-11"
            >
              {/* Number Circle */}
              <div className="w-16 h-16 bg-eighth rounded-full flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                <span className="text-white text-2xl font-bold">
                  {step.number}
                </span>
              </div>

              {/* Step Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-gray-800 text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
