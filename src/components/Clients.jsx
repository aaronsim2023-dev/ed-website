const clients = [
  { name: 'GROHE', category: 'Premium Sanitary' },
  { name: 'Geberit', category: 'Sanitary Systems' },
  { name: 'Dyson', category: 'Consumer Electronics' },
  { name: 'V-Kool', category: 'Window Films' },
  { name: 'Local MNC', category: 'Retail Brand' },
  { name: 'Singapore SME', category: 'Consumer Brand' },
];

const testimonial = {
  quote:
    'ED98 understood our brand positioning from day one and translated it into a showroom experience that consistently impresses our trade clients. The strategic thinking behind the design is what truly differentiates them.',
  author: 'Regional Marketing Director',
  company: 'Global Sanitary Brand',
};

export default function Clients() {
  return (
    <section id="clients" className="py-28 md:py-36 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="reveal flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-8" style={{ background: '#C8A96E' }} />
            <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400">
              Our Clients
            </span>
            <div className="h-px w-8" style={{ background: '#C8A96E' }} />
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-black text-black leading-tight tracking-tight mb-6">
            Trusted by brands<br />that demand more.
          </h2>
          <p className="reveal reveal-delay-2 text-gray-500 text-base leading-relaxed">
            We've partnered with leading MNCs and ambitious SMEs across Singapore
            and the region to elevate their retail presence.
          </p>
        </div>

        {/* Client logo strip */}
        <div className="reveal grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-gray-200 mb-20">
          {clients.map((client, i) => (
            <div
              key={client.name}
              className={`bg-white flex flex-col items-center justify-center py-10 px-6 group hover:bg-black transition-colors duration-300 reveal-delay-${i + 1}`}
            >
              <div className="text-xl font-black text-black group-hover:text-white transition-colors duration-300 tracking-tight mb-1">
                {client.name}
              </div>
              <div className="text-xs text-gray-400 group-hover:text-gray-500 transition-colors duration-300 text-center">
                {client.category}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="reveal max-w-3xl mx-auto text-center">
          <div
            className="text-5xl font-serif mb-6 leading-none"
            style={{ color: '#C8A96E' }}
          >
            &ldquo;
          </div>
          <blockquote className="text-xl md:text-2xl font-light text-gray-700 leading-relaxed mb-8 italic">
            {testimonial.quote}
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-8 bg-gray-300" />
            <div className="text-center">
              <div className="text-sm font-bold text-black">{testimonial.author}</div>
              <div className="text-xs text-gray-500">{testimonial.company}</div>
            </div>
            <div className="h-px w-8 bg-gray-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
