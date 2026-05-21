export default function Positioning() {
  return (
    <section className="py-28 md:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Image side */}
          <div className="reveal order-2 md:order-1 relative">
            <div className="aspect-square overflow-hidden bg-gray-100">
              <img
                src="https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=900&q=80"
                alt="Retail experience"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div
              className="absolute -bottom-6 -right-6 w-32 h-32"
              style={{ background: '#C8A96E', opacity: 0.12 }}
            />
            <div
              className="absolute top-6 left-6 px-4 py-3 bg-white shadow-lg"
              style={{ borderLeft: '3px solid #C8A96E' }}
            >
              <div className="text-xs font-semibold text-gray-500 tracking-wide uppercase mb-1">
                Our Edge
              </div>
              <div className="text-sm font-bold text-black">
                Strategy + Production
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="order-1 md:order-2">
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="h-px w-8" style={{ background: '#C8A96E' }} />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400">
                Our Positioning
              </span>
            </div>

            <h2
              className="reveal reveal-delay-1 text-4xl md:text-5xl font-black leading-tight tracking-tight mb-8"
              style={{ color: '#0a0a0a' }}
            >
              We bridge the gap<br />
              between{' '}
              <span style={{ color: '#C8A96E' }}>brands</span>
              {' '}and<br />
              <span style={{ color: '#C8A96E' }}>consumers.</span>
            </h2>

            <div className="reveal reveal-delay-2 space-y-6">
              <p className="text-gray-600 text-base leading-relaxed">
                Most agencies are good at either strategy or production. We're built for both —
                and that's our unfair advantage. When the team that shaped the strategy is also
                the team executing it, nothing gets lost in translation.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                The result: retail experiences that are not only visually compelling but
                commercially effective — designed to move product, build loyalty, and grow
                your brand at every consumer touchpoint.
              </p>
            </div>

            {/* Differentiators */}
            <div className="reveal reveal-delay-3 mt-10 space-y-4">
              {[
                'Cohesive strategy-to-production delivery',
                'Omnichannel retail expertise',
                'Decade of interior + marketing experience',
                'B2B specialists for MNCs and SMEs',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div
                    className="mt-1.5 w-4 h-4 flex-shrink-0 flex items-center justify-center"
                    style={{ background: '#C8A96E' }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
