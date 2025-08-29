import { BadgeDollarSign, CalendarDays, CarFront, CircleCheck, Rocket, ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Select Time & Location",
      description: "PCX - colot",
      icon: CalendarDays,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 2,
      title: "Confirm Details",
      description: "Enter details",
      icon: CircleCheck,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 3,
      title: "Spongee shine delivered",
      description: "",
      icon: CarFront ,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 4,
      title: "Fast booking",
      description: "",
      icon: Rocket,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 5,
      title: "Trusted professionals",
      description: "",
      icon: ShieldCheck,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 6,
      title: "Affordable Rates",
      description: "",
      icon: BadgeDollarSign ,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 mt-[100px] px-4 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-[28px] md:text-[48px] font-bold text-center text-gray-900 mb-16">
          How It Works
        </h2>
        
        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div key={step.number} className="text-center group">
                {/* Icon Container */}
                <div className={`w-20 h-20 ${step.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <IconComponent className={`w-10 h-10 ${step.iconColor}`} strokeWidth={1.5} />
                </div>
                
                {/* Step Number and Title */}
                <h3 className="font-open-sans text-xl !font-semibold text-gray-900 mb-3">
                  {step.number}. {step.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}