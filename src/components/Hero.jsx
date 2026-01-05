import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Laptop, Sparkles, Github, Linkedin, Mail } from 'lucide-react';

const FloatingIcon = ({ icon: Icon, delay, x, y, size = 48 }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{
            opacity: [0.2, 0.5, 0.2],
            y: [0, -20, 0],
            x: [0, 10, 0]
        }}
        transition={{
            duration: 5,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut"
        }}
        className="absolute text-primary/30 pointer-events-none"
        style={{ left: x, top: y }}
    >
        <Icon size={size} />
    </motion.div>
);

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
            {/* Background elements */}
            <div className="absolute inset-0 z-0">
                <FloatingIcon icon={Brain} delay={0} x="10%" y="20%" size={64} />
                <FloatingIcon icon={Cpu} delay={1} x="85%" y="15%" size={56} />
                <FloatingIcon icon={Database} delay={2} x="15%" y="70%" size={48} />
                <FloatingIcon icon={Laptop} delay={3} x="80%" y="75%" size={60} />
                <FloatingIcon icon={Sparkles} delay={4} x="50%" y="10%" size={32} />

                {/* Glow gradients */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
            </div>

            <div className="relative z-10 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="inline-block py-1 px-4 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm mb-6"
                    >
                        Open for opportunities
                    </motion.span>
                    <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tight">
                        Hi, I'm <span className="text-primary glow-text">Dhanalakshmi</span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-medium text-neutral-400 mb-8 max-w-2xl mx-auto">
                        AI / Machine Learning Engineer crafting the next generation of
                        <span className="text-white"> intelligent systems.</span>
                    </h2>

                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                        >
                            Get in Touch
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#projects"
                            className="px-8 py-4 glass text-white rounded-xl font-bold text-lg hover:bg-white/5 transition-all"
                        >
                            View Projects
                        </motion.a>
                    </div>

                    <div className="flex justify-center gap-6 text-neutral-400">
                        {[
                            { icon: Github, href: "https://github.com", label: "GitHub" },
                            { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                            { icon: Mail, href: "mailto:hello@example.com", label: "Email" }
                        ].map((social, i) => (
                            <motion.a
                                key={social.label}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 + i * 0.1 }}
                                href={social.href}
                                className="hover:text-primary transition-colors p-2"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <social.icon size={24} />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-500"
            >
                <div className="w-6 h-10 border-2 border-neutral-700 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-primary rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
