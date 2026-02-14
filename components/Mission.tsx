import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const WordItem = ({ text, color, index, scrollYProgress }: { text: string; color?: string; index: number; scrollYProgress: MotionValue<number> }) => {
  // Words start fading in at progress 0.15 (45vh after section pins)
  // Each word takes 0.04 of progress to fully appear, spaced 0.05 apart
  const start = 0.15 + index * 0.05;
  const end = start + 0.04;
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);

  return (
    <motion.span
      className="inline-block"
      style={{ opacity, color: color || 'inherit' }}
    >
      {text}
    </motion.span>
  );
};

const Mission: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const seeWhyOpacity = useTransform(scrollYProgress, [0.58, 0.64], [0, 1]);

  const words = [
    { text: 'We' },
    { text: 'Are' },
    { text: 'The' },
    { text: 'GRROTH', color: '#FF6B35' },
    { text: 'Agency' },
    { text: 'Of' },
    { text: 'The' },
    { text: 'Future...' },
  ];

  return (
    <div ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen bg-white flex items-center justify-center relative z-10">
        <div className="text-center px-6">
          <div className="text-5xl md:text-8xl lg:text-9xl font-semibold uppercase leading-[0.95] tracking-normal text-black font-display flex flex-wrap justify-center gap-x-[0.25em]">
            {words.map((w, i) => (
              <WordItem
                key={i}
                text={w.text}
                color={w.color}
                index={i}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
          <motion.div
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
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
