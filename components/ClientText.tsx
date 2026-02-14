import React from 'react';
import { motion } from 'framer-motion';

const ClientText: React.FC = () => {
  return (
    <section className="bg-white py-32 overflow-hidden flex flex-col items-center justify-center">
        <div className="container mx-auto px-4 text-center">
             <p className="text-xs font-bold uppercase mb-12 tracking-widest text-gray-400">
                We work with the biggest brands
            </p>
            
            <div className="relative font-black uppercase text-[5vw] md:text-[6vw] leading-tight tracking-wide text-slate-900 font-display max-w-6xl mx-auto">
                <span className="block">We help</span>
                
                <div className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-8 gap-y-2">
                    <span>Create Moments,</span>
                    <span className="inline-block align-middle mx-2 w-[100px] md:w-[150px] h-[40px] md:h-[60px] bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-xs text-gray-500 font-sans tracking-normal">LOGO</span>
                    </span>
                    <span>Design Places</span>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-8 gap-y-2 mt-2">
                    <span>For</span>
                     <span className="inline-block align-middle mx-2 w-[100px] md:w-[150px] h-[40px] md:h-[60px] bg-black text-white rounded-full flex items-center justify-center">
                        <span className="text-xs font-sans tracking-normal">ASAHI</span>
                    </span>
                    <span>and Amplify</span>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-8 gap-y-2 mt-2">
                    <span>Experiences For</span>
                     <span className="inline-block align-middle mx-2 w-[100px] md:w-[150px] h-[40px] md:h-[60px] bg-blue-900 text-white rounded-full flex items-center justify-center">
                        <span className="text-xs font-sans tracking-normal">DIAGEO</span>
                    </span>
                </div>

            </div>
            
            <motion.div 
                className="mt-16 text-center font-serif italic text-2xl text-gray-500 tracking-wide"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                And we're clued up on culture...
            </motion.div>
        </div>
    </section>
  );
};

export default ClientText;