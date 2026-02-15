import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const logos = [
  { src: '/logos/group-42545.png', alt: 'Responses' },
  { src: '/logos/group-42546.png', alt: 'Sheath' },
  { src: '/logos/gemini.png', alt: "Kelly's Landscaping" },
  { src: '/logos/logo.png', alt: 'Chargeback' },
  { src: '/logos/spoil.png', alt: 'Spoil' },
  { src: '/logos/trending.png', alt: 'Trending' },
  { src: '/logos/dropship.png', alt: 'Dropship' },
];

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Left side (text) parallax
  const textY = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const textScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.75]);
  const textX = useTransform(scrollYProgress, [0, 0.6], [0, -200]);
  const textRotateZ = useTransform(scrollYProgress, [0, 0.6], [0, -5]);

  // Right side (video) parallax — moves slower for depth
  const videoY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15]);
  const videoX = useTransform(scrollYProgress, [0, 0.6], [0, 200]);
  const videoRotateZ = useTransform(scrollYProgress, [0, 0.6], [0, 3]);

  // Global fade + blur
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroBlur = useTransform(scrollYProgress, [0, 0.5], [0, 14]);

  // Marquee
  const marqueeY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const line1Words = ['Traditional', 'Agencies'];
  const line2Words = ['Are', 'Dead...'];

  const wordVariants = {
    hidden: { y: 120, opacity: 0, rotateX: 90, scale: 0.6 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        delay: i * 0.15,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#f4f4f4]"
    >
      <motion.div
        style={{
          opacity: heroOpacity,
          filter: useTransform(heroBlur, (v) => `blur(${v}px)`),
        }}
        className="w-full max-w-[92%] mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-32 pb-32"
      >
        {/* Left — Text */}
        <motion.div
          style={{ y: textY, scale: textScale, x: textX, rotateZ: textRotateZ }}
          className="flex-1 text-left"
        >
          <h1
            className="text-[9vw] lg:text-[5vw] font-semibold uppercase leading-[0.9] tracking-normal text-slate-900 font-display"
            style={{ perspective: '800px' }}
          >
            <span className="block overflow-hidden">
              {line1Words.map((word, i) => (
                <motion.span
                  key={word}
                  className="inline-block mr-[0.15em]"
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                  style={{ transformOrigin: 'bottom left' }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden mt-[0.15em] text-[12vw] lg:text-[7vw]">
              {line2Words.map((word, i) => (
                <motion.span
                  key={word}
                  className="inline-block mr-[0.15em]"
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  custom={i + line1Words.length}
                  style={{ transformOrigin: 'bottom left' }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ y: 40, opacity: 0, filter: 'blur(16px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 text-lg md:text-xl text-slate-500 leading-relaxed self-stretch"
          >
            We Build Modern Growth Systems That Speak With Each Other
          </motion.p>

          <motion.a
            href="#"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-block px-12 py-5 bg-slate-900 text-white text-base font-semibold uppercase tracking-widest rounded-full hover:bg-[#FF6B35] transition-colors duration-300"
          >
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Right — Video */}
        <motion.div
          style={{ y: videoY, scale: videoScale, x: videoX, rotateZ: videoRotateZ }}
          initial={{ opacity: 0, scale: 0.8, x: 100, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 w-full max-w-full lg:max-w-[50%]"
        >
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black shadow-2xl">
            <video
              className="w-full h-full object-cover"
              src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </motion.div>

      {/* Logo Marquee */}
      <motion.div
        style={{ y: marqueeY }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 left-0 w-full overflow-hidden"
      >
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-10 md:mx-16 flex items-center justify-center h-12"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-10 md:h-12 w-auto object-contain opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
