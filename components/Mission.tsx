import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue } from 'framer-motion';

const WordItem = ({ text, color, index, progress }: { text: string; color?: string; index: number; progress: number }) => {
  // Each word fades in over 0.04 of progress, spaced 0.05 apart
  // All 8 words complete by progress ~0.40
  const start = 0.02 + index * 0.05;
  const end = start + 0.04;
  const opacity = progress <= start ? 0 : progress >= end ? 1 : (progress - start) / (end - start);

  return (
    <span
      className="inline-block transition-none"
      style={{ opacity, color: color || 'inherit' }}
    >
      {text}
    </span>
  );
};

const Mission: React.FC = () => {
  const stickyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!stickyRef.current) return;
      const rect = stickyRef.current.getBoundingClientRect();
      const isPinned = Math.abs(rect.top) < 2 && rect.bottom > 0;

      if (!isPinned) {
        // Only reset when section is still below viewport (not yet reached)
        if (rect.top > 10) {
          setProgress(0);
        }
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
  }, []);

  const seeWhyOpacity = progress <= 0.42 ? 0 : progress >= 0.48 ? 1 : (progress - 0.42) / 0.06;

  const words = [
    { text: 'We' },
    { text: 'Are' },
    { text: 'The' },
    { text: 'GRROWTH', color: '#FF6B35' },
    { text: 'Agency' },
    { text: 'Of' },
    { text: 'The' },
    { text: 'Future...' },
  ];

  return (
    <div className="relative h-[250vh] -mb-[100vh]">
      <div ref={stickyRef} className="sticky top-0 h-screen bg-white flex items-center justify-center relative z-10">
        <div className="text-center px-6">
          <div className="text-5xl md:text-8xl lg:text-9xl font-semibold uppercase leading-[0.95] tracking-normal text-black font-display flex flex-wrap justify-center gap-x-[0.25em] max-w-[90%] md:max-w-[80%] lg:max-w-[900px] mx-auto">
            {words.map((w, i) => (
              <WordItem
                key={i}
                text={w.text}
                color={w.color}
                index={i}
                progress={progress}
              />
            ))}
          </div>
          <div
            className="mt-12 flex flex-col items-center gap-3"
            style={{ opacity: seeWhyOpacity }}
          >
            <p className="text-lg md:text-xl font-medium uppercase tracking-widest text-slate-400">See Why</p>
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="text-3xl text-slate-400"
            >
              ↓
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
