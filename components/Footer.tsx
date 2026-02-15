import React, { useState } from 'react';

const socials = [
  { name: 'Instagram', href: '#' },
  { name: 'TikTok', href: '#' },
  { name: 'X', href: '#' },
  { name: 'LinkedIn', href: '#' },
];

const services = ['Meta Ads', 'LLM SEO', 'Growth CRM', 'Custom Solutions'];

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Links grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Growth systems engineered to compound. Every channel connected, every dollar tracked.
            </p>
          </div>

          {/* What We Do */}
          <div>
            <h4 className="text-xs font-bold uppercase text-white/30 mb-5 tracking-widest">What We Do</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-sm text-white/60 hover:text-white transition-colors cursor-default">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-xs font-bold uppercase text-white/30 mb-5 tracking-widest">Follow Us</h4>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 hover:text-[#FF6B35] transition-colors"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Email opt-in */}
        <div className="border-t border-white/10 pt-10 mb-10">
          <div className="max-w-md">
            <h4 className="text-xs font-bold uppercase text-white/30 mb-4 tracking-widest">Stay in the loop</h4>
            {submitted ? (
              <p className="text-[#FF6B35] text-sm font-medium">You&rsquo;re in. We&rsquo;ll be in touch.</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-3">
                <input
                  type="email"
                  required
                  placeholder="hello@grro.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-[#FF6B35]/50 transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#FF6B35] text-white text-sm font-semibold uppercase tracking-wider rounded-full hover:bg-[#ff8555] transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-white/20 uppercase tracking-widest">
          <span>&copy; {new Date().getFullYear()} GRRO. All Rights Reserved.</span>
          <div className="flex gap-6">
            <a href="mailto:hello@grro.com" className="hover:text-white/50 transition-colors">hello@grro.com</a>
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
