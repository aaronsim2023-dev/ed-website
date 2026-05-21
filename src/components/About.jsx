export default function About() {
  return (
    <section id="about" className="py-28 md:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left: text */}
          <div>
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="h-px w-8" style={{ background: '#C8A96E' }} />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400">
                About ED98
              </span>
            </div>

            <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-black text-black leading-tight tracking-tight mb-8">
              Strategy meets<br />
              <span style={{ color: '#C8A96E' }}>production.</span>
            </h2>

            <div className="reveal reveal-delay-2 space-y-5 text-gray-600 text-base leading-relaxed">
              <p>
                ED98 is a Singapore-based retail experience design agency founded in 2018.
                We work with MNCs and SMEs who need more than just good-looking design —
                they need retail experiences that convert.
              </p>
              <p>
                Our multi-disciplinary team brings over a decade of combined expertise
                across interior design, retail marketing, and brand strategy. What sets us
                apart: we're equally fluent in strategic thinking and hands-on production,
                making us a true one-stop partner from concept to completion.
              </p>
              <p>
                We've partnered with global brands including GROHE, Geberit, Dyson,
                and V-Kool — delivering cohesive retail environments and campaigns
                that connect brands with their audiences at every touchpoint.
              </p>
            </div>

            <div className="reveal reveal-delay-3 mt-10 flex flex-wrap gap-3">
              {['Strategy + Production', 'One-Stop Partner', 'B2B Specialists', 'Singapore-Based'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 text-xs font-semibold tracking-wide uppercase border border-gray-200 text-gray-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: image + callout card */}
          <div className="reveal reveal-delay-2 relative">
            <div className="aspect-[4/5] overflow-hidden bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80"
                alt="ED98 studio"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Floating card */}
            <div
              className="absolute -bottom-6 -left-6 md:-left-10 bg-white p-6 shadow-xl max-w-[220px]"
              style={{ borderTop: '3px solid #C8A96E' }}
            >
              <div className="text-4xl font-black text-black mb-1">2018</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Founded in Singapore</div>
            </div>

            {/* Accent square */}
            <div
              className="absolute -top-4 -right-4 w-24 h-24 z-[-1]"
              style={{ background: '#C8A96E', opacity: 0.15 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
