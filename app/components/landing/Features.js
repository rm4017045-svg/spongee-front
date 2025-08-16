import { MapPin, Sparkles } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Features */}
          <div className="space-y-8">
            {/* Smarter booking */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#7338f1]" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Smarter booking
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Quickly book teth furs wash after errstaxigers
                </p>
              </div>
            </div>

            {/* Affordable sparkle */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Sparkles
                  className="w-6 h-6 text-[#7338f1]"
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Affordable sparkle
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  DO SAY Spariffic stock craneo a
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - CTA Button */}
          <div className="flex h-full gap-3 justify-center md:justify-end">
            <button className="bg-white h-full text-[#7338f1] font-semibold py-4 px-8 rounded-2xl transition-colors duration-300 shadow-2xl hover:shadow-xl">
              <div className="text-center">
                <div className="text-lg">DON THAY</div>
                <div className="text-sm text-black opacity-90">Leeath prices aviatys</div>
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
