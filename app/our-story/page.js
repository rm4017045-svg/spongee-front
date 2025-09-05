import { HandshakeIcon, LampCeiling, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata() {
  return {
    title: "Our Story - spongee",
    description:
      "Learn about how spongee started and our mission to revolutionize car washing in the UK.",
    openGraph: {
      title: "Our Story - spongee",
      description:
        "Learn about how spongee started and our mission to revolutionize car washing in the UK.",
      url: "https://spongee-front.vercel.app",
      site_name: "spongee",
      images: [
        {
          url: "/spongee-og.jpg",
          width: 1200,
          height: 630,
          alt: "spongee car wash booking platform",
        },
      ],
      locale: "en_US",
      type: "website",
    },
  };
}

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-white mt-[-10px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-main to-secondary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h1 className="text-[40px] md:text-[64px] lg:text-5xl xl:text-6xl font-bold mb-4 text-center">
            Our Story
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white text-center max-w-3xl mx-auto">
            How a simple frustration led to revolutionizing car care across the
            UK
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="w-full mb-4 flex justify-center">
            <Image src="/story.png" alt="purple car" width={200} height={200} />
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            {/* Opening Story */}
            <div className="text-lg md:text-xl space-y-6">
              <p>
                spongee began with a real-life frustration—one we&apos;ve all
                felt. You need a car wash, but it&apos;s either overpriced,
                inconvenient, or just not worth the hassle. Meanwhile, local car
                washes sit empty during their quietest hours, losing out on
                potential business. We thought:{" "}
                <em className="italic text-gray-900 font-medium">
                  There has to be a better way.
                </em>
              </p>

              <p className="text-2xl  italic font-bold text-main">
                So we built one.
              </p>
            </div>

            {/* Main Story Content */}
            <div className="mt-12 space-y-8 text-lg leading-relaxed">
              <p>
                spongee was created by a small team of everyday drivers and
                digital thinkers who wanted to make car care smarter—for
                everyone. We&apos;re proud to be the UK&apos;s first platform
                that connects drivers with trusted local car washes at
                unbeatable off-peak prices. It&apos;s a win-win: drivers save
                money, and car washes fill their downtime.
              </p>

              <p>
                But this isn&apos;t just about clean cars. It&apos;s about
                supporting local businesses, saving people time and money, and
                building a more connected, efficient way to care for our
                vehicles. With smart, location-based bookings and a mobile-first
                experience, spongee is here to make car washing effortless,
                affordable, and future-ready.
              </p>

              <div className="bg-purple-50 border-l-4 border-main p-6 my-8">
                <p className="text-xl font-semibold text-main mb-4">
                  We&apos;re not just a platform. We&apos;re a movement. And
                  we&apos;re just getting started.
                </p>
                <p className="text-lg text-main font-medium">
                  Welcome to spongee—your car&apos;s cleanest secret.
                </p>
              </div>

              {/* Mission Section */}
              <div className="mt-12 bg-gray-50 rounded-lg p-8">
                <h2 className="text-[28px] md:text-[48px]  text-center font-bold text-gray-900 mb-10">
                  Our Mission
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-main mb-3">
                      For Drivers
                    </h3>
                    <p className="text-gray-700">
                      Making car care accessible, affordable, and convenient. No
                      more overpriced washes or inconvenient timing—just quality
                      service when and where you need it.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-main mb-3">
                      For Businesses
                    </h3>
                    <p className="text-gray-700">
                      Helping local car washes maximize their potential by
                      filling quiet hours and connecting with new customers in
                      their community.
                    </p>
                  </div>
                </div>
              </div>

              {/* Values Section */}
              <div className="mt-12">
                <h2 className="text-[28px] md:text-[48px] font-bold text-gray-900 mb-6 text-center">
                  Our Values
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-6">
                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      {/* <span className="text-main text-xl font-bold">
                        🤝
                      </span> */}
                      <HandshakeIcon className="w-8 h-8 text-main" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Community First
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Supporting local businesses and building stronger
                      communities through smart connections.
                    </p>
                  </div>
                  <div className="text-center p-6">
                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <LampCeiling className="w-8 h-8 text-main" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Innovation
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Using technology to solve real problems and make life
                      easier for everyone.
                    </p>
                  </div>
                  <div className="text-center p-6">
                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShieldCheck className="w-8 h-8 text-main" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Quality
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Ensuring every wash meets our high standards and every
                      experience exceeds expectations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center bg-gradient-to-r from-main to-secondary text-white rounded-lg p-8">
            <h2 className="text-[28px] md:text-[48px] font-bold mb-4">
              Ready to join the movement?
            </h2>
            <p className="text-lg mb-6 text-purple-100">
              Experience the future of car care with spongee today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book-wash"
                className="flex items-center justify-center text-center bg-white text-[#7338f1] font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Book a Wash
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center text-center border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-secondary transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
