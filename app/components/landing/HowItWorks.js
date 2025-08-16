import { Calendar, CreditCard, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Choose Your Wash",
      description: "Select service, date & time",
      icon: Calendar,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 2,
      title: "Confirm & Pay",
      description: "Secure checkout via Stripe",
      icon: CreditCard,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    },
    {
      number: 3,
      title: "We Wash & You Shine",
      description: "Your car is pampered by trusted partners",
      icon: Sparkles,
      bgColor: "bg-[#7338f1]",
      iconColor: "text-white"
    }
  ];

  return (
    <section className="py-16 mt-[100px] px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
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
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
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