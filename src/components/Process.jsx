const steps = [
  {
    number: '01',
    title: 'Discovery',
    desc: 'We deep-dive into your brand, category, competitive landscape, and target consumer. Stakeholder interviews, site visits, and market analysis form the foundation.',
    detail: '2–4 weeks',
  },
  {
    number: '02',
    title: 'Strategy',
    desc: 'From insights, we develop a retail experience strategy — defining positioning, customer journey mapping, and the creative direction that will guide all design decisions.',
    detail: '2–3 weeks',
  },
  {
    number: '03',
    title: 'Design',
    desc: 'Concept development, spatial planning, visual identity, and 3D visualisations. Multiple rounds of refinement until every detail aligns with strategy and brand standards.',
    detail: '4–8 weeks',
  },
  {
    number: '04',
    title: 'Production',
    desc: 'From approved designs to physical reality — vendor coordination, material sourcing, quality control, and on-site supervision to ensure zero compromise in execution.',
    detail: '4–12 weeks',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 md:py-36 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <div className="reveal flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: '#C8A96E' }} />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40">
              How We Work
            </span>
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-6">
            A proven process.<br />
            <span style={{ color: '#C8A96E' }}>Consistent results.</span>
          </h2>
          <p className="reveal reveal-delay-2 text-white/50 text-base leading-relaxed">
            Our structured four-phase approach ensures every project is grounded in
            research, driven by strategy, and delivered with production precision.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-white/10" />

          <div className="grid md:grid-cols-4 gap-12 md:gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className={`reveal reveal-delay-${i + 1} relative`}>
                {/* Step number with accent dot */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-12 h-12 flex items-center justify-center border border-white/10 relative"
                    style={{ background: 'rgba(200,169,110,0.1)' }}
                  >
                    <span className="text-sm font-bold" style={{ color: '#C8A96E' }}>
                      {step.number}
                    </span>
                  </div>
                  <div className="text-xs text-white/30 tracking-wide">{step.detail}</div>
                </div>

                <h3 className="text-xl font-black text-white mb-4">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div
          className="reveal mt-24 p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          style={{ background: 'rgba(200,169,110,0.08)', borderLeft: '3px solid #C8A96E' }}
        >
          <div>
            <h3 className="text-2xl font-black text-white mb-2">
              Ready to start your project?
            </h3>
            <p className="text-white/50 text-sm">
              Tell us about your retail challenge — we'll get back to you within 24 hours.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex-shrink-0 inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-black transition-opacity hover:opacity-90"
            style={{ background: '#C8A96E' }}
          >
            Let's Talk
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
