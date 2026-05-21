const services = [
  {
    number: '01',
    title: 'Retail Experience Design',
    desc: 'End-to-end design of retail spaces and customer touchpoints that guide the shopper journey and drive purchase decisions.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="2" y="8" width="24" height="16" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 8V6a6 6 0 0 1 12 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 16h8M14 13v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Brand Strategy',
    desc: 'Positioning, messaging architecture, and go-to-market planning that gives your brand a clear competitive edge in the retail landscape.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 7v7l5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Visual Identity',
    desc: 'Logos, colour systems, typography, and brand guidelines crafted to communicate your brand\'s personality across all retail contexts.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="10" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="20" cy="18" r="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 14l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Retail Interiors',
    desc: 'Spatial design and fit-out concepts for showrooms, flagship stores, and pop-ups that turn browsers into buyers.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 22V10l10-6 10 6v12H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M10 22v-6h8v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '05',
    title: 'POSM',
    desc: 'Point-of-sale and marketing materials — from shelf talkers and wobblers to large-format displays — designed to stop shoppers in their tracks.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="20" height="15" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 24h8M14 19v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Product Displays',
    desc: 'Custom display systems, fixtures, and presentation solutions designed to showcase products at their best on the retail floor.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="12" width="16" height="11" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 16h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 12V8a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: '07',
    title: '3D Renderings',
    desc: 'Photorealistic 3D visualisations for client presentations, pitches, and pre-production sign-off — reducing costly revisions.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4l10 6v8l-10 6L4 18V10l10-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M14 4v16M4 10l10 6 10-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: '08',
    title: 'Brand Campaigns',
    desc: 'Integrated retail and trade marketing campaigns — from in-store activations to omnichannel promotions — that amplify brand presence.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 18l6-8 5 4 4-5 5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="22" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-36 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <div className="reveal flex items-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: '#C8A96E' }} />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400">
              What We Do
            </span>
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-black text-black leading-tight tracking-tight mb-6">
            Full-spectrum retail<br />design services.
          </h2>
          <p className="reveal reveal-delay-2 text-gray-500 text-base leading-relaxed">
            From brand positioning to physical retail environments — we handle every dimension
            of the retail experience under one roof.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200">
          {services.map((service, i) => (
            <div
              key={service.number}
              className={`reveal bg-white p-8 group hover:bg-black transition-colors duration-300 cursor-default reveal-delay-${Math.min(i + 1, 8)}`}
            >
              <div
                className="mb-6 text-gray-300 group-hover:text-white transition-colors duration-300"
                style={{ color: undefined }}
              >
                <span
                  className="text-gray-300 group-hover:text-white transition-colors duration-300"
                  style={{}}
                >
                  {service.icon}
                </span>
              </div>
              <div
                className="text-xs font-semibold tracking-[0.2em] mb-3 transition-colors duration-300"
                style={{ color: '#C8A96E' }}
              >
                {service.number}
              </div>
              <h3 className="text-base font-bold text-black group-hover:text-white mb-3 leading-snug transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-300 leading-relaxed transition-colors duration-300">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
