const projects = [
  {
    id: 1,
    client: 'GROHE',
    title: 'Showroom Experience',
    category: 'Retail Interiors · Brand Strategy',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
  {
    id: 2,
    client: 'Dyson',
    title: 'Product Display System',
    category: 'Product Displays · POSM',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=80',
  },
  {
    id: 3,
    client: 'Geberit',
    title: 'Brand Campaign',
    category: 'Brand Campaigns · Visual Identity',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
  {
    id: 4,
    client: 'V-Kool',
    title: 'Retail Identity Refresh',
    category: 'Visual Identity · Retail Experience',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80',
  },
  {
    id: 5,
    client: 'Regional SME',
    title: 'Pop-up Store Design',
    category: 'Retail Interiors · 3D Renderings',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800&q=80',
  },
  {
    id: 6,
    client: 'Lifestyle Brand',
    title: 'Omnichannel Campaign',
    category: 'Brand Campaigns · Brand Strategy',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80',
  },
];

export default function Work() {
  return (
    <section id="work" className="py-28 md:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="h-px w-8" style={{ background: '#C8A96E' }} />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400">
                Selected Work
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-black text-black leading-tight tracking-tight">
              Projects that<br />move the needle.
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-gray-500 text-sm leading-relaxed max-w-xs">
            A selection of retail design and brand projects across Singapore and the region.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`reveal reveal-delay-${Math.min(i + 1, 8)} group cursor-pointer`}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                {/* Year badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white text-xs font-semibold text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.year}
                </div>
              </div>

              {/* Info */}
              <div className="pt-5">
                <div className="text-xs font-semibold text-gray-400 tracking-wide uppercase mb-1">
                  {project.category}
                </div>
                <h3 className="text-lg font-bold text-black group-hover:text-gray-700 transition-colors">
                  {project.client} — {project.title}
                </h3>
              </div>

              {/* Bottom line animation */}
              <div className="mt-4 h-px bg-gray-100 relative overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: '#C8A96E' }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal mt-16 text-center">
          <p className="text-gray-500 mb-6 text-sm">Interested in working together?</p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-black text-sm font-semibold text-black hover:bg-black hover:text-white transition-all duration-300"
          >
            Start a Conversation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
