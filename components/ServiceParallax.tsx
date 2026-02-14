import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ServiceSection = ({ title, sub, image, color }: { title: string, sub: string, image: string, color: string }) => {
    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Parallax */}
            <div className="absolute inset-0 z-0">
                <img src={image} alt={title} className="w-full h-full object-cover brightness-[0.4]" />
            </div>
            
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-white text-xs md:text-sm font-bold uppercase tracking-[0.2em] mb-4 opacity-80 border-b inline-block pb-1 border-white/30">
                        {sub}
                    </p>
                    <h2 
                        className="text-[10vw] leading-[0.9] font-black uppercase text-white font-display tracking-wide"
                        style={{ color: color }} // Just in case we want specific tints
                    >
                        {title}
                    </h2>
                </motion.div>
            </div>
        </div>
    );
};

const ServiceParallax: React.FC = () => {
  return (
    <section>
        <ServiceSection 
            title="Travel And Hotels" 
            sub="Elevating Tourism" 
            image="https://picsum.photos/1920/1080?random=20" 
            color="#ffffff"
        />
        <ServiceSection 
            title="Luxury Brands" 
            sub="Building Desire" 
            image="https://picsum.photos/1920/1080?random=21" 
            color="#ffffff"
        />
        <ServiceSection 
            title="Food & Drink" 
            sub="Shaping Taste" 
            image="https://picsum.photos/1920/1080?random=22" 
            color="#ffffff"
        />
    </section>
  );
};

export default ServiceParallax;