import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CALENDLY_URL = 'https://calendly.com/grro'; // Replace with actual Calendly link

const FinalCTA: React.FC = () => {
  const stickyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      if (!stickyRef.current) return;
      const rect = stickyRef.current.getBoundingClientRect();
      const isPinned = Math.abs(rect.top) < 2 && rect.bottom > 0;

      if (!isPinned) {
        if (rect.top > 10) setProgress(0);
        return;
      }

      const container = stickyRef.current.parentElement;
      if (!container) return;
      const containerRect = container.getBoundingClientRect();
      const scrolled = -containerRect.top;
      const total = container.offsetHeight - window.innerHeight;
      if (total <= 0) return;

      setProgress(Math.max(0, Math.min(1, scrolled / total)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  if (isMobile) {
    return (
      <section className="bg-[#f2f2f2] py-12 px-5">
        <div className="rounded-2xl py-20 px-6" style={{ background: 'linear-gradient(135deg, #d4401c 0%, #FF6B35 50%, #ff8f55 100%)' }}>
          <div className="flex flex-col items-center text-center">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl uppercase tracking-wide text-white leading-[0.9] mb-4"
            >
              Ready to <br />GRRO?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/80 text-base mb-10 max-w-xs"
            >
              Book a call. Let&rsquo;s talk systems, not guesses.
            </motion.p>

            <motion.a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block px-12 py-5 bg-white text-[#FF6B35] text-base font-bold uppercase tracking-widest rounded-full hover:bg-slate-900 hover:text-white transition-colors duration-300"
            >
              Book a Call
            </motion.a>
          </div>
        </div>
      </section>
    );
  }

  // Desktop: Void/portal circle expands from center to reveal orange card

  // Phase 1 (0–0.45): Circle expands from dot to full coverage
  const voidT = progress <= 0.02 ? 0 : progress >= 0.45 ? 1 : (progress - 0.02) / 0.43;
  const voidEased = 1 - Math.pow(1 - voidT, 3);
  // clipPath circle radius: 0% → 75% (enough to cover the card)
  const circleRadius = voidEased * 75;

  // Phase 2 (0.4–0.58): Headline
  const textStart = 0.4;
  const textEnd = 0.58;
  const textT = progress <= textStart ? 0 : progress >= textEnd ? 1 : (progress - textStart) / (textEnd - textStart);
  const textEased = 1 - Math.pow(1 - textT, 3);

  // Phase 3 (0.56–0.7): Subtext
  const subStart = 0.56;
  const subEnd = 0.7;
  const subT = progress <= subStart ? 0 : progress >= subEnd ? 1 : (progress - subStart) / (subEnd - subStart);
  const subEased = 1 - Math.pow(1 - subT, 3);

  // Phase 4 (0.66–0.8): Button
  const btnStart = 0.66;
  const btnEnd = 0.8;
  const btnT = progress <= btnStart ? 0 : progress >= btnEnd ? 1 : (progress - btnStart) / (btnEnd - btnStart);
  const btnEased = 1 - Math.pow(1 - btnT, 3);

  return (
    <section className="relative" style={{ height: '250vh' }}>
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen overflow-hidden bg-slate-900"
      >
        {/* Orange layer revealed by expanding circle clip */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            backgroundColor: '#f2f2f2',
            backgroundImage: 'url(/bg-waves.png)',
            backgroundSize: '120%',
            backgroundPosition: 'center',
            animation: 'waveDrift 20s ease-in-out infinite alternate',
            clipPath: `circle(${circleRadius}% at 50% 50%)`,
            willChange: 'clip-path',
          }}
        >
          {/* Orange card */}
          <div className="w-full max-w-4xl rounded-3xl px-10 py-20 lg:py-28 mx-8 lg:mx-16" style={{ background: 'linear-gradient(135deg, #d4401c 0%, #FF6B35 50%, #ff8f55 100%)', boxShadow: '0 25px 60px rgba(255,107,53,0.35), 0 10px 25px rgba(0,0,0,0.15)' }}>
            <div className="flex flex-col items-center text-center">
              <h2
                className="font-display uppercase tracking-wide text-white leading-[0.9]"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 6rem)',
                  opacity: textEased,
                  transform: `translateY(${(1 - textEased) * 30}px)`,
                }}
              >
                Ready to GRRO?
              </h2>

              <p
                className="text-white/80 text-lg md:text-xl mt-6 max-w-md"
                style={{
                  opacity: subEased,
                  transform: `translateY(${(1 - subEased) * 25}px)`,
                }}
              >
                Book a call. Let&rsquo;s talk systems, not guesses.
              </p>

              <div
                style={{
                  opacity: btnEased,
                  transform: `translateY(${(1 - btnEased) * 20}px)`,
                }}
              >
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block px-16 py-6 bg-white text-[#FF6B35] text-lg font-bold uppercase tracking-widest rounded-full hover:bg-slate-900 hover:text-white transition-all duration-300 hover:scale-105"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Small pulsing dot before the void opens */}
        {circleRadius < 1 && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF6B35] z-10"
            style={{
              boxShadow: '0 0 20px rgba(255,107,53,0.6), 0 0 60px rgba(255,107,53,0.2)',
              animation: 'ctaPulse 2s ease-in-out infinite',
            }}
          />
        )}

      </div>

      <style>{`
        @keyframes ctaPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(2); opacity: 0.5; }
        }
        @keyframes waveDrift {
          0% { background-position: 30% 30%; }
          100% { background-position: 70% 70%; }
        }
      `}</style>
    </section>
  );
};

export default FinalCTA;
