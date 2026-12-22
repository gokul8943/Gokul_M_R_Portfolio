'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription?: string;
  thumbnail?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  category?: string;
  featured: boolean;
  published: boolean;
  displayOrder: number;
  images?: Array<{ id: string; url: string; alt?: string; displayOrder: number }>;
  technologies?: Array<{ id: string; name: string; category: string; icon?: string }>;
}

interface ProjectsProps {
  projects?: Project[];
}

export default function Projects({ projects: projectsProp = [] }: ProjectsProps) {
    // Use provided data or fallback to empty array
    const projects = projectsProp;

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    // Empty state
    if (projects.length === 0) {
        return (
            <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="text-xs text-emerald-400 uppercase tracking-widest">// Accessing indexed binaries</p>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
                            vcs_fetch --repo=portfolio
                        </h2>
                    </div>
                    <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden text-xs md:text-sm">
                        <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
                            </div>
                            <span className="text-xs text-zinc-500 font-medium">bash — remote_repositories.db</span>
                            <div className="w-12" />
                        </div>
                        <div className="p-6 md:p-8 text-center text-zinc-500 py-12">
                            <p>[No projects found in repository]</p>
                            <p className="mt-2 text-xs italic">[Initialize project database via admin dashboard]</p>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // Terminal container child cascading
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
        }
    };

    const projectCardVariants = {
        hidden: { opacity: 0, scale: 0.96, y: 25 },
        visible: { 
            opacity: 1, 
            scale: 1, 
            y: 0,
            transition: { type: "spring" as const, stiffness: 90, damping: 14 }
        }
    };

    return (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono">
            <div className="max-w-7xl mx-auto">
                
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-xs text-emerald-400 uppercase tracking-widest">// Accessing indexed binaries</p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
                        vcs_fetch --repo=portfolio
                    </h2>
                </div>

                {/* Main Console Layout */}
                <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden text-xs md:text-sm">
                    
                    {/* Console Tab Window Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/20" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
                        </div>
                        <span className="text-xs text-zinc-500 font-medium">bash — remote_repositories.db</span>
                        <div className="w-12" />
                    </div>

                    {/* Console Window Interior Workspace */}
                    <div className="p-6 md:p-8 space-y-6">
                        
                        {/* Terminal Typing Executable Block Header */}
                        <div className="space-y-1">
                            <p className="text-zinc-500">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ ls -la --tree ./builds
                            </p>
                            <p className="text-zinc-600 italic animate-pulse">[Fetching target deployments... Pipeline compilation status: SUCCESS]</p>
                        </div>

                        {/* Staggered Build Containers Grid */}
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2"
                        >
                            {projects.map((project, idx) => (
                                <motion.div
                                    key={project.id || idx}
                                    variants={projectCardVariants}
                                    whileHover={{ 
                                        y: -6,
                                        borderColor: "rgba(16, 185, 129, 0.35)",
                                        backgroundColor: "rgba(14, 14, 14, 0.95)"
                                    }}
                                    className="group rounded-xl bg-[#111111] border border-zinc-800/80 overflow-hidden flex flex-col justify-between transition-all duration-200 shadow-xl"
                                >
                                    {/* Project Preview Screen Wrapper */}
                                    <div className="relative h-48 w-full overflow-hidden border-b border-zinc-900 bg-zinc-950">
                                        
                                        {/* Matrix digital CRT filter overlay */}
                                        <div className="absolute inset-0 z-10 pointer-events-none opacity-40 group-hover:opacity-10 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.4)_50%),linear-gradient(90deg,rgba(16,185,129,0.04),rgba(0,0,0,0),rgba(0,0,0,0.04))] bg-[size:100%_4px,6px_100%] transition-opacity duration-300" />
                                        
                                        <img
                                            src={project.thumbnail || '/assets/interview.png'}
                                            alt={project.title}
                                            className="object-cover opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500 ease-out w-full h-full"
                                            loading="lazy"
                                        />
                                        
                                        {/* Dynamic Branch Tag overlay */}
                                        <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded bg-black/80 border border-zinc-800 text-[10px] text-zinc-400 group-hover:border-emerald-500/30 group-hover:text-emerald-400 transition-colors duration-200">
                                            ref: {project.slug}
                                        </div>
                                    </div>

                                    {/* Application Meta & Descriptions */}
                                    <div className="p-5 flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-emerald-500 font-bold select-none">::</span>
                                                <h3 className="text-base font-bold text-white tracking-wide group-hover:text-emerald-400 transition-colors duration-200">
                                                    {project.title}
                                                </h3>
                                            </div>

                                            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed line-clamp-4 mb-5 font-sans">
                                                {project.shortDescription}
                                            </p>
                                        </div>

                                        <div>
                                            {/* Deployment Technology Tags Dependency Log */}
                                            <div className="flex flex-wrap gap-1.5 mb-5 select-none">
                                                {project.technologies?.map((tag, tagIdx) => (
                                                    <span 
                                                        key={tag.id || tagIdx} 
                                                        className="px-2 py-0.5 text-[10px] rounded bg-zinc-900/60 border border-zinc-800 text-zinc-500 group-hover:border-zinc-700/60 group-hover:text-zinc-400 transition-colors duration-200"
                                                    >
                                                        {tag.name}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Direct Operational IO Links */}
                                            <div className="flex items-center gap-4 pt-3 border-t border-zinc-900 text-xs">
                                                {project.githubUrl ? (
                                                    <a 
                                                        href={project.githubUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer" 
                                                        className="flex items-center gap-1.5 text-zinc-500 hover:text-white transition-colors duration-200"
                                                    >
                                                        <FaGithub className="text-sm" /> [src_code]
                                                    </a>
                                                ) : (
                                                    <span className="text-zinc-600 cursor-not-allowed select-none italic">
                                                        [src_offline]
                                                    </span>
                                                )}
                                                
                                                {project.liveDemoUrl ? (
                                                    <a 
                                                        href={project.liveDemoUrl} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer" 
                                                        className="flex items-center gap-1.5 text-emerald-500 hover:text-emerald-400 font-bold transition-colors duration-200"
                                                    >
                                                        <FaExternalLinkAlt className="text-[11px]" /> [live_conn]
                                                    </a>
                                                ) : (
                                                    <span className="text-zinc-600 cursor-not-allowed select-none italic">
                                                        [demo_offline]
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Interactive Completion Bar */}
                        <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-zinc-600 text-xs">
                            <span>[Rendered {projects.length} system configurations from dynamic content]</span>
                            <div className="flex items-center gap-1.5">
                                <span>guest@developer:~#</span>
                                <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            {/* Custom blinking core loop routine */}
            <style jsx global>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}
