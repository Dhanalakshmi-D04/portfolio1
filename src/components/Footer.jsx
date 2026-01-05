import React from 'react';
import { Cpu, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <Cpu className="text-primary w-6 h-6" />
                    <span className="text-xl font-display font-bold tracking-tighter">PORTFOLIO <span className="text-neutral-500">/&gt;</span></span>
                </div>

                <p className="text-neutral-500 text-sm flex items-center gap-2">
                    Built with <Heart size={14} className="text-red-500 fill-red-500" /> by Dhanalakshmi © {new Date().getFullYear()}
                </p>

                <div className="flex gap-8 text-neutral-500 text-sm font-medium">
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
