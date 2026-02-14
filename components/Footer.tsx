import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-32 pb-12 px-6">
        <div className="container mx-auto">
            {/* Huge CTA */}
            <div className="mb-32">
                 <h2 className="text-[14vw] leading-[0.8] font-black uppercase font-display tracking-wide">
                    Ready to Talk?
                </h2>
                <h2 className="text-[14vw] leading-[0.8] font-black uppercase font-display tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white hover:text-white transition-colors cursor-pointer">
                    Get In Touch
                </h2>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/20 pt-12 mb-20">
                <div>
                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-6 tracking-widest">Australia / New Zealand / Middle East</h4>
                    <p className="text-2xl font-bold uppercase hover:underline cursor-pointer tracking-wide">hello@weareexample.com</p>
                    <p className="mt-2 text-gray-400">+61 2 9356 0000</p>
                </div>

                <div>
                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-6 tracking-widest">Follow Us</h4>
                    <ul className="space-y-2 text-sm font-bold uppercase tracking-wide">
                        <li><a href="#" className="hover:text-gray-400">Instagram</a></li>
                        <li><a href="#" className="hover:text-gray-400">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-gray-400">Spotify</a></li>
                    </ul>
                </div>

                 <div>
                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-6 tracking-widest">Who We Help</h4>
                    <ul className="space-y-2 text-sm font-medium text-gray-400">
                        <li>Travel & Hotels</li>
                        <li>Consumer Brands</li>
                        <li>Property</li>
                        <li>Entertainment</li>
                        <li>Hospitality</li>
                    </ul>
                </div>

                 <div>
                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-6 tracking-widest">What We Do</h4>
                    <ul className="space-y-2 text-sm font-medium text-gray-400">
                        <li>Strategy</li>
                        <li>Branding</li>
                        <li>Placemaking</li>
                        <li>PR & Culture</li>
                        <li>Social</li>
                        <li>Content</li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center text-xs font-bold text-gray-500 uppercase tracking-widest">
                <div className="mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} Example Agency. All Rights Reserved.
                </div>
                <div className="flex space-x-6">
                    <span>Privacy Policy</span>
                    <span>Terms of Use</span>
                    <span>Credits: Design</span>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;