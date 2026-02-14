import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images1 = [
  "https://picsum.photos/400/500?random=1",
  "https://picsum.photos/400/500?random=101",
  "https://picsum.photos/400/500?random=102"
];

const images2 = [
  "https://picsum.photos/400/500?random=2",
  "https://picsum.photos/400/500?random=201",
  "https://picsum.photos/400/500?random=202"
];

const CyclingImage = ({ images, interval = 3000 }: { images: string[], interval?: number }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="relative w-full h-full bg-gray-200 overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt="Culture"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </AnimatePresence>
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-32 pb-20 bg-[#f4f4f4]">
      <div className="w-full max-w-[95%] xl:max-w-[90%] mx-auto relative z-10 flex flex-col">
        
        {/* Row 1: AN ... EARNED-LED */}
        <div className="flex justify-between items-end w-full leading-[0.85]">
             <motion.h1 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-[13vw] font-black uppercase tracking-tight text-slate-900 font-display"
             >
                AN
             </motion.h1>
             <motion.h1 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-[13vw] font-black uppercase tracking-tight text-slate-900 font-display text-right"
             >
                EARNED-LED
             </motion.h1>
        </div>

        {/* Row 2: CULTURE */}
        <div className="leading-[0.85] text-center -mt-[1vw] relative z-0">
            <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-[15vw] font-black uppercase tracking-tight text-slate-900 font-display"
             >
                CULTURE
             </motion.h1>
        </div>

        {/* Row 3: AGENCY */}
        <div className="leading-[0.85] text-center -mt-[1vw]">
             <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-[15vw] font-black uppercase tracking-tight text-slate-900 font-display"
             >
                AGENCY
             </motion.h1>
        </div>

        {/* Images */}
        
        {/* Image 1: Left - overlaps AN/CULTURE */}
        <motion.div 
          className="absolute top-[15%] left-[12%] w-[24vw] md:w-[17vw] z-20 rotate-[-6deg] border-4 border-white shadow-2xl aspect-[4/5] overflow-hidden bg-white"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: -6 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
        >
          <CyclingImage images={images1} interval={4000} />
        </motion.div>

        {/* Image 2: Right - overlaps CULTURE/AGENCY near the 'E' in Culture */}
        <motion.div 
          className="absolute top-[42%] right-[20%] w-[24vw] md:w-[17vw] z-30 rotate-[6deg] border-4 border-white shadow-2xl aspect-[4/5] overflow-hidden bg-white"
          initial={{ scale: 0, rotate: 20 }}
          animate={{ scale: 1, rotate: 6 }}
          transition={{ delay: 1, duration: 0.5 }}
           whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
        >
          <CyclingImage images={images2} interval={3500} />
        </motion.div>

         {/* Side Text - Right Aligned */}
        <div className="absolute top-[55%] right-0 md:right-[2%] w-40 md:w-64 text-left hidden lg:block z-40">
            <p className="text-base font-medium text-slate-800 leading-tight mb-4">
                In a world overloaded with noise, brands don't win by chasing attention—they earn it.
            </p>
            <div className="flex items-center gap-2 text-sm font-bold uppercase cursor-pointer hover:underline">
                <span className="text-xl leading-none">↳</span> <span>WHAT WE DO</span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;