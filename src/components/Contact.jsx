import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';

const ContactInfo = ({ icon: Icon, title, value, href }) => (
    <a
        href={href}
        className="flex items-center gap-6 p-6 glass rounded-2xl glow-border group transition-all"
    >
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
            <Icon size={24} />
        </div>
        <div>
            <p className="text-sm text-neutral-500 font-bold uppercase tracking-widest mb-1">{title}</p>
            <p className="text-lg font-medium text-white">{value}</p>
        </div>
    </a>
);

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Let's <span className="text-primary">Connect</span></h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                <p className="mt-6 text-neutral-400 max-w-2xl mx-auto">
                    Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to discussing new opportunities and creative ideas.
                </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-12">
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <ContactInfo
                        icon={Mail}
                        title="Email"
                        value="hello@dhanalakshmi.ai"
                        href="mailto:hello@example.com"
                    />
                    <ContactInfo
                        icon={Phone}
                        title="Phone"
                        value="+91 98765 43210"
                        href="tel:+919876543210"
                    />
                    <ContactInfo
                        icon={MapPin}
                        title="Location"
                        value="Chennai, Tamil Nadu, India"
                        href="#"
                    />

                    <div className="p-8 glass rounded-3xl mt-6">
                        <h4 className="font-bold text-white mb-6 flex items-center gap-2">
                            <span className="w-2 h-6 bg-primary rounded-full" />
                            Follow My Work
                        </h4>
                        <div className="flex gap-4">
                            {[
                                { icon: Github, href: "https://github.com" },
                                { icon: Linkedin, href: "https://linkedin.com" },
                                { icon: Twitter, href: "https://twitter.com" }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neutral-400 hover:bg-primary hover:text-white transition-all"
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <form className="glass p-10 rounded-3xl glow-border">
                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 mb-8">
                            <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Subject</label>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all"
                                placeholder="Collaboration Inquiry"
                            />
                        </div>

                        <div className="flex flex-col gap-2 mb-10">
                            <label className="text-sm font-bold text-neutral-400 uppercase tracking-wider ml-1">Your Message</label>
                            <textarea
                                rows="5"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all resize-none"
                                placeholder="Tell me about your project..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-3 py-5 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all group"
                        >
                            Send Message
                            <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
