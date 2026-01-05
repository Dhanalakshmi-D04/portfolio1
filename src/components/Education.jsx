import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Star } from 'lucide-react';

const EducationItem = ({ title, school, year, description, index }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="relative pl-10 pb-12 last:pb-0 group"
    >
        {/* Timeline Line */}
        <div className="absolute left-0 top-2 bottom-0 w-[2px] bg-neutral-800 group-last:bg-transparent" />

        {/* Timeline Dot */}
        <div className="absolute left-[-6px] top-2 w-3.5 h-3.5 rounded-full bg-neutral-900 border-2 border-primary group-hover:scale-125 transition-transform" />

        <div className="glass p-8 rounded-2xl glow-border">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div>
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
                    <p className="text-primary/80 font-medium">{school}</p>
                </div>
                <span className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold text-neutral-400 border border-white/5">{year}</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">{description}</p>
        </div>
    </motion.div>
);

const CertificationCard = ({ title, issuer, index }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + (index * 0.1) }}
        className="p-6 glass rounded-2xl flex items-center gap-6 group hover:bg-white/5 transition-all glow-border"
    >
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
            <Award size={24} />
        </div>
        <div>
            <h4 className="font-bold text-white mb-1">{title}</h4>
            <p className="text-sm text-neutral-500 font-medium capitalize">{issuer}</p>
        </div>
    </motion.div>
);

const Education = () => {
    const education = [
        {
            title: "Master of Technology in Artificial Intelligence",
            school: "Indian Institute of Technology, Madras",
            year: "2022 - 2024",
            description: "Specialized in Deep Learning and Reinforcement Learning. Graduate research focused on multi-agent systems and edge computing optimization."
        },
        {
            title: "Bachelor of Technology in Computer Science",
            school: "Anna University, Chennai",
            year: "2018 - 2022",
            description: "Foundational studies in algorithms, data structures, and software engineering. Graduated with honors and a strong focus on distributed systems."
        }
    ];

    const certifications = [
        { title: "AWS Certified Machine Learning - Specialty", issuer: "Amazon Web Services" },
        { title: "Deep Learning Specialization", issuer: "DeepLearning.AI / Coursera" },
        { title: "Professional Data Engineer", issuer: "Google Cloud" },
        { title: "Mathematics for Machine Learning", issuer: "Imperial College London" }
    ];

    return (
        <section id="education" className="py-24 px-6 bg-secondary/20">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20">
                    <div>
                        <div className="flex items-center gap-4 mb-12">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <GraduationCap size={28} />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold">Academic <span className="text-primary">Journey</span></h2>
                        </div>

                        <div className="mt-8">
                            {education.map((item, i) => (
                                <EducationItem key={item.title} {...item} index={i} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center gap-4 mb-12">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Award size={28} />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold">Professional <span className="text-primary">Badges</span></h2>
                        </div>

                        <div className="grid gap-6">
                            {certifications.map((cert, i) => (
                                <CertificationCard key={cert.title} {...cert} index={i} />
                            ))}
                        </div>

                        <div className="mt-12 p-8 glass rounded-3xl border-2 border-dashed border-primary/20 flex flex-col items-center text-center">
                            <div className="text-primary mb-4">
                                <Star size={32} />
                            </div>
                            <h4 className="text-lg font-bold mb-2">And much more...</h4>
                            <p className="text-neutral-500 text-sm">Always learning, always growing. Check out my LinkedIn for the full list of honors and participations.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
