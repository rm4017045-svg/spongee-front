import { Check } from "lucide-react";

export default function WhySpongee() {
  const features = [
    {
      title: "Unbeatable Off-Peak Prices.",
      description: "Premium clean, half the price.",
    },
    {
      title: "Seamless & Trusted Booking.",
      description: "Find a guaranteed, quality wash in just a few taps.",
    },
    {
      title: "The UK's First Smart Wash.",
      description: "The future of convenient, savvy car care.",
    },
    {
      title: "Your Secret to Exclusive Deals.",
      description: "Unlock savings you can't get anywhere else.",
    },
  ];

  return (
    <section className="py-16 px-4 bg-purple-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-[28px] md:text-[48px] font-bold text-center text-gray-900 mb-12">
          Why Spongee?
        </h2>

        {/* Features List */}
        <div className="flex flex-col lg:flex-row items-center gap-8 justify-between">
          <div className="grid grid-cols-1 md:grid-cols-1 items-baseline space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 group">
                {/* Check Icon */}
                <div className="flex-shrink-0 w-8 h-8 bg-[#7338f1] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>

                {/* Feature Text */}
                <div className="text-lg text-gray-700 leading-relaxed">
                  <span className="font-bold">{feature.title}</span>{" "}
                  {feature.description}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row h-[200px] w-full gap-3 justify-center lg:justify-end">
            <button className="bg-white h-full text-[#7338f1] font-semibold py-4 px-8 rounded-2xl transition-colors duration-300 shadow-2xl hover:shadow-xl">
              <div className="text-center">
                <div className="text-lg">DON THAY</div>
                <div className="text-sm text-black opacity-90">
                  Leeath prices aviatys
                </div>
              </div>
            </button>
            <button className="bg-[#7338f1] h-full  text-white font-semibold py-4 px-8 rounded-2xl transition-colors duration-300 shadow-lg hover:shadow-xl">
              <div className="text-center">
                <div className="text-lg">DON THAY</div>
                <div className="text-sm opacity-90">Leeath prices aviatys</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
