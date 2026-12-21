'use client';

import { motion } from 'framer-motion';
import { FaCode, FaServer, FaMobileAlt, FaRocket } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Services() {
    const services = [
        {
            icon: <FaCode />,
            title: "Full-Stack Web Dev",
            desc: "End-to-end web applications using Next.js, React, and Node.js — from database schema to production deployment.",
            id: "SRV-01",
            port: ":3000",
            endpoint: "GET /apps/*"
        },
        {
            icon: <FaServer />,
            title: "API Development",
            desc: "RESTful and GraphQL APIs designed for scalability, maintainability, and clear documentation.",
            id: "SRV-02",
            port: ":8080",
            endpoint: "POST /graphql"
        },
        {
            icon: <FaMobileAlt />,
            title: "UI/UX Development",
            desc: "Responsive, accessible user interfaces built with modern frontend tooling and design systems.",
            id: "SRV-03",
            port: ":6006",
            endpoint: "WS /ui-stream"
        },
        {
            icon: <FaRocket />,
            title: "Deployments",
            desc: "Cloud infrastructure and deployment pipelines on AWS, Vercel, and Docker.",
            id: "SRV-04",
            port: ":443",
            endpoint: "SSL /prod-env"
        },
    ];

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { type: "spring" as const, stiffness: 100, damping: 15 }
        }
    };

    return (
        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono">
            <div className="max-w-6xl mx-auto">
                
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-xs text-emerald-400 uppercase tracking-widest">// Exporting system functions</p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
                        systemctl --list-daemons
                    </h2>
                </div>

                {/* CMD Console Wrapper */}
                <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden text-xs md:text-sm">
                    
                    {/* Console Tab Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/30" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
                        </div>
                        <span className="text-xs text-zinc-500 font-medium">zsh — core_capabilities.conf</span>
                        <div className="w-12" />
                    </div>

                    {/* Console Interior Screen */}
                    <div className="p-6 md:p-8 space-y-6">
                        
                        {/* Interactive Execution Entry */}
                        <div className="space-y-1">
                            <p className="text-zinc-500">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ ./services_daemon.sh --init-routing
                            </p>
                            <p className="text-zinc-600 italic">[Binding functional subroutines to open local networks...]</p>
                        </div>

                        {/* Staggered Services Dashboard Grid */}
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2"
                        >
                            {services.map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={cardVariants}
                                    whileHover={{ 
                                        y: -5,
                                        borderColor: "rgba(16, 185, 129, 0.4)",
                                        backgroundColor: "rgba(17, 17, 17, 0.9)"
                                    }}
                                    className="p-5 bg-[#111111] border border-zinc-800/80 rounded-xl relative flex flex-col justify-between group transition-all duration-200 shadow-md"
                                >
                                    <div>
                                        {/* Meta Registry String */}
                                        <div className="flex items-center justify-between text-[10px] text-zinc-500 font-bold mb-4 tracking-tight">
                                            <span>PID: {service.id}</span>
                                            <span className="text-emerald-500 font-normal group-hover:text-emerald-400">
                                                {service.endpoint}
                                            </span>
                                        </div>

                                        {/* Icon & Title Cluster */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 text-xl group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-colors duration-300">
                                                {service.icon}
                                            </div>
                                            <h3 className="text-base font-bold text-white tracking-wide">{service.title}</h3>
                                        </div>

                                        {/* Main Description */}
                                        <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6">
                                            {service.desc}
                                        </p>
                                    </div>

                                    {/* System Allocation Details */}
                                    <div className="border-t border-zinc-900/60 pt-3 mt-auto flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                                        <div className="flex items-center gap-1">
                                            <span>PORT:</span>
                                            <span className="text-zinc-400 font-bold">{service.port}</span>
                                        </div>
                                        <span className="flex items-center gap-1 text-emerald-500 font-bold">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:animate-ping" />
                                            LISTENING
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Daemon Command Footer */}
                        <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-zinc-600 text-xs">
                            <span>[All background workers mapped and serving requests]</span>
                            <div className="flex items-center gap-1.5">
                                <span>guest@developer:~#</span>
                                <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            {/* Custom blinker loop injector */}
            <style jsx global>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}