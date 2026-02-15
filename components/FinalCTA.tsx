import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CALENDLY_URL = 'https://calendly.com/grro'; // Replace with actual Calendly link

const headlineChars = 'Ready to GRRO?'.split('');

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
      <section className="bg-[#f2f2f2] py-28 px-6">
        <div className="flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl uppercase tracking-wide text-slate-900 leading-[0.9] mb-3"
          >
            Ready to <span className="text-[#FF6B35]">GRRO</span>?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-400 text-base mb-10 max-w-xs"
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
            className="inline-block px-12 py-5 bg-slate-900 text-white text-base font-semibold uppercase tracking-widest rounded-full hover:bg-[#FF6B35] transition-colors duration-300"
          >
            Book a Call
          </motion.a>
        </div>
      </section>
    );
  }

  // Desktop: letter-by-letter reveal with bounce, then orange pulse, then sub + button rise

  // Phase 1 (0–0.5): Letters drop in one by one
  // Phase 2 (0.5–0.65): "GRRO" pulses orange with scale
  // Phase 3 (0.65–0.85): Subtext and button rise up

  // GRRO pulse: scale bump at phase 2
  const pulseStart = 0.5;
  const pulseEnd = 0.65;
  const pulseT = progress <= pulseStart ? 0 : progress >= pulseEnd ? 1 : (progress - pulseStart) / (pulseEnd - pulseStart);
  // Quick scale up then back: peaks at 0.5 of pulseT
  const pulseScale = pulseT <= 0.5
    ? 1 + pulseT * 2 * 0.08 // 1.0 → 1.08
    : 1 + (1 - pulseT) * 2 * 0.08; // 1.08 → 1.0
  // Orange glow intensity
  const glowIntensity = pulseT <= 0.5 ? pulseT * 2 : (1 - pulseT) * 2;

  // Subtext
  const subStart = 0.65;
  const subEnd = 0.8;
  const subT = progress <= subStart ? 0 : progress >= subEnd ? 1 : (progress - subStart) / (subEnd - subStart);
  const subEased = 1 - Math.pow(1 - subT, 3);

  // Button
  const btnStart = 0.72;
  const btnEnd = 0.88;
  const btnT = progress <= btnStart ? 0 : progress >= btnEnd ? 1 : (progress - btnStart) / (btnEnd - btnStart);
  const btnEased = 1 - Math.pow(1 - btnT, 3);

  return (
    <section className="relative" style={{ height: '250vh' }}>
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen bg-[#f2f2f2] overflow-hidden flex items-center justify-center"
      >
        <div className="flex flex-col items-center text-center px-6">
          {/* Headline: letter by letter */}
          <h2 className="font-display uppercase tracking-wide text-slate-900 leading-[0.9]" style={{ fontSize: 'clamp(3rem, 10vw, 11rem)' }}>
            {headlineChars.map((char, i) => {
              const isGRRO = i >= 9 && i <= 12; // indices for G, R, R, O
              const isSpace = char === ' ';

              // Each letter enters over a staggered scroll range
              const charStart = 0.02 + i * 0.03;
              const charEnd = charStart + 0.06;
              const charT = progress <= charStart ? 0 : progress >= charEnd ? 1 : (progress - charStart) / (charEnd - charStart);
              // Bounce easing: overshoot then settle
              const bounceEased = charT < 1 ? 1 - Math.pow(1 - charT, 3) : 1;
              const overshoot = charT >= 0.6 && charT < 1 ? Math.sin((charT - 0.6) / 0.4 * Math.PI) * 8 : 0;

              const charY = (1 - bounceEased) * 80 - overshoot;
              const charOpacity = Math.min(charT * 3, 1);
              const charRotate = (1 - bounceEased) * 12;

              return (
                <span
                  key={i}
                  className="inline-block"
                  style={{
                    transform: `translateY(${charY}px) rotate(${charRotate}deg)${isGRRO ? ` scale(${pulseScale})` : ''}`,
                    opacity: charOpacity,
                    color: isGRRO ? '#FF6B35' : undefined,
                    textShadow: isGRRO && glowIntensity > 0
                      ? `0 0 ${30 * glowIntensity}px rgba(255,107,53,${0.4 * glowIntensity}), 0 0 ${60 * glowIntensity}px rgba(255,107,53,${0.2 * glowIntensity})`
                      : 'none',
                    marginRight: isSpace ? '0.2em' : '0',
                    willChange: 'transform, opacity',
                  }}
                >
                  {isSpace ? '\u00A0' : char}
                </span>
              );
            })}
          </h2>

          {/* Subtext */}
          <p
            className="text-slate-400 text-lg md:text-xl mt-8 max-w-md"
            style={{
              opacity: subEased,
              transform: `translateY(${(1 - subEased) * 30}px)`,
            }}
          >
            Book a call. Let&rsquo;s talk systems, not guesses.
          </p>

          {/* Button */}
          <div
            style={{
              opacity: btnEased,
              transform: `translateY(${(1 - btnEased) * 25}px)`,
            }}
          >
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block px-14 py-5 bg-slate-900 text-white text-base font-semibold uppercase tracking-widest rounded-full hover:bg-[#FF6B35] transition-all duration-300 hover:scale-105"
            >
              Book a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
