import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

type AnimationVariant = 'pullUp' | 'slideRight' | 'zoomOut' | 'splitReveal' | 'slideRightInstant';

const useVariantAnimations = (scrollYProgress: MotionValue<number>, variant: AnimationVariant) => {
  const pullUp = {
    scale: useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.8, 1, 1, 0.95]),
    y: useTransform(scrollYProgress, [0, 0.25], [200, 0]),
    x: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    borderRadius: useTransform(scrollYProgress, [0, 0.25], [48, 0]),
    rotate: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    titleY: useTransform(scrollYProgress, [0, 0.25], [80, 0]),
    titleX: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    titleOpacity: useTransform(scrollYProgress, [0, 0.12], [0, 1]),
    subOpacity: useTransform(scrollYProgress, [0, 0.25], [0, 1]),
  };

  const slideRight = {
    scale: useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.85, 1, 1, 0.95]),
    y: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    x: useTransform(scrollYProgress, [0, 0.25], [500, 0]),
    borderRadius: useTransform(scrollYProgress, [0, 0.25], [48, 0]),
    rotate: useTransform(scrollYProgress, [0, 0.25], [5, 0]),
    titleY: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    titleX: useTransform(scrollYProgress, [0, 0.25], [-150, 0]),
    titleOpacity: useTransform(scrollYProgress, [0, 0.12], [0, 1]),
    subOpacity: useTransform(scrollYProgress, [0, 0.25], [0, 1]),
  };

  const zoomOut = {
    scale: useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [1.4, 1, 1, 0.95]),
    y: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    x: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    borderRadius: useTransform(scrollYProgress, [0, 0.25], [48, 0]),
    rotate: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    titleY: useTransform(scrollYProgress, [0, 0.25], [60, 0]),
    titleX: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    titleOpacity: useTransform(scrollYProgress, [0], [1]),
    subOpacity: useTransform(scrollYProgress, [0], [1]),
  };

  // Slide from right but text is fully white from the start
  const slideRightInstant = {
    scale: useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.85, 1, 1, 0.95]),
    y: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    x: useTransform(scrollYProgress, [0, 0.25], [500, 0]),
    borderRadius: useTransform(scrollYProgress, [0, 0.25], [48, 0]),
    rotate: useTransform(scrollYProgress, [0, 0.25], [5, 0]),
    titleY: useTransform(scrollYProgress, [0, 0.25], [0, 0]),
    titleX: useTransform(scrollYProgress, [0, 0.25], [-150, 0]),
    titleOpacity: useTransform(scrollYProgress, [0, 0.001], [1, 1]),
    subOpacity: useTransform(scrollYProgress, [0, 0.001], [1, 1]),
  };

  // New: slides up from bottom with slight scale, snaps in tight
  const splitReveal = {
    scale: useTransform(scrollYProgress, [0, 0.2, 0.75, 1], [0.9, 1, 1, 1]),
    y: useTransform(scrollYProgress, [0, 0.2], [300, 0]),
    x: useTransform(scrollYProgress, [0, 0.2], [0, 0]),
    borderRadius: useTransform(scrollYProgress, [0, 0.2], [32, 0]),
    rotate: useTransform(scrollYProgress, [0, 0.2], [3, 0]),
    titleY: useTransform(scrollYProgress, [0, 0.2], [60, 0]),
    titleX: useTransform(scrollYProgress, [0, 0.2], [0, 0]),
    titleOpacity: useTransform(scrollYProgress, [0, 0.001], [1, 1]),
    subOpacity: useTransform(scrollYProgress, [0, 0.001], [1, 1]),
  };

  const variants = { pullUp, slideRight, zoomOut, splitReveal, slideRightInstant };
  return variants[variant];
};

const ServiceSection = ({ title, sub, image, variant }: { title: string; sub: string; image: string; variant: AnimationVariant }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const anim = useVariantAnimations(scrollYProgress, variant);

  const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  // Image parallax
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imgScale = useTransform(scrollYProgress, [0.1, 0.4], [1.15, 1]);

  // Subtitle
  const subtitleY = useTransform(scrollYProgress, [0, 0.25], [40, 0]);

  return (
    <div ref={sectionRef} className="h-[300vh] relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div
          style={{
            scale: anim.scale,
            y: anim.y,
            x: anim.x,
            borderRadius: anim.borderRadius,
            rotate: anim.rotate,
            opacity,
          }}
          className="relative w-full h-full overflow-hidden"
        >
          {/* Background image with parallax */}
          <motion.div className="absolute inset-0 z-0" style={{ y: imgY, scale: imgScale }}>
            <img
              src={image}
              alt={title}
              className="w-full h-[120%] object-cover brightness-[0.3]"
            />
          </motion.div>

          {/* Content — pinned to top third */}
          <div className="relative z-10 h-full flex items-start justify-center pt-[15vh]">
            <div className="text-center px-4">
              <motion.p
                style={{ y: subtitleY, opacity: anim.subOpacity }}
                className="text-[#FF6B35] text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-6"
              >
                {sub}
              </motion.p>
              <motion.div
                style={{ y: anim.titleY, x: anim.titleX, opacity: anim.titleOpacity }}
              >
                <h2 className="text-[9vw] md:text-[7vw] leading-[1] font-medium uppercase text-white font-display tracking-wide">
                  {title}
                </h2>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ServiceParallax: React.FC = () => {
  return (
    <section>
      <ServiceSection
        title="Performance Creatives"
        sub="Meta Ads"
        image="https://picsum.photos/1920/1080?random=20"
        variant="pullUp"
      />
      <ServiceSection
        title="AI Search Optimization"
        sub="LLM SEO"
        image="https://picsum.photos/1920/1080?random=21"
        variant="slideRight"
      />
      <ServiceSection
        title="Sync Dashboard"
        sub="Custom Growth CRM"
        image="https://picsum.photos/1920/1080?random=22"
        variant="slideRightInstant"
      />
      <ServiceSection
        title="Custom Solutions"
        sub="Tailored For You"
        image="https://picsum.photos/1920/1080?random=23"
        variant="slideRightInstant"
      />
    </section>
  );
};

export default ServiceParallax;
