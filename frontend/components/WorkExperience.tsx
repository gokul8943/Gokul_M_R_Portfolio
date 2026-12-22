'use client';

import { motion } from 'framer-motion';

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  responsibilities?: string[];
  achievements?: string[];
  displayOrder: number;
  isVisible: boolean;
  technologies?: Array<{ id: string; name: string; category: string; icon?: string }>;
}

interface WorkExperienceProps {
  experiences?: Experience[];
}

export default function WorkExperience({ experiences: experiencesProp = [] }: WorkExperienceProps) {
    // Filter to visible experiences only
    const experiences = experiencesProp.filter((e) => e.isVisible);

    // Animation presets for log tracing
    const terminalContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const logRow = {
        hidden: { opacity: 0, y: 10 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { type: "spring" as const, stiffness: 100, damping: 15 }
        }
    };

    // Empty state
    if (experiences.length === 0) {
        return (
            <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono">
                <div className="max-w-4xl mx-auto">
                    
                    {/* Section Title */}
                    <div className="text-center mb-12">
                        <p className="text-xs text-emerald-400 uppercase tracking-widest">// Trace production timeline</p>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
                            history --verbose
                        </h2>
                    </div>

                    {/* Terminal Shell Panel */}
                    <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden text-xs md:text-sm">
                        
                        {/* Header Controls */}
                        <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/30" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                                <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
                            </div>
                            <span className="text-xs text-zinc-500 font-medium">sh — query_experience.log</span>
                            <div className="w-12" />
                        </div>

                        {/* Terminal Body Screen */}
                        <motion.div 
                            variants={terminalContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="p-6 md:p-8 space-y-12"
                        >
                            {/* Initial Executed Prompt */}
                            <motion.div variants={logRow} className="space-y-1">
                                <p className="text-zinc-500">
                                    <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ journalctl -u employment.service --no-pager
                                </p>
                                <p className="text-zinc-600 italic">[Decoding historic sector tables...]</p>
                            </motion.div>

                            <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-zinc-600">
                                <span>[No experience records found]</span>
                                <div className="flex items-center gap-1.5">
                                    <span>guest@developer:~#</span>
                                    <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Custom Blinker Routine */}
                <style jsx global>{`
                    @keyframes blink {
                        0%, 100% { opacity: 1; }
                        50% { opacity: 0; }
                    }
                `}</style>
            </section>
        );
    }

    return (
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono">
            <div className="max-w-4xl mx-auto">
                
                {/* Section Title */}
                <div className="text-center mb-12">
                    <p className="text-xs text-emerald-400 uppercase tracking-widest">// Trace production timeline</p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
                        history --verbose
                    </h2>
                </div>

                {/* Terminal Shell Panel */}
                <div className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden text-xs md:text-sm">
                    
                    {/* Header Controls */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/30" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
                        </div>
                        <span className="text-xs text-zinc-500 font-medium">sh — query_experience.log</span>
                        <div className="w-12" />
                    </div>

                    {/* Terminal Body Screen */}
                    <motion.div 
                        variants={terminalContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="p-6 md:p-8 space-y-12"
                    >
                        {/* Initial Executed Prompt */}
                        <motion.div variants={logRow} className="space-y-1">
                            <p className="text-zinc-500">
                                <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ journalctl -u employment.service --no-pager
                            </p>
                            <p className="text-zinc-600 italic">[Decoding historic sector tables...]</p>
                        </motion.div>

                        {/* Staggered Experience Streams */}
                        {experiences.map((exp, idx) => (
                            <div key={exp.id || idx} className="relative group">
                                
                                {/* Process Thread Identity Line */}
                                <motion.div variants={logRow} className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                                    <div className="flex items-center flex-wrap gap-2.5">
                                        <span className="text-emerald-500 font-bold text-base">⌃</span>
                                        <span className="text-zinc-500 font-bold">[{exp.startDate.slice(0,4)} - {exp.isCurrent ? 'PRESENT' : exp.endDate?.slice(0,4)}]</span>
                                        <h3 className="text-white text-base font-bold tracking-wide">{exp.role}</h3>
                                        <span className="text-zinc-600">@</span>
                                        <span className="text-emerald-400 font-bold underline decoration-zinc-800 underline-offset-4">{exp.company}</span>
                                    </div>
                                    
                                    {/* System Core Registry Status Tag */}
                                    <span className={`px-2 py-0.5 text-[10px] rounded border font-bold ${exp.isCurrent ? 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20' : 'text-blue-400 border-blue-500/30 bg-blue-950/20'} self-start md:self-auto`}>
                                        {exp.isCurrent ? 'ACTIVE_NODE' : 'ARCHIVED_NODE'}::{exp.isCurrent ? 'RUNNING' : 'EXIT_SUCCESS (0)'}
                                    </span>
                                </motion.div>

                                {/* Structural Tree Content Block */}
                                <div className="space-y-3 pl-2 md:pl-4 border-l border-zinc-800/80 ml-2 relative">
                                    
                                    {/* Task description parameter path */}
                                    <motion.div variants={logRow} className="flex items-start gap-2 text-zinc-400 leading-relaxed">
                                        <span className="text-zinc-600 select-none font-bold">├── <span className="text-zinc-700 font-normal">desc:</span></span>
                                        <p className="flex-1 text-sm">{exp.description}</p>
                                    </motion.div>

                                    {/* Tech array tracking parameter path */}
                                    <motion.div variants={logRow} className="flex items-start gap-2">
                                        <span className="text-zinc-600 select-none font-bold mt-1">└── <span className="text-zinc-700 font-normal">deps:</span></span>
                                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                                            {exp.technologies?.map((skill, skillIdx) => (
                                                <span 
                                                    key={skill.id || skillIdx} 
                                                    className="px-2 py-0.5 text-[10px] rounded bg-zinc-900 border border-zinc-800/60 text-zinc-400 hover:border-emerald-500/20 hover:text-white transition-colors duration-200"
                                                >
                                                    {skill.name}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        ))}

                        {/* Terminal Complete Signal */}
                        <motion.div variants={logRow} className="pt-4 border-t border-zinc-900 flex items-center justify-between text-zinc-600">
                            <span>[Process completed successfully]</span>
                            <div className="flex items-center gap-1.5">
                                <span>guest@developer:~#</span>
                                <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                            </div>
                        </motion.div>

                    </motion.div>
                </div>

            </div>

            {/* Custom Blinker Routine */}
            <style jsx global>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}
