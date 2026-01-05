import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Rocket, Heart } from 'lucide-react';

const StatItem = ({ label, value }) => (
    <div className="text-center p-6 glass rounded-2xl glow-border">
        <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">{value}</div>
        <div className="text-neutral-400 text-sm font-medium uppercase tracking-wider">{label}</div>
    </div>
);

const ValueCard = ({ icon: Icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className="p-8 glass rounded-3xl glow-border flex flex-col items-center text-center"
    >
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
            <Icon size={32} />
        </div>
        <h3 className="text-xl font-display font-bold mb-3">{title}</h3>
        <p className="text-neutral-400 leading-relaxed">{description}</p>
    </motion.div>
);

const About = () => {
    const stats = [
        { label: "Years Experience", value: "2+" },
        { label: "Projects Done", value: "15+" },
        { label: "Certifications", value: "8+" },
        { label: "Happy Clients", value: "10+" },
    ];

    const values = [
        {
            icon: Target,
            title: "Precision",
            description: "Crafting highly accurate ML models with attention to every data point.",
            delay: 0.1
        },
        {
            icon: Zap,
            title: "Efficiency",
            description: "Optimizing algorithms for peak performance and minimal latency.",
            delay: 0.2
        },
        {
            icon: Rocket,
            title: "Innovation",
            description: "Staying at the forefront of AI research and implementing cutting-edge tech.",
            delay: 0.3
        },
        {
            icon: Heart,
            title: "Passion",
            description: "Dedicated to solving real-world problems through intelligent automation.",
            delay: 0.4
        }
    ];

    return (
        <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-display font-bold mb-4"
                >
                    Get to Know <span className="text-primary">Who I Am</span>
                </motion.h2>
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    className="w-24 h-1 bg-primary mx-auto rounded-full"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <p className="text-xl text-neutral-300 leading-relaxed mb-8">
                        I am a passionate <span className="text-white font-bold text-2xl">AI Apprentice & Software Engineer</span> with a deep fascination for Machine Learning and Deep Learning. My journey in tech is driven by a desire to bridge the gap between human intuition and machine intelligence.
                    </p>
                    <p className="text-neutral-400 leading-relaxed mb-8">
                        Coming from a strong engineering background, I specialize in building scalable AI solutions that transform complex data into actionable insights. I love working with neural networks, computer vision, and natural language processing.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                        {stats.map((stat) => (
                            <StatItem key={stat.label} {...stat} />
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 md:mt-0">
                    {values.map((v) => (
                        <ValueCard key={v.title} {...v} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
