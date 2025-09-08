import Image from "next/image";
import Link from "next/link";

export default function OurStorySection() {
  return (
    <section className="relative py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto mb-4 border-t border-gray-200">
      <div className="absolute bottom-[5%] left-[-35%] inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,_#dcd8fd,_transparent_50%)] blur-3xl"></div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div>
          <Image
            className="rounded-[20%_3%]"
            src="/story-phone.jpeg"
            alt="wave"
            width={350}
            height={350}
          />
        </div>
        <div>
          <h2 className="text-[28px] md:text-[48px] font-bold text-main mb-8 text-center md:text-left">
            Our Story
          </h2>

          <div className="prose prose-lg  max-w-none text-gray-800 leading-relaxed text-center md:text-left">
            <p className="text-lg md:text-xl mb-6 ![line-height:1.6]">
              <span className="font-semibold">
                spongee began with a real-life frustration—one
              </span>{" "}
              we&apos;ve all felt. You need a car wash, but it&apos;s either
              overpriced, inconvenient, or just not worth the hassle. Meanwhile,
              local car washes sit empty during their quietest hours, losing out
              on potential business. We thought:{" "}
              <em className="italic text-gray-900">
                There has to be a better way.
              </em>
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <Link
              href="/our-story"
              className="inline-block bg-[#6b1cf3] hover:bg-purple-600 text-white font-semibold py-3 px-8 rounded-md transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Read more
            </Link>
            <p className="text-black text-sm">
              Or visit our{" "}
              <a href="#" className="text-[#6b1cf3] font-semibold">
                FAQs
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
