const footerLinks = {
  Services: [
    'Retail Experience Design',
    'Brand Strategy',
    'Visual Identity',
    'Retail Interiors',
    'POSM',
    '3D Renderings',
  ],
  Company: ['About Us', 'Our Work', 'Process', 'Clients', 'Contact'],
  Connect: ['LinkedIn', 'Instagram', 'Behance'],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-8">
        {/* Top row */}
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-2xl font-black tracking-tight">
                ED<span style={{ color: '#C8A96E' }}>98</span>
              </span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed mb-6 max-w-[220px]">
              Retail experience design agency bridging brands and consumers
              through thoughtful, strategic design.
            </p>
            <div className="text-xs text-white/30">
              <div>Singapore</div>
              <a
                href="mailto:hello@ed98.sg"
                className="hover:text-white transition-colors"
                style={{ color: '#C8A96E', opacity: 0.8 }}
              >
                hello@ed98.sg
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/30 mb-5">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="text-xs text-white/50 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {year} ED98 Design Agency Pte Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-white/25 hover:text-white/50 transition-colors">
              Privacy Policy
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-white/25 hover:text-white/50 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
