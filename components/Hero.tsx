'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import Image from 'next/image';
import profileImage from '../assets/PortfolioPicture.png';

/**
 * ---- Palette: pure-black terminal theme ----
 * black        #000000  page background
 * panel        #0D0D0D  window / card background
 * panelHeader  #181818  titlebar background
 * line         #ffffff1a (white/10) borders
 * white        #F2F2F2  primary text
 * grey         #8A8A8A  muted / secondary text
 * green        #33FF7A  live prompt / success text — the one saturated accent
 * orange       #E95420  Ubuntu-orange, used sparingly for the CTA + cursor
 */

// ---- Boot sequence script -------------------------------------------------
// Each step types out, waits, then reveals its "output" instantly (real
// terminals don't type output, only input — output just appears).
const BOOT_STEPS = [
    { cmd: 'whoami', output: 'guest' },
    { cmd: 'sudo ./init_portfolio.sh', password: true, output: '[sudo] password accepted' },
    { cmd: 'systemctl start ui.service', output: 'Starting UI renderer ... done' },
];

function useBootSequence(onFinish: () => void) {
    const [stepIndex, setStepIndex] = useState(0);
    const [typedLen, setTypedLen] = useState(0);
    const [showOutput, setShowOutput] = useState<boolean[]>([]);
    const [phase, setPhase] = useState('typing'); // typing -> progress -> done
    const [progress, setProgress] = useState(0);
    const finished = useRef(false);

    useEffect(() => {
        let cancelled = false;
        let step = 0;
        let char = 0;

        function typeStep() {
            if (cancelled) return;
            if (step >= BOOT_STEPS.length) {
                setPhase('progress');
                return;
            }
            char += 1;
            const len = BOOT_STEPS[step].cmd.length;
            setStepIndex(step);
            setTypedLen(char);

            if (char >= len) {
                setTimeout(() => {
                    if (cancelled) return;
                    setShowOutput((prev) => {
                        const next = [...prev];
                        next[step] = true;
                        return next;
                    });
                    setTimeout(() => {
                        step += 1;
                        char = 0;
                        typeStep();
                    }, 320);
                }, 200);
            } else {
                setTimeout(typeStep, 32 + Math.random() * 40);
            }
        }

        const startTimer = setTimeout(typeStep, 400);
        return () => {
            cancelled = true;
            clearTimeout(startTimer);
        };
    }, []);

    useEffect(() => {
        if (phase !== 'progress') return undefined;
        let cancelled = false;
        let pct = 0;
        function step() {
            if (cancelled) return;
            pct += 4 + Math.random() * 8;
            setProgress(Math.min(100, Math.round(pct)));
            if (pct >= 100) {
                setTimeout(() => {
                    if (cancelled) return;
                    setPhase('done');
                    if (!finished.current) {
                        finished.current = true;
                        setTimeout(onFinish, 450);
                    }
                }, 350);
            } else {
                setTimeout(step, 60);
            }
        }
        const t = setTimeout(step, 150);
        return () => {
            cancelled = true;
            clearTimeout(t);
        };
    }, [phase, onFinish]);

    return { stepIndex, typedLen, showOutput, phase, progress };
}

function Cursor({ color = '#F2F2F2' }) {
    return (
        <motion.span
            className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[1px] align-middle"
            style={{ backgroundColor: color }}
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        />
    );
}

function BootScreen({ onFinish }: { onFinish: () => void }) {
    const { stepIndex, typedLen, showOutput, phase, progress } = useBootSequence(onFinish);
    const barWidth = 28;
    const filled = Math.round((progress / 100) * barWidth);
    const bar = '█'.repeat(filled) + '░'.repeat(barWidth - filled);

    return (
        <motion.div
            key="boot"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-4"
        >
            <div className="w-full max-w-lg font-mono text-[13px] sm:text-sm">
                {BOOT_STEPS.map((step, i) => {
                    if (i > stepIndex) return null;
                    const isCurrent = i === stepIndex && phase === 'typing';
                    const text = isCurrent ? step.cmd.slice(0, typedLen) : step.cmd;
                    const revealed = showOutput[i];

                    return (
                        <div key={i} className="mb-2">
                            <div className="flex items-center text-[#F2F2F2]">
                                <span className="mr-2 text-[#E95420]">$</span>
                                <span>
                                    {step.password && revealed !== undefined
                                        ? '•'.repeat(step.cmd.length)
                                        : text}
                                </span>
                                {isCurrent && <Cursor />}
                            </div>
                            {revealed && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="pl-4 text-[#33FF7A]"
                                >
                                    {step.output}
                                </motion.div>
                            )}
                        </div>
                    );
                })}

                {phase !== 'typing' && (
                    <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 text-[#8A8A8A]"
                    >
                        <div className="mb-1 flex items-center gap-2">
                            <span>$</span>
                            <span className="text-[#F2F2F2]">launch --portfolio</span>
                        </div>
                        <div className="flex items-center gap-3 pl-4">
                            <span className="tracking-tight text-[#E95420]">{bar}</span>
                            <span className="tabular-nums text-[#F2F2F2]">{progress}%</span>
                        </div>
                        {phase === 'done' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="pl-4 text-[#33FF7A]"
                            >
                                Ready.
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}

// ---- Hero terminal typewriter (post-boot headline) ------------------------
const TERMINAL_LINES = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'Product-Focused Full Stack Developer' },
    { type: 'cmd', text: 'cat mission.txt' },
    {
        type: 'out',
        text: 'Building production-grade web applications with a product mindset — from API architecture to shipped product.',
    },
    { type: 'cmd', text: './view-work.sh' },
];

function useTypewriter(lines: { type: string; text: string }[], active: boolean) {
    const [renderedCounts, setRenderedCounts] = useState<number[]>([]);
    const [lineIndex, setLineIndex] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (!active) return undefined;
        let cancelled = false;
        let curLine = 0;
        let curChar = 0;
        setRenderedCounts([]);
        setLineIndex(0);
        setDone(false);

        const CHAR_SPEED = 26;
        const LINE_DELAY = 360;

        function tick() {
            if (cancelled) return;
            if (curLine >= lines.length) {
                setDone(true);
                return;
            }
            curChar += 1;
            const len = lines[curLine].text.length;
            setRenderedCounts((prev) => {
                const next = [...prev];
                next[curLine] = Math.min(curChar, len);
                return next;
            });
            setLineIndex(curLine);

            if (curChar >= len) {
                curLine += 1;
                curChar = 0;
                setTimeout(tick, LINE_DELAY);
            } else {
                setTimeout(tick, CHAR_SPEED);
            }
        }

        const startTimer = setTimeout(tick, 300);
        return () => {
            cancelled = true;
            clearTimeout(startTimer);
        };
    }, [active, lines]);

    return { renderedCounts, lineIndex, done };
}

export default function Hero() {
    const [booting, setBooting] = useState(true);
    const { renderedCounts, lineIndex, done } = useTypewriter(TERMINAL_LINES, !booting);

    return (
        <>
            <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&family=Ubuntu+Mono:wght@400;700&display=swap');
        .font-ubuntu-mono {
          font-family: 'Ubuntu Mono', ui-monospace, monospace;
        }
      `}</style>

            <AnimatePresence>
                {booting && <BootScreen onFinish={() => setBooting(false)} />}
            </AnimatePresence>

            <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 py-20 sm:px-6 lg:px-8">
                {/* Subtle glow blobs — kept faint so the black background reads as black */}
                <div className="absolute -z-10 left-20 top-20 h-72 w-72 animate-pulse rounded-full bg-[#E95420]/10 blur-[110px]" />
                <div className="absolute -z-10 bottom-20 right-20 h-96 w-96 animate-pulse rounded-full bg-[#33FF7A]/5 blur-[110px] delay-700" />

                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
                    {/* Photo, framed like a terminal-adjacent image viewer window */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={!booting ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.8 }}
                        className="relative order-first lg:order-last"
                    >
                        <div className="relative mx-auto h-64 w-64 max-w-md md:h-80 md:w-80 lg:aspect-square lg:h-auto lg:w-full">
                            <div className="absolute inset-0 animate-[spin_10s_linear_infinite] rounded-full border-2 border-[#E95420]/25" />
                            <div className="absolute inset-4 animate-[spin_15s_linear_infinite_reverse] rounded-full border border-[#33FF7A]/20" />

                            <div className="absolute inset-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D0D] shadow-2xl">
                                <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#181818] px-3 py-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#E95420]" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#8A8A8A]" />
                                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                                    <span className="ml-2 truncate font-ubuntu-mono text-[10px] text-[#8A8A8A]">
                                        avatar.png — Image Viewer
                                    </span>
                                </div>
                                <div className="h-full w-full overflow-hidden">
                                    <Image
                                        src={profileImage}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Terminal window with the post-boot typing intro */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={!booting ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 text-center lg:text-left"
                    >
                        <div className="mx-auto max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#0D0D0D] text-left font-ubuntu-mono shadow-2xl lg:mx-0">
                            <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#181818] px-3 py-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#E95420]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#8A8A8A]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                                <span className="ml-2 text-[11px] text-[#8A8A8A]">
                                    guest@portfolio: ~
                                </span>
                            </div>

                            <div className="min-h-[230px] p-4 text-[13px] leading-relaxed sm:p-5 sm:text-sm">
                                {TERMINAL_LINES.map((line, i) => {
                                    const count = renderedCounts[i] || 0;
                                    const visibleText = line.text.slice(0, count);
                                    const isCurrentLine = i === lineIndex && !done;

                                    if (i > lineIndex && !done) return null;

                                    if (line.type === 'cmd') {
                                        return (
                                            <div key={i} className="mb-2 whitespace-pre-wrap break-words">
                                                <span className="text-[#33FF7A]">guest@portfolio</span>
                                                <span className="text-[#8A8A8A]">:~$ </span>
                                                <span className="text-[#F2F2F2]">{visibleText}</span>
                                                {isCurrentLine && <Cursor />}
                                            </div>
                                        );
                                    }
                                    return (
                                        <div
                                            key={i}
                                            className="mb-3 whitespace-pre-wrap break-words text-[#8A8A8A]"
                                        >
                                            {visibleText}
                                            {isCurrentLine && <Cursor />}
                                        </div>
                                    );
                                })}

                                <AnimatePresence>
                                    {done && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.15, duration: 0.4 }}
                                        >
                                            <motion.a
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                                href="#projects"
                                                className="mt-1 inline-flex items-center gap-2 rounded-md bg-[#E95420] px-5 py-2.5 font-ubuntu-mono text-xs font-bold text-black shadow-lg shadow-[#E95420]/20 transition-colors hover:bg-[#F06B36] sm:text-sm"
                                            >
                                                <span>$</span> Executing view-work.sh
                                            </motion.a>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="flex justify-center gap-6 pt-2 text-2xl text-[#8A8A8A] lg:justify-start">
                            <a href="#" className="transition-colors hover:text-[#E95420]">
                                <FaGithub />
                            </a>
                            <a href="#" className="transition-colors hover:text-[#E95420]">
                                <FaLinkedin />
                            </a>
                            <a href="#" className="transition-colors hover:text-[#E95420]">
                                <FaTwitter />
                            </a>
                            <a href="#" className="transition-colors hover:text-[#E95420]">
                                <FaEnvelope />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}