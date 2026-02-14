import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    client: "Mind Dubai Harbour",
    description: "Defining the strategy for Dubai's new F&B precinct and building the place concepts.",
    image: "https://picsum.photos/800/600?random=10",
    size: "large"
  },
  {
    id: 2,
    client: "The StandardX, Australia",
    description: "We introduced The Standard to Australia and gave Fitzroy a new cultural hotspot.",
    image: "https://picsum.photos/800/800?random=11",
    size: "small"
  },
  {
    id: 3,
    client: "Patrón Tequila x Sole DXB",
    description: "Leading the experiential concept and PR strategy for Patrón at Sole DXB.",
    image: "https://picsum.photos/600/800?random=12",
    size: "tall"
  },
  {
    id: 4,
    client: "Intercontinental Hayman",
    description: "Shaping the next chapter for InterContinental Hayman, story, strategy and setting.",
    image: "https://picsum.photos/800/500?random=13",
    size: "medium"
  },
  {
    id: 5,
    client: "Table For, Pacific",
    description: "Creative partner to Accor's in-house F&B group, shaping restaurant concepts.",
    image: "https://picsum.photos/700/700?random=14",
    size: "small"
  },
  {
    id: 6,
    client: "Prefecture 48",
    description: "We designed the concept for a layered Japanese dining precinct.",
    image: "https://picsum.photos/600/700?random=15",
    size: "medium"
  }
];

const WorkGrid: React.FC = () => {
  return (
    <section className="bg-[#f2f2f2] px-4 py-20">
        <div className="container mx-auto">
            {/* Filter/Header for Work */}
            <div className="flex justify-between items-end mb-12 border-b border-black/10 pb-6">
                <h3 className="text-xl font-bold uppercase tracking-wide">Selected Work</h3>
                <div className="hidden md:flex space-x-4 text-xs font-bold uppercase tracking-widest">
                    <button className="underline">All Work</button>
                    <button className="text-gray-500 hover:text-black">Strategy</button>
                    <button className="text-gray-500 hover:text-black">Creative</button>
                    <button className="text-gray-500 hover:text-black">PR</button>
                </div>
            </div>

            {/* Masonry-ish Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
                {projects.map((project, index) => {
                    // Custom span logic based on "size" property to mimic masonry
                    let colSpan = "lg:col-span-6";
                    if (project.size === "large") colSpan = "lg:col-span-8";
                    if (project.size === "small") colSpan = "lg:col-span-4";
                    if (project.size === "tall") colSpan = "lg:col-span-4 lg:row-span-2";
                    
                    return (
                        <motion.div 
                            key={project.id}
                            className={`group cursor-pointer ${colSpan}`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="overflow-hidden mb-4 relative">
                                <motion.img 
                                    src={project.image} 
                                    alt={project.client} 
                                    className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.5 }}
                                />
                            </div>
                            <h4 className="text-2xl md:text-3xl font-black uppercase mb-2 leading-none font-display tracking-wide">
                                {project.client}
                            </h4>
                            <p className="text-sm md:text-base text-gray-600 max-w-md font-medium leading-relaxed">
                                {project.description}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    </section>
  );
};

export default WorkGrid;