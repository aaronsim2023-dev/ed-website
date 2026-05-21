import { useState } from 'react';

const services = [
  'Retail Experience Design',
  'Brand Strategy',
  'Visual Identity',
  'Retail Interiors',
  'POSM',
  'Product Displays',
  '3D Renderings',
  'Brand Campaigns',
  'Not sure yet',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.company.trim()) e.company = 'Company is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.message.trim()) e.message = 'Please tell us about your project';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const inputClass = (field) =>
    `w-full bg-transparent border-b py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-white/60 ${
      errors[field] ? 'border-red-500' : 'border-white/20'
    }`;

  return (
    <section id="contact" className="py-28 md:py-36 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: info */}
          <div>
            <div className="reveal flex items-center gap-3 mb-6">
              <div className="h-px w-8" style={{ background: '#C8A96E' }} />
              <span className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40">
                Get In Touch
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-8">
              Let's design<br />
              something<br />
              <span style={{ color: '#C8A96E' }}>remarkable.</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/50 text-base leading-relaxed mb-12">
              Tell us about your project or challenge. We respond to all enquiries
              within 24 hours and are happy to schedule a no-obligation discovery call.
            </p>

            <div className="reveal reveal-delay-3 space-y-6">
              <div>
                <div className="text-xs text-white/30 tracking-[0.2em] uppercase mb-2">Location</div>
                <div className="text-sm text-white font-medium">Singapore</div>
              </div>
              <div>
                <div className="text-xs text-white/30 tracking-[0.2em] uppercase mb-2">Email</div>
                <a
                  href="mailto:hello@ed98.sg"
                  className="text-sm font-medium transition-colors hover:text-white"
                  style={{ color: '#C8A96E' }}
                >
                  hello@ed98.sg
                </a>
              </div>
              <div>
                <div className="text-xs text-white/30 tracking-[0.2em] uppercase mb-2">Working With</div>
                <div className="text-sm text-white/70">MNCs and SMEs across Singapore &amp; SEA</div>
              </div>
            </div>

            {/* Social links */}
            <div className="reveal reveal-delay-4 mt-12 flex gap-4">
              {['LinkedIn', 'Instagram', 'Behance'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-4 py-2 text-xs font-semibold border border-white/10 text-white/50 hover:border-white/30 hover:text-white transition-all duration-200 tracking-wide"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal reveal-delay-2">
            {submitted ? (
              <div className="flex flex-col items-start justify-center h-full py-16">
                <div
                  className="w-16 h-16 flex items-center justify-center mb-8"
                  style={{ background: '#C8A96E' }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14l7 7L23 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-white mb-4">
                  Message received.
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-8">
                  Thank you for reaching out. A member of our team will get back
                  to you within 24 hours to discuss your project.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', phone: '', service: '', budget: '', message: '' }); }}
                  className="text-xs font-semibold tracking-wide underline text-white/50 hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Name + Company */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                      Full Name <span style={{ color: '#C8A96E' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Jane Lee"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                      Company <span style={{ color: '#C8A96E' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={handleChange('company')}
                      placeholder="Acme Pte Ltd"
                      className={inputClass('company')}
                    />
                    {errors.company && <p className="mt-1 text-xs text-red-400">{errors.company}</p>}
                  </div>
                </div>

                {/* Email + Phone */}
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                      Email <span style={{ color: '#C8A96E' }}>*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="jane@acme.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="+65 9XXX XXXX"
                      className={inputClass('phone')}
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                    Service Interested In
                  </label>
                  <select
                    value={form.service}
                    onChange={handleChange('service')}
                    className="w-full bg-black border-b border-white/20 py-3 text-sm text-white outline-none focus:border-white/60 transition-colors appearance-none"
                  >
                    <option value="" className="bg-black">Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-black">{s}</option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                    Estimated Budget (SGD)
                  </label>
                  <select
                    value={form.budget}
                    onChange={handleChange('budget')}
                    className="w-full bg-black border-b border-white/20 py-3 text-sm text-white outline-none focus:border-white/60 transition-colors appearance-none"
                  >
                    <option value="" className="bg-black">Select a range...</option>
                    <option value="<10k" className="bg-black">Under $10,000</option>
                    <option value="10k-30k" className="bg-black">$10,000 – $30,000</option>
                    <option value="30k-80k" className="bg-black">$30,000 – $80,000</option>
                    <option value="80k-150k" className="bg-black">$80,000 – $150,000</option>
                    <option value="150k+" className="bg-black">$150,000+</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs text-white/40 tracking-[0.2em] uppercase mb-2">
                    Tell Us About Your Project <span style={{ color: '#C8A96E' }}>*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Describe your brief, goals, timeline..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-sm font-bold text-black tracking-wide transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
                  style={{ background: '#C8A96E' }}
                >
                  Send Enquiry
                </button>

                <p className="text-xs text-white/25 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
