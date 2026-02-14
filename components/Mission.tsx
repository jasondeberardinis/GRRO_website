import React from 'react';
import { motion } from 'framer-motion';

const Mission: React.FC = () => {
  return (
    <section className="bg-white py-24 md:py-32 px-4 md:px-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
        >
            <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">
                We are Example
            </p>
            <h2 className="text-4xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-normal text-slate-900 font-display">
                We create and amplify the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700">
                    world's most talked-about
                </span> <br />
                brands, destinations + experiences
            </h2>
        </motion.div>
      </div>
    </section>
  );
};

export default Mission;