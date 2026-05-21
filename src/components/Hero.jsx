import { useEffect, useRef } from 'react';

export default function Hero() {
  const headlineRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (headlineRef.current) {
        headlineRef.current.style.opacity = '1';
        headlineRef.current.style.transform = 'translateY(0)';
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-black">
      {/* Background image overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=80"
          alt=""
          className="w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      </div>

      {/* Decorative grid */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32 pt-32">
        <div
          ref={headlineRef}
          style={{
            opacity: 0,
            transform: 'translateY(50px)',
            transition: 'opacity 1s ease, transform 1s ease',
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12" style={{ background: '#C8A96E' }} />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-white/60">
              Singapore · Est. 2018
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight mb-8 max-w-4xl">
            Retail<br />
            <span style={{ color: '#C8A96E' }}>Experience</span><br />
            Design.
          </h1>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed mb-12 font-light">
            We bridge the gap between brands and consumers through thoughtful,
            strategic retail experiences that drive results.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
              style={{ background: '#C8A96E' }}
            >
              View Our Work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white border border-white/30 hover:border-white/70 transition-all duration-300 hover:-translate-y-0.5"
            >
              Start a Project
            </a>
          </div>
        </div>

        {/* Stat strip */}
        <div
          className="mt-20 pt-8 border-t border-white/10 grid grid-cols-3 gap-8 max-w-lg"
          style={{
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 1s ease 0.6s, transform 1s ease 0.6s',
            animation: 'none',
          }}
          ref={(el) => {
            if (el) {
              setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              }, 700);
            }
          }}
        >
          {[
            { value: '7+', label: 'Years Experience' },
            { value: '50+', label: 'Projects Delivered' },
            { value: '20+', label: 'Brand Clients' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs text-white/50 tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60">
        <span className="text-white text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-white/40 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full"
            style={{
              height: '40%',
              background: '#C8A96E',
              animation: 'scrollIndicator 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollIndicator {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}
