import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
    FileText, Image as ImageIcon, Video, Code2,
    CheckCircle2, Cpu, Zap, ShieldCheck, ArrowRight
} from 'lucide-react';

const Services = () => {
    const servicesList = [
        {
            icon: <FileText className="text-blue-500" size={32} />,
            title: "AI Text Detection",
            tag: "LLM Analysis",
            desc: "ChatGPT, GPT-4, Claude, aur Gemini jaise model se likhe gaye content ko deep semantic aur predictability metrics ke sath catch karta hai.",
            features: ["Plagiarism & AI overlap score", "Paragraph-by-paragraph breakdown", "Perplexity & Burstiness mapping"],
            color: "from-blue-500/10 to-transparent",
            borderColor: "group-hover:border-blue-500/30"
        },
        {
            icon: <ImageIcon className="text-purple-500" size={32} />,
            title: "AI Image Verification",
            tag: "Computer Vision",
            desc: "Midjourney, DALL-E, aur Stable Diffusion se bane synthetic graphics ko metadata, artifacting, aur pixel distortions ke help se verify karta hai.",
            features: ["GAN signature tracing", "Error Level Analysis (ELA)", "Metadata analysis"],
            color: "from-purple-500/10 to-transparent",
            borderColor: "group-hover:border-purple-500/30"
        },
        {
            icon: <Video className="text-emerald-500" size={32} />,
            title: "Deepfake & Video Guard",
            tag: "Temporal Engine",
            desc: "Sora, Runway, ya advanced morphing tool dwara manipulate kiye gaye high-risk deepfakes ko biometric anomalies aur temporal flaws se trace karta hai.",
            features: ["Facial artifact analysis", "Frame consistency check", "Audio-video sync mismatch"],
            color: "from-emerald-500/10 to-transparent",
            borderColor: "group-hover:border-emerald-500/30"
        },
        {
            icon: <Code2 className="text-amber-500" size={32} />,
            title: "Enterprise API Access",
            tag: "Developer Tools",
            desc: "Apne business platforms, educational portals, ya CMS plugins ke sath humari fast analysis core engine ko seamless API endpoints ke throug connect karein.",
            features: ["Ultra-low latency responses", "Comprehensive JSON payloads", "Secure HTTPS webhooks"],
            color: "from-amber-500/10 to-transparent",
            borderColor: "group-hover:border-amber-500/30"
        }
    ];

    return (
        <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden antialiased">

            {/* STICKY NAVBAR */}
            <div className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
                <Navbar />
            </div>

            <main className="w-full flex-grow">

                {/* 1. HERO HEADER */}
                <section className="relative px-6 pt-24 pb-16 text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/30 via-slate-950 to-black">
                    <div className="max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                            <Zap size={12} className="animate-pulse" /> Advanced Toolkit
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white">
                            Humari <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Detection Capabilities</span>
                        </h1>
                        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                            Synthetic content se fight karne ke liye design kiya gaya complete system. Integrity check karein, data secure rakhein, aur fraud media ko real-time identify karein.
                        </p>
                    </div>
                </section>

                {/* 2. SERVICES GRID */}
                <section className="py-12 px-6 max-w-7xl mx-auto w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {servicesList.map((service, index) => (
                            <div
                                key={index}
                                className={`group relative rounded-3xl bg-slate-900/40 p-8 border border-slate-900 transition-all duration-300 hover:bg-slate-900/60 flex flex-col justify-between overflow-hidden shadow-lg hover:-translate-y-1 ${service.borderColor}`}
                            >
                                {/* Decorative Subtle Radial Shading inside cards */}
                                <div className={`absolute top-0 left-0 w-64 h-64 bg-gradient-to-br ${service.color} blur-3xl rounded-full opacity-40 -translate-x-12 -translate-y-12 z-0 pointer-events-none`}></div>

                                <div className="relative z-10 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 shadow-inner">
                                            {service.icon}
                                        </div>
                                        <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/50 uppercase tracking-wide">
                                            {service.tag}
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-bold text-white tracking-tight">{service.title}</h3>
                                        <p className="text-slate-400 text-sm md:text-base leading-relaxed">{service.desc}</p>
                                    </div>

                                    {/* Bullet points mapping */}
                                    <ul className="space-y-2.5 border-t border-slate-800/80 pt-5">
                                        {service.features.map((feat, i) => (
                                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                                                <CheckCircle2 className="text-blue-500 shrink-0 mt-0.5" size={16} />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="relative z-10 pt-6 mt-6 border-t border-slate-800/40 flex justify-end">
                                    <button className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-blue-400 group-hover:text-blue-300 transition-colors">
                                        Try Dashboard <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. CORE ENGING INFRASTRUCTURE DETAILS */}
                <section className="py-20 px-6 bg-slate-900/20 border-t border-slate-900">
                    <div className="max-w-5xl mx-auto w-full">
                        <div className="text-center mb-12 space-y-2">
                            <h2 className="text-2xl md:text-4xl font-bold text-white">Why Our Engine Leads</h2>
                            <p className="text-slate-400 text-sm md:text-base">Custom pipelines built for scalability and near-perfect consistency.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 text-center space-y-3">
                                <Cpu size={32} className="text-indigo-400 mx-auto" />
                                <h4 className="font-bold text-white text-base">Multi-Transformer Pipeline</h4>
                                <p className="text-xs text-slate-400 leading-relaxed">Ek sath matching algorithms aur custom NLP classifiers trigger hote hain accurate probability analysis nikalne ke liye.</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 text-center space-y-3">
                                <ShieldCheck size={32} className="text-emerald-400 mx-auto" />
                                <h4 className="font-bold text-white text-base">Anti-Evasion Filtering</h4>
                                <p className="text-xs text-slate-400 leading-relaxed">AI text spinners, paraphrasars, aur obfuscation tricks ko dynamically filter karke actual patterns expose karta hai.</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-900 text-center space-y-3">
                                <Zap size={32} className="text-amber-400 mx-auto" />
                                <h4 className="font-bold text-white text-base">Instant Sandbox Execution</h4>
                                <p className="text-xs text-slate-400 leading-relaxed">Images ho ya videos, async queue loops ensure karte hain ki user ko results under 2-5 seconds ke andhar ready milein.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. PRICING OR CUSTOM CONFIG ENQUIRY INTERFACE */}
                <section className="py-16 px-6">
                    <div className="max-w-4xl mx-auto bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 rounded-3xl p-8 md:p-12 text-center border border-slate-800 shadow-xl">
                        <h3 className="text-2xl md:text-4xl font-bold text-white mb-3">Custom Enterprise Integration Chahiye?</h3>
                        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-6">
                            Agar aapko large-scale text checks, automatic bulk image auditing, ya customized processing speeds ki custom limits chahiye toh contact karein.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-blue-500 text-white font-bold text-sm px-8 py-3 rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/10">
                                Get API Token
                            </button>
                            <button className="bg-slate-950 border border-slate-800 text-slate-300 font-bold text-sm px-8 py-3 rounded-full hover:bg-slate-900 transition-colors">
                                Contact Technical Team
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Services;