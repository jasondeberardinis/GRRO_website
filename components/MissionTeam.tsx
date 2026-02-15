import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const founders = [
  { name: 'Jason', role: 'Co-Founder & Marketing Lead', tagline: 'Every dollar should compound.', photo: '/team/jason.jpg' },
  { name: 'Jake', role: 'Co-Founder & Technical Lead', tagline: 'Systems that talk to each other.', photo: '/team/jake.jpg' },
  { name: 'Anish', role: 'Co-Founder & Ops Lead', tagline: 'Scale without the chaos.', photo: '/team/anish.jpg' },
];

const manifestoLines = [
  { text: 'GROWTH IS', highlight: false },
  { text: 'ENGINEERED', highlight: true },
  { text: 'NOT GUESSED', highlight: false },
];

const gradients = [
  'linear-gradient(135deg, #FF6B35 0%, #ff8f65 100%)',
  'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
  'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
];

// Each card flies in from a unique origin with rotation + blur, then lands in place
const cardOrigins = [
  { x: -400, y: 300, rotate: -15, scale: 0.6 },  // Jason: bottom-left
  { x: 0, y: -400, rotate: 0, scale: 0.4 },       // Jake: top-center
  { x: 400, y: 300, rotate: 15, scale: 0.6 },      // Anish: bottom-right
];

const FounderCardAnimated = ({
  founder,
  index,
  progress,
}: {
  founder: typeof founders[0];
  index: number;
  progress: number;
}) => {
  const [imgError, setImgError] = useState(true);

  const origin = cardOrigins[index];

  // Cards enter between progress 0.45 → 0.7
  const entryStart = 0.45;
  const entryEnd = 0.7;
  const t = progress <= entryStart ? 0 : progress >= entryEnd ? 1 : (progress - entryStart) / (entryEnd - entryStart);

  // Eased progress (cubic ease-out)
  const eased = 1 - Math.pow(1 - t, 3);

  const x = origin.x * (1 - eased);
  const y = origin.y * (1 - eased);
  const rotate = origin.rotate * (1 - eased);
  const scale = origin.scale + (1 - origin.scale) * eased;
  const blur = (1 - eased) * 12;
  const opacity = Math.min(eased * 2, 1); // fully visible at 50% of entry

  // Subtle hover float after landed (progress > 0.7)
  const floatPhase = progress > 0.7 ? Math.sin((progress - 0.7) * Math.PI * 6 + index * 2.1) : 0;
  const floatY = floatPhase * 4;

  return (
    <div
      style={{
        transform: `translate(${x}px, ${y + floatY}px) rotate(${rotate}deg) scale(${scale})`,
        opacity,
        filter: `blur(${blur}px)`,
        willChange: 'transform, opacity, filter',
      }}
    >
      <div className="bg-slate-800 rounded-2xl p-5 lg:p-6 w-full border border-white/5" style={{ boxShadow: '0 20px 50px rgba(255,255,255,0.07), 0 8px 20px rgba(0,0,0,0.3)' }}>
        <div className="w-full aspect-[4/5] rounded-xl overflow-hidden mb-4 relative">
          {imgError ? (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: gradients[index] }}
            >
              <span className="text-[80px] md:text-[100px] lg:text-[120px] font-display text-white/20 uppercase select-none">
                {founder.name[0]}
              </span>
            </div>
          ) : (
            <img
              src={founder.photo}
              alt={founder.name}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <h3 className="font-display text-xl md:text-2xl uppercase tracking-wide text-white">
          {founder.name}
        </h3>
        <p className="text-[#FF6B35] text-xs md:text-sm font-semibold uppercase tracking-widest mt-1">
          {founder.role}
        </p>
        <p className="text-white/50 text-sm mt-2 italic">
          &ldquo;{founder.tagline}&rdquo;
        </p>
      </div>
    </div>
  );
};

// Desktop: scroll-pinned version
const DesktopMissionTeam = () => {
  const stickyRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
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
  }, []);

  return (
    <div className="relative" style={{ height: '300vh' }}>
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen bg-slate-900 overflow-hidden flex items-center justify-center"
      >
        {/* Manifesto — visible in first half of scroll */}
        <div
          className="absolute inset-0 flex items-center justify-center px-6 z-10"
          style={{
            opacity: progress <= 0.35 ? 1 : progress >= 0.45 ? 0 : 1 - (progress - 0.35) / 0.1,
            pointerEvents: progress > 0.45 ? 'none' : 'auto',
          }}
        >
          <div className="text-center max-w-5xl">
            {manifestoLines.map((line, i) => {
              const lineStart = i * 0.06;
              const lineEnd = lineStart + 0.06;
              const lineOpacity = progress <= lineStart ? 0.08 : progress >= lineEnd ? 1 : 0.08 + (progress - lineStart) / (lineEnd - lineStart) * 0.92;

              const clipProgress = progress <= lineStart ? 0 : progress >= lineEnd ? 1 : (progress - lineStart) / (lineEnd - lineStart);
              const clipPath = `inset(0 ${(1 - clipProgress) * 100}% 0 0)`;

              return (
                <div
                  key={i}
                  style={{ clipPath, opacity: lineOpacity }}
                  className={`font-display uppercase tracking-wide leading-[0.95] ${line.highlight ? 'text-[#FF6B35] text-6xl md:text-8xl lg:text-9xl' : 'text-white text-5xl md:text-7xl lg:text-8xl'}`}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </div>

        {/* Founder Cards — fly in from different directions */}
        <div
          className="absolute inset-0 flex items-center justify-center z-20 px-6"
          style={{
            pointerEvents: progress < 0.4 ? 'none' : 'auto',
          }}
        >
          <div className="w-full max-w-5xl flex flex-col items-center">
            <p
              className="text-center text-white/50 text-sm md:text-base uppercase tracking-[0.3em] font-medium mb-8"
              style={{
                opacity: progress <= 0.45 ? 0 : progress >= 0.6 ? 1 : (progress - 0.45) / 0.15,
                transform: `translateY(${progress <= 0.45 ? 20 : progress >= 0.6 ? 0 : 20 * (1 - (progress - 0.45) / 0.15)}px)`,
              }}
            >
              Growth, Engineered By Us
            </p>
            <div className="w-full grid grid-cols-3 gap-4 lg:gap-6">
            {founders.map((founder, index) => (
              <FounderCardAnimated
                key={founder.name}
                founder={founder}
                index={index}
                progress={progress}
              />
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Mobile: simple stacked layout with fade-in
const MobileMissionTeam = () => {
  return (
    <div className="bg-slate-900 py-20 px-5">
      {/* Manifesto */}
      <div className="text-center max-w-lg mx-auto mb-16">
        {manifestoLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`font-display uppercase tracking-wide leading-[0.95] ${line.highlight ? 'text-[#FF6B35] text-4xl' : 'text-white text-3xl'}`}
          >
            {line.text}
          </motion.div>
        ))}
      </div>

      {/* Founder Cards */}
      <div className="flex flex-col items-center gap-6">
        {founders.map((founder, index) => (
          <motion.div
            key={founder.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-slate-800 rounded-2xl p-6 w-full max-w-[340px] border border-white/5"
            style={{ boxShadow: '0 20px 50px rgba(255,255,255,0.07), 0 8px 20px rgba(0,0,0,0.3)' }}
          >
            <div className="w-full aspect-[4/5] rounded-xl overflow-hidden mb-5 relative">
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ background: gradients[index] }}
              >
                <span className="text-[100px] font-display text-white/20 uppercase select-none">
                  {founder.name[0]}
                </span>
              </div>
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide text-white">
              {founder.name}
            </h3>
            <p className="text-[#FF6B35] text-sm font-semibold uppercase tracking-widest mt-1">
              {founder.role}
            </p>
            <p className="text-white/50 text-sm mt-3 italic">
              &ldquo;{founder.tagline}&rdquo;
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const MissionTeam: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section id="mission-team">
      {isMobile ? <MobileMissionTeam /> : <DesktopMissionTeam />}
    </section>
  );
};

export default MissionTeam;
