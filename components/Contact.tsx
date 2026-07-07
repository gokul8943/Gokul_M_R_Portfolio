'use client';

import { motion } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaTerminal, FaNetworkWired } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Contact() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    const panelVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring" as const, stiffness: 80, damping: 15, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100 } }
    };

    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-zinc-300 font-mono relative overflow-hidden">
            {/* Background cybernetic grid lines */}
            <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="max-w-5xl mx-auto relative z-10">
                
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-xs text-emerald-400 uppercase tracking-widest">// Establish remote socket</p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">
                        net_connect --target=gokul.dev
                    </h2>
                </div>

                {/* Main Terminal Window Frame */}
                <motion.div 
                    variants={panelVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full border border-zinc-800 bg-[#0c0c0c] rounded-xl shadow-2xl overflow-hidden text-xs md:text-sm"
                >
                    {/* Window Control Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-[#141414] border-b border-zinc-800/60 select-none">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/20" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                            <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
                        </div>
                        <span className="text-xs text-zinc-500 font-medium">ssh — secure_mailer.sh</span>
                        <div className="w-12" />
                    </div>

                    {/* Window Screen Area */}
                    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                        
                        {/* Left Hand: Stream Status & Decrypted Object */}
                        <div className="md:col-span-5 space-y-6">
                            
                            <div className="space-y-1">
                                <p className="text-zinc-500">
                                    <span className="text-emerald-400">guest@developer</span>:<span className="text-blue-400">~</span>$ finger gokul
                                </p>
                                <p className="text-zinc-600 italic">[Status: Available for immediate task assignment]</p>
                            </div>

                            {/* Node Configuration Output Card */}
                            <motion.div 
                                variants={itemVariants}
                                className="p-4 bg-[#111111] border border-zinc-800/60 rounded-lg space-y-4"
                            >
                                <div className="flex items-center gap-2 text-zinc-500 font-bold border-b border-zinc-900 pb-2 text-[11px]">
                                    <FaNetworkWired className="text-emerald-500/70" />
                                    <span>CONNECTION_PROPERTIES</span>
                                </div>
                                <div className="space-y-2 text-xs leading-relaxed text-zinc-400">
                                    <p>{"{"}</p>
                                    <p className="pl-4"><span className="text-purple-400">"availability"</span>: <span className="text-emerald-400">"FREELANCE_OR_FULLTIME"</span>,</p>
                                    <p className="pl-4"><span className="text-purple-400">"primary_zone"</span>: <span className="text-emerald-400">"REMOTE_GLOBAL"</span>,</p>
                                    <p className="pl-4"><span className="text-purple-400">"response_sla"</span>: <span className="text-emerald-400">"&lt; 24_HOURS"</span></p>
                                    <p>{"}"}</p>
                                </div>
                            </motion.div>

                            {/* Decrypted Direct Action Link */}
                            <motion.div variants={itemVariants}>
                                <a 
                                    href="mailto:gokulmr441@gmail.com" 
                                    className="block p-4 bg-[#111111] border border-zinc-800/60 rounded-lg group hover:border-emerald-500/30 transition-all duration-200"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all">
                                            <FaEnvelope />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] uppercase font-bold tracking-wider text-zinc-500">DIRECT_DIAL_STDOUT</span>
                                            <span className="font-bold text-white group-hover:text-emerald-400 text-xs sm:text-sm tracking-wide transition-colors">
                                                gokulmr441@gmail.com
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            </motion.div>
                        </div>

                        {/* Right Hand: Interactive Environment Form Payload Builder */}
                        <form 
                            onSubmit={(e) => e.preventDefault()} 
                            className="md:col-span-7 space-y-4"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-zinc-500 uppercase">PARAM_SENDER_NAME:</label>
                                    <div className="relative flex items-center">
                                        <span className="absolute left-3 text-zinc-600 select-none">❯</span>
                                        <input 
                                            type="text" 
                                            required
                                            className="w-full bg-[#111111] border border-zinc-800/80 rounded-lg pl-7 pr-4 py-2.5 text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all" 
                                            placeholder="John Doe" 
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-zinc-500 uppercase">PARAM_SENDER_EMAIL:</label>
                                    <div className="relative flex items-center">
                                        <span className="absolute left-3 text-zinc-600 select-none">❯</span>
                                        <input 
                                            type="email" 
                                            required
                                            className="w-full bg-[#111111] border border-zinc-800/80 rounded-lg pl-7 pr-4 py-2.5 text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all" 
                                            placeholder="john@example.com" 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-zinc-500 uppercase">ARG_TRANSMISSION_SUBJECT:</label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-3 text-zinc-600 select-none">❯</span>
                                    <input 
                                        type="text" 
                                        required
                                        className="w-full bg-[#111111] border border-zinc-800/80 rounded-lg pl-7 pr-4 py-2.5 text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all" 
                                        placeholder="Project Development Architecture Inquiry" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-zinc-500 uppercase">RAW_BODY_PAYLOAD:</label>
                                <div className="relative">
                                    <textarea 
                                        rows={4} 
                                        required
                                        className="w-full bg-[#111111] border border-zinc-800/80 rounded-lg p-3 text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500/40 focus:bg-black/40 transition-all resize-none font-mono" 
                                        placeholder="Describe parameters of assignment or functional objective..." 
                                    />
                                </div>
                            </div>

                            {/* Dispatch Submission Action */}
                            <button 
                                type="submit" 
                                className="w-full py-3 border border-zinc-800 bg-[#141414] hover:bg-emerald-950/10 hover:border-emerald-500/30 text-white hover:text-emerald-400 font-bold rounded-lg shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group tracking-wide text-xs md:text-sm uppercase"
                            >
                                <FaPaperPlane className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /> 
                                [EXECUTE DISPATCH PAYLOAD]
                            </button>
                        </form>
                    </div>

                    {/* Window Bottom State Footer */}
                    <div className="px-6 py-4 bg-[#090909] border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-zinc-600 text-xs">
                        <div className="flex items-center gap-1.5">
                            <FaTerminal className="text-[10px] text-zinc-700" />
                            <span>session_channel_status: SECURE_PIPE</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span>guest@developer:~#</span>
                            <span className="w-2 h-4 bg-emerald-400 animate-[blink_1s_infinite]" />
                        </div>
                    </div>
                </motion.div>

                {/* Micro Portfolio Systemic Copyright Banner */}
                <footer className="mt-16 text-center text-[11px] text-zinc-600 tracking-wider">
                    © {new Date().getFullYear()} GOKUL M R // SYSTEM_BLOCK_RESERVED.
                </footer>
            </div>

            {/* Custom blink core execution loop injection */}
            <style jsx global>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}