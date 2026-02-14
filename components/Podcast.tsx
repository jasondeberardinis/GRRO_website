import React from 'react';
import { Play } from 'lucide-react';

const Podcast: React.FC = () => {
  return (
    <section className="relative h-[80vh] w-full bg-slate-900 text-white overflow-hidden flex items-center">
        <div className="absolute inset-0">
             <img 
                src="https://picsum.photos/1920/1080?random=40" 
                alt="Podcast Host" 
                className="w-full h-full object-cover opacity-60"
            />
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2">
                {/* Spacer */}
            </div>
            <div className="md:w-1/2 text-left">
                <h2 className="text-6xl md:text-8xl font-black uppercase mb-8 leading-[0.9] font-display tracking-wide">
                    Fine Form <br/> Podcast
                </h2>
                <p className="text-lg md:text-xl font-medium mb-8 max-w-lg leading-relaxed text-gray-200">
                    Example is proud to present Fine Form, a podcast rummaging through the minds of CEOs, taste-makers and leaders defining habits that have changed the way they work and live.
                </p>
                <a 
                    href="#" 
                    className="inline-flex items-center gap-3 text-lg font-bold uppercase border border-white px-8 py-4 hover:bg-white hover:text-black transition-colors duration-300 tracking-widest"
                >
                    <Play size={20} fill="currentColor" />
                    View On Apple
                </a>
            </div>
        </div>
    </section>
  );
};

export default Podcast;