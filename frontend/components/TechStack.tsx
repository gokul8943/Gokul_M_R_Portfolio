'use client';

import { motion, Variants } from 'framer-motion';
import { FaReact, FaNodeJs, FaDocker, FaGitAlt } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiMongodb, SiPostman, SiAmazon, SiTailwindcss } from 'react-icons/si';
import { useState, useEffect } from 'react';

export interface Technology {
  id: string;
  name: string;
  category: string;
  icon?: string;
  experienceLevel?: string;
  displayOrder: number;
  isVisible: boolean;
}

interface TechStackProps {
  technologies?: Technology[];
}

// Map icon names to actual icon components for backward compatibility
const ICON_MAP: Record<string, any> = {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  SiNextdotjs,
  SiTypescript,
  SiMongodb,
  SiPostman,
  SiAmazon,
  SiTailwindcss,
};

export default function TechStack({ technologies: technologiesProp = [] }: TechStackProps) {
    // Filter to visible technologies only
    const technologies = technologiesProp.filter((t) => t.isVisible);

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    // Empty state
    if (technologies.length === 0) {
        return (
            <section id="tech-stack" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 selection:bg-emerald-500/30 selection:text-emerald-400">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// Engine Dependencies</p>
                        <h2 className="text-3xl md:text-4xl font-mono font-bold mt-2 text-white">
                            sys_check --capabilities
                        </h2>
                    </div>
                    <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden font-mono text-xs md:text-sm">
                        <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/40" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                                <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
                            </div>
                            <span className="text-xs text-zinc-500 font-medium">powershell.exe — environment_logs</span>
                            <div className="w-12" />
                        </div>
                        <div className="p-6 md:p-8 text-center text-zinc-500 py-12">
                            <p>[No technologies registered in system]</p>
                            <p className="mt-2 text-xs italic">[Add technologies via admin dashboard]</p>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // Terminal container child staggering rules
    const gridVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95, y: 15 },
        visible: { 
            opacity: 1, 
            scale: 1, 
            y: 0,
            transition: { type: "spring" as const, stiffness: 120, damping: 14 }
        }
    };

    return (
        <section id="tech-stack" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 selection:bg-emerald-500/30 selection:text-emerald-400">
            <div className="max-w-5xl mx-auto">
                
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest">// Engine Dependencies</p>
                    <h2 className="text-3xl md:text-4xl font-mono font-bold mt-2 text-white">
                        sys_check --capabilities
                    </h2>
                </div>

                {/* CMD Window Wrapper */}
                <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden font-mono text-xs md:text-sm">
                    
                    {/* Terminal Top Bar */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/40" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
                        </div>
                        <span className="text-xs text-zinc-500 font-medium">powershell.exe — environment_logs</span>
                        <div className="w-12" />
                    </div>

                    {/* Terminal Dashboard Screen */}
                    <div className="p-6 md:p-8 space-y-6">
                        
                        {/* Invoked Command Line */}
                        <div className="space-y-1">
                            <p className="text-zinc-500 text-sm">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ ./diagnose_stack.sh --live-metrics
                            </p>
                            <p className="text-zinc-600 italic animate-pulse">[Initializing stack scan... Modules detected: {technologies.length}]</p>
                        </div>

                        {/* Interactive Grid Modules */}
                        <motion.div 
                            variants={gridVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 pt-2"
                        >
                            {technologies.map((tech, idx) => {
                                const IconComponent = ICON_MAP[tech.icon || ''] || SiPostman;
                                return (
                                    <motion.div
                                        key={tech.id || idx}
                                        variants={cardVariants}
                                        whileHover={{ 
                                            y: -4, 
                                            borderColor: "rgba(16, 185, 129, 0.4)",
                                            backgroundColor: "rgba(20, 20, 20, 0.9)"
                                        }}
                                        className="relative flex flex-col p-4 bg-[#111111] border border-zinc-800/80 rounded-lg group transition-all duration-200 shadow-lg cursor-pointer"
                                    >
                                        {/* Matrix scan lines/glare indicator behind element on hover */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-[linear-gradient(rgba(16,185,129,0.15)_1px,transparent_1px)] bg-[size:100%_4px] transition-opacity duration-300 rounded-lg" />
                                        
                                        {/* Module Header / Metadata */}
                                        <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-3 border-b border-zinc-800/40 pb-1.5 font-bold">
                                            <span className="tracking-tight uppercase">{tech.category}</span>
                                            <span className="text-emerald-500/80 group-hover:text-emerald-400 font-mono">
                                                v1.0
                                            </span>
                                        </div>

                                        {/* Module Core Identity */}
                                        <div className="flex items-center gap-3 my-2">
                                            <div className="text-3xl text-zinc-400 group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 ease-out">
                                                <IconComponent />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-white font-bold tracking-wide text-sm">{tech.name}</span>
                                            </div>
                                        </div>

                                        {/* System Metrics Footer */}
                                        <div className="mt-auto pt-3 text-[10px] flex items-center justify-between text-zinc-500 font-mono">
                                            <span>SYS_STAT:</span>
                                            <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 font-bold group-hover:border-emerald-500/30 group-hover:text-emerald-400 group-hover:bg-emerald-950/20 transition-colors duration-300">
                                                ACTIVE
                                            </span>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>

                        {/* Summary Block */}
                        <div className="mt-6 pt-4 border-t border-zinc-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-500">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1.5 text-emerald-500">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                    All Nodes Functional
                                </span>
                                <span>| Uptime: 100% stable</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span>guest@developer:~#</span>
                                <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            {/* Micro Global Blinker Utility Injection */}
            <style jsx global>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}
