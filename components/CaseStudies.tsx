import React from 'react';
import { motion } from 'framer-motion';

const caseStudies = [
  {
    id: 1,
    client: "Sheath",
    logo: "/logos/group-42546.png",
    heroMetric: "9.1M",
    heroLabel: "Monthly Reach",
    secondaryMetric: "Revenue doubled within first quarter",
    service: "Organic",
  },
  {
    id: 2,
    client: "Trending",
    logo: "/logos/trending.png",
    heroMetric: "2.1M",
    heroLabel: "Reach",
    secondaryMetric: "Audience grew 8x in 6 months",
    service: "Meta Ads",
  },
  {
    id: 3,
    client: "Responses",
    logo: "/logos/group-42545.png",
    heroMetric: "500K",
    heroLabel: "Monthly Reach",
    secondaryMetric: "3x more qualified leads in 90 days",
    service: "Organic",
  },
  {
    id: 4,
    client: "Chargeback",
    logo: "/logos/logo.png",
    heroMetric: "+190%",
    heroLabel: "Email Traffic",
    secondaryMetric: "Email revenue up 48% with segmented campaigns",
    service: "Custom Solutions",
  },
  {
    id: 5,
    client: "Spoil",
    logo: "/logos/spoil.png",
    heroMetric: "+420%",
    heroLabel: "Impressions",
    secondaryMetric: "CPM reduced by 62% month over month",
    service: "Custom Growth CRM",
  },
  {
    id: 6,
    client: "Dropship",
    logo: "/logos/dropship.png",
    heroMetric: "+165%",
    heroLabel: "Conversion Rate",
    secondaryMetric: "AOV increased 34% with funnel optimization",
    service: "LLM SEO",
  },
];

const CaseStudies: React.FC = () => {
  return (
    <section className="relative z-20 bg-[#f2f2f2] px-4 py-20 lg:py-28">
      <div className="container mx-auto max-w-7xl">
        <motion.h2
          className="font-display text-4xl md:text-6xl lg:text-7xl uppercase tracking-wide text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          Results That <span className="text-[#FF6B35]">Speak</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              className="group bg-slate-900 rounded-2xl p-6 lg:p-8 flex flex-col cursor-pointer transition-all duration-300"
              style={{ boxShadow: '0 15px 40px rgba(255,255,255,0.05), 0 6px 16px rgba(0,0,0,0.25)' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div className="h-10 mb-6 flex items-center">
                <img
                  src={study.logo}
                  alt={study.client}
                  className="h-full w-auto object-contain brightness-0 invert opacity-70"
                />
              </div>

              <div className="mb-4">
                <span className="text-4xl lg:text-5xl font-black text-[#FF6B35] leading-none">
                  {study.heroMetric}
                </span>
                <span className="block text-sm font-bold uppercase tracking-widest text-white/60 mt-1">
                  {study.heroLabel}
                </span>
              </div>

              <p className="text-sm text-white/50 leading-relaxed mb-6 flex-1">
                {study.secondaryMetric}
              </p>

              <span className="inline-flex self-start px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-white/10 text-white/80">
                {study.service}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
