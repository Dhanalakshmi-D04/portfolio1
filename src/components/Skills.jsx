import React from 'react';
import { motion } from 'framer-motion';

const SkillBar = ({ name, level, delay }) => (
    <div className="mb-6">
        <div className="flex justify-between mb-2">
            <span className="font-medium text-neutral-300">{name}</span>
            <span className="text-primary font-bold">{level}%</span>
        </div>
        <div className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay, ease: "easeOut" }}
                className="h-full bg-primary"
            />
        </div>
    </div>
);

const SoftSkillCard = ({ name, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay }}
        whileHover={{ y: -5, borderColor: 'rgba(39, 165, 153, 0.5)' }}
        className="px-6 py-4 glass rounded-xl border border-white/5 flex items-center justify-center text-center font-medium hover:text-primary transition-all cursor-default"
    >
        {name}
    </motion.div>
);

const Skills = () => {
    const technicalSkills = [
        {
            category: "Machine Learning", skills: [
                { name: "TensorFlow / PyTorch", level: 85 },
                { name: "Scikit-Learn", level: 90 },
                { name: "Computer Vision", level: 80 },
                { name: "NLP", level: 75 }
            ]
        },
        {
            category: "Programming", skills: [
                { name: "Python", level: 95 },
                { name: "JavaScript (React)", level: 85 },
                { name: "C++", level: 70 },
                { name: "SQL", level: 88 }
            ]
        },
        {
            category: "Tools & Cloud", skills: [
                { name: "Docker", level: 75 },
                { name: "AWS Sagemaker", level: 70 },
                { name: "Git / GitHub", level: 92 },
                { name: "Linux", level: 85 }
            ]
        }
    ];

    const softSkills = [
        "Problem Solving", "Adaptability", "Collaboration", "Critical Thinking",
        "Continuous Learning", "Team Leadership", "Public Speaking", "Data Ethics"
    ];

    return (
        <section id="skills" className="py-24 px-6 bg-secondary/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">My Technical <span className="text-primary">Arsenal</span></h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid lg:grid-cols-3 gap-12 mb-20">
                    {technicalSkills.map((cat, i) => (
                        <motion.div
                            key={cat.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 glass rounded-3xl glow-border"
                        >
                            <h3 className="text-xl font-display font-bold mb-8 text-white flex items-center gap-3">
                                <span className="w-2 h-8 bg-primary rounded-full" />
                                {cat.category}
                            </h3>
                            {cat.skills.map((skill, j) => (
                                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={0.2 + (j * 0.1)} />
                            ))}
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mb-10">
                    <h3 className="text-2xl font-display font-bold mb-8">Complementary Skills</h3>
                    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                        {softSkills.map((skill, i) => (
                            <SoftSkillCard key={skill} name={skill} delay={i * 0.05} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
