import { Check } from 'lucide-react';

export default function WhySpongee() {
  const features = [
    "Hand-picked partners delivering top quality",
    "Transparent pricing with no hidden fees",
    "Eco-friendly detergents & water-saving options",
    "24/7 online booking & customer support"
  ];

  return (
    <section className="py-16 px-4 bg-purple-50">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Why Spongee?
        </h2>
        
        {/* Features List */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-baseline space-y-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-4 group">
              {/* Check Icon */}
              <div className="flex-shrink-0 w-8 h-8 bg-[#7338f1] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              
              {/* Feature Text */}
              <p className="text-lg text-gray-700 font-medium leading-relaxed">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}