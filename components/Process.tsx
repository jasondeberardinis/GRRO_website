import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import confetti from 'canvas-confetti';

const phases = [
  {
    title: "Discovery & Onboarding",
    timeframe: "Week 1",
    description: "Deep dive into your brand, goals, audience, and competitors.",
  },
  {
    title: "Strategy & Setup",
    timeframe: "Week 2-3",
    description: "Custom growth blueprint, ad accounts, tracking, and creative production.",
  },
  {
    title: "Launch & Test",
    timeframe: "Week 3-4",
    description: "Go live with campaigns, A/B testing, rapid iteration.",
  },
  {
    title: "Optimize & Scale",
    timeframe: "Month 2-3",
    description: "Data-driven optimization, scaling what works, cutting what doesn't.",
  },
  {
    title: "Results & Growth",
    timeframe: "Month 3+",
    description: "Consistent results, reporting, and long-term growth compounding.",
  },
];

interface PhaseCardProps {
  phase: typeof phases[number];
  index: number;
  lineProgress: number;
}

const PhaseCard: React.FC<PhaseCardProps> = ({ phase, index, lineProgress }) => {
  const isLeft = index % 2 === 0;
  const isLast = index === phases.length - 1;
  const hasFiredConfetti = useRef(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Each node activates when the line has progressed past it
  // Nodes are evenly spaced: 0%, 25%, 50%, 75%, 100%
  const nodeThreshold = index / (phases.length - 1);
  const isActive = lineProgress >= nodeThreshold;

  // Confetti: use a real IntersectionObserver on a small sentinel pinned to the last node
  useEffect(() => {
    if (!isLast || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFiredConfetti.current) {
          hasFiredConfetti.current = true;
          setTimeout(() => {
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.65 },
              colors: ['#FF6B35', '#ffffff', '#FF8F66', '#FFB899'],
            });
          }, 400);
        }
      },
      { threshold: 1.0, rootMargin: "-100px 0px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [isLast]);

  return (
    <div className="relative flex items-start lg:items-center w-full">
      {/* Desktop layout: alternating sides */}
      {/* Left card (even indices on desktop) */}
      <motion.div
        className={`hidden lg:block w-[calc(50%-28px)] ${isLeft ? 'pr-8' : 'opacity-0 pointer-events-none'}`}
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: isLeft ? 1 : 0, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        {isLeft && (
          <div className="bg-white rounded-2xl p-6 shadow-lg ml-auto max-w-md">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold">
                {index + 1}
              </span>
              <h3 className="font-display text-lg uppercase tracking-wide">{phase.title}</h3>
            </div>
            <p className="text-[#FF6B35] font-bold text-sm mb-2">{phase.timeframe}</p>
            <p className="text-gray-600 text-sm leading-relaxed">{phase.description}</p>
          </div>
        )}
      </motion.div>

      {/* Center node (desktop) */}
      <div className="hidden lg:flex items-center justify-center w-14 shrink-0 relative z-10">
        <motion.div
          className="w-5 h-5 rounded-full border-[3px] transition-colors duration-500"
          style={{
            borderColor: isActive ? '#FF6B35' : '#d1d5db',
            backgroundColor: isActive ? '#FF6B35' : 'white',
          }}
          animate={isActive ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Right card (odd indices on desktop) */}
      <motion.div
        className={`hidden lg:block w-[calc(50%-28px)] ${!isLeft ? 'pl-8' : 'opacity-0 pointer-events-none'}`}
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: !isLeft ? 1 : 0, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        {!isLeft && (
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-md">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold">
                {index + 1}
              </span>
              <h3 className="font-display text-lg uppercase tracking-wide">{phase.title}</h3>
            </div>
            <p className="text-[#FF6B35] font-bold text-sm mb-2">{phase.timeframe}</p>
            <p className="text-gray-600 text-sm leading-relaxed">{phase.description}</p>
          </div>
        )}
      </motion.div>

      {/* Mobile layout: node on left, card on right */}
      <div className="flex lg:hidden items-start gap-4 w-full">
        <div className="flex items-center justify-center w-10 shrink-0 relative z-10 pt-1">
          <motion.div
            className="w-4 h-4 rounded-full border-[3px] transition-colors duration-500"
            style={{
              borderColor: isActive ? '#FF6B35' : '#d1d5db',
              backgroundColor: isActive ? '#FF6B35' : 'white',
            }}
            animate={isActive ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.4 }}
          />
        </div>
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-2xl p-5 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold">
                {index + 1}
              </span>
              <h3 className="font-display text-base uppercase tracking-wide">{phase.title}</h3>
            </div>
            <p className="text-[#FF6B35] font-bold text-sm mb-2">{phase.timeframe}</p>
            <p className="text-gray-600 text-sm leading-relaxed">{phase.description}</p>
          </div>
        </motion.div>
      </div>

      {/* Tiny confetti sentinel — always visible, at the bottom of the last phase row */}
      {isLast && <div ref={sentinelRef} className="absolute bottom-0 left-1/2 w-1 h-1 pointer-events-none" />}
    </div>
  );
};

const Process: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lineProgress, setLineProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.6"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setLineProgress(latest);
  });

  return (
    <section ref={sectionRef} className="relative z-20 bg-[#f2f2f2] px-4 py-20 lg:py-28">
      <div className="container mx-auto max-w-5xl">
        <motion.h2
          className="font-display text-4xl md:text-6xl lg:text-7xl uppercase tracking-wide text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          From Sign to <span className="text-[#FF6B35]">Scale</span>
        </motion.h2>

        <div className="relative">
          {/* Vertical line — desktop (centered) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px]">
            {/* Background track */}
            <div className="absolute inset-0 bg-gray-200 rounded-full" />
            {/* Animated orange fill */}
            <motion.div
              className="absolute top-0 left-0 w-full bg-[#FF6B35] rounded-full origin-top"
              style={{ scaleY, height: '100%' }}
            />
          </div>

          {/* Vertical line — mobile (left-aligned) */}
          <div className="lg:hidden absolute left-[19px] top-0 bottom-0 w-[3px]">
            <div className="absolute inset-0 bg-gray-200 rounded-full" />
            <motion.div
              className="absolute top-0 left-0 w-full bg-[#FF6B35] rounded-full origin-top"
              style={{ scaleY, height: '100%' }}
            />
          </div>

          {/* Phase items */}
          <div className="flex flex-col gap-16 lg:gap-20">
            {phases.map((phase, index) => (
              <PhaseCard
                key={index}
                phase={phase}
                index={index}
                lineProgress={lineProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
