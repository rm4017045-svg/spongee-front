import Link from 'next/link';

export default function OurStorySection() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto mb-4 border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-[28px] md:text-[48px] font-bold text-gray-900 mb-8 text-center">
          Our Story
        </h2>
        
        <div className="prose prose-lg text-center max-w-none text-gray-700 leading-relaxed">
          <p className="text-lg md:text-xl mb-6">
            Spongee began with a real-life frustration—one we&apos;ve all felt. You need a car wash, 
            but it&apos;s either overpriced, inconvenient, or just not worth the hassle. Meanwhile, 
            local car washes sit empty during their quietest hours, losing out on potential business. 
            We thought: <em className="italic text-gray-900">There has to be a better way.</em>
          </p>
          
          <p className="text-lg md:text-xl mb-8 font-bold italic text-gray-900">
            So we built one.
          </p>
        </div>
        
        <div className="text-center">
          <Link 
            href="/our-story"
            className="inline-block bg-main hover:bg-purple-600 text-white font-semibold py-3 px-8 rounded-md transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Read more
          </Link>
        </div>
      </div>
    </section>
  )
}