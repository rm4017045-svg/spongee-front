import Image from "next/image";

export default function Whyspongee() {

  return (
    <section className="relative max-w-6xl mx-auto pt-16 px-4 overflow-hidden">
      <div className="absolute bottom-0 left-[56%] w-1/2 h-ful">
        <Image
          src="/phone.png"
          alt="wave"
          width={208}
          height={350}
        />
      </div>

      <div className="flex gap-8 justify-between">
        {/* Section Title */}
        <div>
          <h2 className="text-[28px] md:text-[40px] font-bold text-gray-900">
            Why spongee?
          </h2>
          {/* Features List */}
          <div className="flex flex-col lg:flex-row items-center gap-8 justify-between">
            <div className="grid grid-cols-1 items-baseline space-y-6">
              <p className="text-[18px] max-w-[500px] pt-2 pb-8">
                We started with a simple frustration, car washes were either
                synchronized or inconvenient. Meanwhile local washes at empty.
                spongee connects you to trusted local washes at unbeatable
                off-peak prices.
              </p>
            </div>
          </div>
        </div>

        {/* Empty div taking full height */}
        <div className="flex flex-col sm:flex-row w-full self-stretch bg-third/10 gap-3 justify-center lg:justify-end rounded-tr-3xl"></div>
      </div>
      <div className="bg-fourth text-white text-2xl font-semibold py-4 px-6 rounded-b-3xl">
        Join spongee, Was Smarter.
      </div>
    </section>
  );
}
