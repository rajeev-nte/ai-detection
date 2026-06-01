import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShieldCheck, Eye, Cpu, FileText, Image as ImageIcon, Video, Sparkles } from 'lucide-react';

const About = () => {
  const coreFeatures = [
    {
      icon: <FileText className="text-blue-500" size={28} />,
      title: "Text Analysis",
      desc: "LLMs like ChatGPT, Claude, aur Gemini se generated text ko deep semantic structures aur perplexity mapping ke zariye detect karta hai."
    },
    {
      icon: <ImageIcon className="text-purple-500" size={28} />,
      title: "Image Forgery Detection",
      desc: "Midjourney, Stable Diffusion, aur DALL-E ke synthetic pattern markers, pixel anomalies, aur GAN signatures ko analyze karta hai."
    },
    {
      icon: <Video className="text-emerald-500" size={28} />,
      title: "Video & Deepfake Guard",
      desc: "Sora, Runway, aur Deepfake models ke temporal inconsistency, facial artifacts, aur frame-by-frame manipulation ko pakadta hai."
    }
  ];

  const stats = [
    { value: "99.4%", label: "Text Accuracy" },
    { value: "98.2%", label: "Image Precision" },
    { value: "95.6%", label: "Deepfake Detection" },
    { value: "< 2s", label: "Analysis Time" }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden antialiased">
      
      {/* FIXED/STICKY NAVBAR WRAPPER */}
      <div className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-900">
        <Navbar />
      </div>
      
      <main className="w-full flex-grow">
        
        {/* 1. HERO SECTION (Adjusted Padding for Sticky Navbar) */}
        <section className="relative min-h-[70vh] flex items-center justify-center px-6 pt-24 pb-20 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40"></div>
          
          <div className="max-w-5xl mx-auto w-full text-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                <Sparkles size={12} /> Guarding Digital Authenticity
              </span>
              
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
                AI or Human? <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 font-serif italic">
                  Know the Truth.
                </span>
              </h1>
              
              <p className="text-slate-400 mt-6 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                Humara platform deep learning models ka use karke text, images, aur videos ko scan karta hai taaki synthetic content aur real human creativity ke beech ka farq saaf ho sake.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 2. OUR MISSION / THE PROBLEM */}
        <section className="py-20 px-6 border-t border-slate-900 bg-slate-950/50">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="w-full lg:w-1/2 space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  Generative AI ke Daur Mein Trust Banaye Rakhna
                </h2>
                <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                  Aaj ke time par AI content create karna bohot aasan ho chuka hai, jisse misinformation, deepfakes, aur plagiarism ka khatra badh gaya hai. Humara mission ek aisa transparent ecosystem banana hai jahan aap ek single click se kisi bhi media ki authenticity check kar sakein.
                </p>
                
                <div className="space-y-4 pt-2">
                  <div className="flex gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                    <ShieldCheck className="text-blue-400 shrink-0 mt-1" size={22} />
                    <div>
                      <h4 className="font-semibold text-white">Advanced Cryptographic & ML Models</h4>
                      <p className="text-sm text-slate-400 mt-0.5">Hum real-time analysis ke liye custom-trained transformer models aur computer vision algorithms ka use karte hain.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                    <Eye className="text-purple-400 shrink-0 mt-1" size={22} />
                    <div>
                      <h4 className="font-semibold text-white">Multi-Modal Detection</h4>
                      <p className="text-sm text-slate-400 mt-0.5">Alag-alag tools par jaane ki zaroorat nahi. Text, image, aur video detection sab ek hi dashboard par available hai.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex justify-center relative">
                <div className="w-full max-w-md aspect-square rounded-3xl bg-gradient-to-tr from-blue-600/20 to-purple-600/20 border border-slate-800 flex items-center justify-center p-8 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm z-0"></div>
                  <Cpu size={80} className="text-blue-500/40 animate-pulse relative z-10" />
                  <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                  <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-purple-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CORE DETECTION CAPABILITIES */}
        <section className="py-20 px-6 bg-slate-900/30 border-y border-slate-900">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Hum Kya Detect Karte Hain?</h2>
              <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">Hamare models digital space ke teen sabse bade media formats ko accurately evaluate karne ke liye design kiye gaye hain.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {coreFeatures.map((feature, idx) => (
                <div key={idx} className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg">
                  <div className="space-y-4">
                    <div className="p-3 rounded-xl bg-slate-950 inline-block border border-slate-800 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. METRICS / STATS */}
        <section className="py-20 px-6 bg-black">
          <div className="max-w-6xl mx-auto w-full">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2 p-6 rounded-2xl bg-slate-950 border border-slate-900">
                  <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 tracking-tight">
                    {stat.value}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-semibold uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CALL TO ACTION (CTA) */}
        <section className="py-16 px-6 mb-12">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-950 via-slate-900 to-purple-950 rounded-3xl p-8 md:p-14 text-center shadow-2xl relative overflow-hidden border border-slate-800">
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Media Verify Karne Ke Liye Tayyar Hain?</h2>
              <p className="text-slate-300 text-base md:text-lg max-w-xl mx-auto opacity-90 leading-relaxed">
                Abhi apna file drop karein ya text paste karke instantly check karein ki content real hai ya kisi machine dwara banaya gaya hai.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                <button className="w-full sm:w-auto bg-blue-500 text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
                  Start Detecting Now
                </button>
                <button className="w-full sm:w-auto bg-slate-950 border border-slate-800 text-slate-300 px-8 py-3.5 rounded-full font-bold text-sm hover:bg-slate-900 transition-colors">
                  Read Documentation
                </button>
              </div>
            </div>
            
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl opacity-50"></div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;