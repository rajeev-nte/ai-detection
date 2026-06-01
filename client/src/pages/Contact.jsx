import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Send, ShieldCheck, Sparkles } from "lucide-react"; 

function Contact() {
    const { backendUrl } = useContext(AppContext);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        number: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(
                backendUrl + "/api/contact/send",
                formData
            );

            if (data.success) {
                toast.success(data.message);
                setFormData({
                    name: "",
                    email: "",
                    number: "",
                    message: "",
                });
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    return (
        <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden antialiased">
            
            {/* STICKY NAVBAR */}
            <div className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
                <Navbar />
            </div>

            <main className="w-full flex-grow">
                {/* 1. HERO HEADER */}
                <div className="relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-slate-950 to-black py-20 px-6 text-center">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>
                    
                    <div className="relative z-10 max-w-4xl mx-auto space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                            <Sparkles size={12} /> Support Hub
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
                            Get In <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Touch</span>
                        </h1>
                        <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg leading-relaxed">
                            API integration, enterprise inquiries, ya platform usage se jude sawal? Humari team help ke liye ready hai.
                        </p>
                    </div>
                </div>

                {/* 2. CORE CONTENT GRID */}
                <div className="max-w-7xl mx-auto py-12 md:py-20 px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        
                        {/* LEFT COLUMN: CONTACT DETAILS */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-4">Contact Information</h2>
                                <p className="text-slate-400 text-base leading-relaxed">
                                    Digital integrity aur content transparency maintain karne ke liye humse connect karein.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-slate-900 text-blue-400 border border-slate-800 rounded-2xl flex items-center justify-center group-hover:border-blue-500/30 transition-colors">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Call Us</p>
                                        <p className="text-slate-200 font-medium mt-0.5">+91 62995 12125</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-slate-900 text-purple-400 border border-slate-800 rounded-2xl flex items-center justify-center group-hover:border-purple-500/30 transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email Us</p>
                                        <p className="text-slate-200 font-medium mt-0.5">rajeev_2312res964@iitp.ac.in</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-slate-900 text-emerald-400 border border-slate-800 rounded-2xl flex items-center justify-center group-hover:border-emerald-500/30 transition-colors">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Location</p>
                                        <p className="text-slate-200 font-medium mt-0.5">IIT Patna, Bihar, India</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-900 flex items-start gap-4">
                                <ShieldCheck className="text-blue-400 shrink-0 mt-0.5" size={26} />
                                <p className="text-sm text-slate-400 italic leading-relaxed">
                                    Secured Node Encryption: Aapka contact data aur message matrix end-to-end completely private aur confidential rakha jata hai.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: MODERN FORM INTERFACE */}
                        <div className="bg-slate-900/30 p-8 md:p-10 rounded-[2rem] border border-slate-900 shadow-xl relative overflow-hidden group hover:border-slate-800 transition-all">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/5 to-transparent blur-3xl rounded-full z-0 pointer-events-none"></div>
                            
                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <div>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl py-3.5 px-4 text-slate-200 placeholder-slate-500 focus:border-blue-500 focus:bg-slate-950 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl py-3.5 px-4 text-slate-200 placeholder-slate-500 focus:border-blue-500 focus:bg-slate-950 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="number"
                                        placeholder="Mobile Number"
                                        value={formData.number}
                                        onChange={handleChange}
                                        className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl py-3.5 px-4 text-slate-200 placeholder-slate-500 focus:border-blue-500 focus:bg-slate-950 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <textarea
                                        name="message"
                                        placeholder="How can our detection systems assist you?"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 text-slate-200 placeholder-slate-500 focus:border-blue-500 focus:bg-slate-950 outline-none transition-all resize-none"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-500 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 group/btn"
                                >
                                    <Send size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" /> 
                                    Send Transmission
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </main>

            {/* INTEGRATED CLEAN FOOTER */}
            <Footer />
        </div>
    );
}

export default Contact;