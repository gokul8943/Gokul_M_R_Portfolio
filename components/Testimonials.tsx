'use client';

import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

export default function Testimonials() {
    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "CEO at TechStart",
            content: "Gokul transformed our vision into a reality. His attention to detail and ability to solve complex problems is unmatched.",
            image: "https://placehold.co/100"
        },
        {
            name: "Michael Chen",
            role: "Product Manager",
            content: "Working with Gokul was a breeze. He delivered the project ahead of schedule and the code quality was excellent.",
            image: "https://placehold.co/100"
        }
    ];

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-emerald-400 text-xs font-mono uppercase tracking-widest">// Client feedback</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 text-white">Client <span className="text-emerald-400">Stories</span></h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {testimonials.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 border border-zinc-800/50 bg-[#0c0c0c] rounded-2xl shadow-xl"
                        >
                            <FaQuoteLeft className="text-4xl text-emerald-400/20 mb-6" />
                            <p className="text-zinc-400 mb-6 italic leading-relaxed">&quot;{item.content}&quot;</p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center">
                                    <span className="text-zinc-500 text-sm font-mono">{item.name.charAt(0)}</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">{item.name}</h4>
                                    <span className="text-sm text-zinc-500">{item.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
