import React from 'react';

const Newsletter: React.FC = () => {
  return (
    <section className="bg-white border-t border-gray-200 flex flex-col md:flex-row min-h-[50vh]">
        {/* Left Side - Text */}
        <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-between border-r border-gray-200">
            <div>
                <h2 className="text-6xl md:text-8xl font-black uppercase mb-6 font-display tracking-wide">Etcetera</h2>
                <p className="text-lg font-medium max-w-md">
                    Need to get your finger on the pulse? Sign up to our newsletter, <span className="italic font-serif">Etcetera</span>, and join over 15k people getting the latest in design, branding and culture news.
                </p>
            </div>
            
            <form className="mt-12 flex items-center border-b-2 border-black pb-2 w-full max-w-md">
                <input 
                    type="email" 
                    placeholder="Your email address..." 
                    className="bg-transparent border-none outline-none flex-grow text-lg placeholder-gray-500"
                />
                <button type="submit" className="text-sm font-bold uppercase hover:opacity-70 tracking-widest">
                    → Sign Me Up
                </button>
            </form>
        </div>

        {/* Right Side - Image/Post */}
        <div className="w-full md:w-1/2 relative bg-gray-100 group overflow-hidden">
             <div className="absolute top-8 left-8 z-10">
                 <span className="bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest">Our Culture Newsletter</span>
             </div>
             <img 
                src="https://picsum.photos/1000/1000?random=30" 
                alt="Newsletter Feature" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-3xl font-bold uppercase leading-none tracking-wide">Why the Middle East is becoming hospitality's new centre of gravity</h3>
            </div>
        </div>
    </section>
  );
};

export default Newsletter;