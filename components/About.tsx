'use client';

import { motion, Variants } from 'framer-motion';

export default function About() {
    const features = [
        { title: "Full-Stack Engineering", desc: "Building end-to-end applications — from database schema and API design to responsive frontend implementation and production deployment." },
        { title: "Product Thinking", desc: "Translating product requirements into technical architecture, prioritizing features that deliver real user value and maintainable code." },
        { title: "Backend & APIs", desc: "Designing scalable RESTful and GraphQL APIs, optimizing database queries, and implementing production-ready backend services." },
    ];

    // Animation configurations for terminal lines
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        }
    };

    const lineVariants: Variants = {
        hidden: { opacity: 0, x: -10 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { type: "spring", stiffness: 100, damping: 15 }
        }
    };

    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 selection:bg-emerald-500/30 selection:text-emerald-400">
            <div className="max-w-4xl mx-auto">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// Profile execution</p>
                    <h2 className="text-3xl md:text-4xl font-mono font-bold mt-2 text-white">
                        whoami<span className="text-emerald-400">.sh</span>
                    </h2>
                </div>

                {/* CMD / Terminal Window */}
                <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden font-mono text-sm md:text-base">

                    {/* Terminal Header / Top Bar */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                        </div>
                        <span className="text-xs text-zinc-500 font-medium">bash — about_me.md</span>
                        <div className="w-12" /> {/* Balancing spacer */}
                    </div>

                    {/* Terminal Body */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="p-6 md:p-8 space-y-6 min-h-[450px]"
                    >
                        {/* Command 1: Reading the Journey */}
                        <motion.div variants={lineVariants} className="space-y-1">
                            <p className="text-zinc-500">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ cat journey.txt
                            </p>
                        </motion.div>

                        {/* Journey Content */}
                        <motion.div variants={lineVariants} className="pl-4 border-l-2 border-zinc-800 space-y-4 text-zinc-400 leading-relaxed">
                            <p>
                                I began with a curiosity about how things work on the internet, which grew into a focus on building software that people actually use. Over time, I moved beyond frontend development into full-stack engineering — designing databases, architecting APIs, and shipping complete products.
                            </p>
                            <p>
                                Today, I build full-stack web applications that are performant, maintainable, and production-ready. My work spans API architecture, database design, frontend implementation, and AI-powered features, always with the end user in mind.
                            </p>
                        </motion.div>

                        {/* Command 2: Fetching Core Strengths */}
                        <motion.div variants={lineVariants} className="pt-4">
                            <p className="text-zinc-500">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ ./get_attributes.sh --detailed
                            </p>
                        </motion.div>

                        {/* Features Output Mapping */}
                        <div className="grid grid-cols-1 gap-4 pl-4">
                            {features.map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={lineVariants}
                                    className="p-4 bg-zinc-900/40 border border-zinc-800/50 rounded-lg hover:border-emerald-500/30 transition-colors duration-300 group"
                                >
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span className="text-emerald-500 font-bold group-hover:animate-pulse">➔</span>
                                        <h4 className="text-white font-bold tracking-wide">{feature.title}</h4>
                                    </div>
                                    <p className="text-zinc-400 pl-5 text-xs md:text-sm leading-relaxed">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Terminal Prompt End Accent */}
                        <motion.div variants={lineVariants} className="pt-4 flex items-center gap-2">
                            <p className="text-zinc-500">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$
                            </p>
                            <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                        </motion.div>

                    </motion.div>
                </div>

            </div>

            {/* Subtle global styling injector for terminal cursor pulse */}
            <style jsx global>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}