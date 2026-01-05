import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2 } from 'lucide-react';

const ProjectCard = ({ title, description, tags, github, demo, image, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -10 }}
        className="group relative flex flex-col h-full glass rounded-3xl overflow-hidden glow-border"
    >
        {/* Project Image Placeholder */}
        <div className="relative h-56 overflow-hidden bg-neutral-900">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="w-full h-full flex items-center justify-center text-primary/20 bg-primary/5 group-hover:scale-110 transition-transform duration-500">
                <Code2 size={80} strokeWidth={1} />
            </div>
            <div className="absolute bottom-4 left-6 z-20">
                <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                        <span key={tag} className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-primary/20 text-primary border border-primary/30 rounded backdrop-blur-md">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>

        <div className="p-8 flex flex-col flex-grow">
            <h3 className="text-2xl font-display font-bold mb-3 text-white group-hover:text-primary transition-colors">
                {title}
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-8 flex-grow">
                {description}
            </p>

            <div className="flex gap-4 pt-6 border-t border-white/5">
                <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-sm font-bold"
                >
                    <Github size={18} /> Code
                </a>
                <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary/10 hover:bg-primary text-white rounded-xl transition-all text-sm font-bold border border-primary/20"
                >
                    <ExternalLink size={18} /> Demo
                </a>
            </div>
        </div>
    </motion.div>
);

const Projects = () => {
    const projects = [
        {
            title: "Real-time Object Detection",
            description: "Implemented a YOLOv8 based object detection system for autonomous vehicle navigation, achieving 95% accuracy on COCO dataset.",
            tags: ["Python", "PyTorch", "OpenCV"],
            github: "https://github.com",
            demo: "https://demo.com"
        },
        {
            title: "Sentiment Analysis Engine",
            description: "A large-scale sentiment analysis tool optimized for social media monitoring using BERT transformers and FastAPI.",
            tags: ["NLP", "Transformers", "FastAPI"],
            github: "https://github.com",
            demo: "https://demo.com"
        },
        {
            title: "Smart Recommendation System",
            description: "Hybernate collaborative filtering model for e-commerce platforms, improving CTR by 15% through personalized product ranking.",
            tags: ["ML", "Scikit-Learn", "Redis"],
            github: "https://github.com",
            demo: "https://demo.com"
        },
        {
            title: "Handwritten Digit Recognition",
            description: "High-performance CNN model for digit recognition with a custom web interface for real-time testing.",
            tags: ["TensorFlow", "React", "Keras"],
            github: "https://github.com",
            demo: "https://demo.com"
        },
        {
            title: "Global Stock Predictor",
            description: "LSTM-based recurrent neural network designed to forecast market trends using historical price data and technical indicators.",
            tags: ["Keras", "Pandas", "finance"],
            github: "https://github.com",
            demo: "https://demo.com"
        },
        {
            title: "AI Medical Diagnoser",
            description: "Leveraging transfer learning to detect early-stage pneumonia in X-ray images with high sensitivity and specificity.",
            tags: ["PyTorch", "HealthcareAI", "ResNet"],
            github: "https://github.com",
            demo: "https://demo.com"
        }
    ];

    return (
        <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
                    <div className="w-24 h-1 bg-primary rounded-full" />
                </div>
                <p className="max-w-md text-neutral-400">
                    A collection of selected works focusing on machine learning, data science, and intelligent software solutions.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, i) => (
                    <ProjectCard key={project.title} {...project} index={i} />
                ))}
            </div>

            <div className="mt-20 text-center">
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 glass rounded-full font-bold hover:bg-white/5 transition-all text-neutral-300 hover:text-white"
                >
                    View More on GitHub <Github size={20} />
                </a>
            </div>
        </section>
    );
};

export default Projects;
