import { useState, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import About from "./About";
// import AboutPage from "./About"; // Agar iski zaroorat na ho to commented rehne dein

const API_BASE = "http://localhost:3000/api";

const TABS = [
  { id: "text",  label: "Text Detection",  icon: "📝",  accept: null,       endpoint: "/detect/text"  },
  { id: "image", label: "Image Detection", icon: "🖼️",  accept: "image/*",  endpoint: "/detect/image" },
  { id: "video", label: "Video Detection", icon: "🎬",  accept: "video/*",  endpoint: "/detect/video" },
];

const COLORS = {
  "AI Generated": { bar: "#f87171", badge: "#450a0a", text: "#fca5a5", bg: "#1a0606" },
  "Real":         { bar: "#4ade80", badge: "#052e16", text: "#86efac", bg: "#031a0e" },
  "Uncertain":    { bar: "#facc15", badge: "#422006", text: "#fde047", bg: "#1a100a" },
};

function CircleProgress({ value, color, size = 100 }) {
  const r = 38;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)" }}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="#1f1f1f" strokeWidth="10" />
      <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={c} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)" }} />
    </svg>
  );
}

function ResultCard({ result, mediaType }) {
  const { label, ai_probability, real_probability, confidence } = result;
  const theme = COLORS[label] || COLORS["Uncertain"];
  const aiPct   = Math.round(ai_probability   * 100);
  const realPct = Math.round(real_probability * 100);
  const confPct = Math.round(confidence        * 100);

  return (
    <div style={{
      background: "#0d0d0d",
      border: `1px solid ${theme.bar}40`,
      borderRadius: 16,
      overflow: "hidden",
      animation: "fadeUp .4s ease both",
      boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
    }}>
      {/* Header */}
      <div style={{
        background: theme.bg,
        padding: "24px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        borderBottom: `1px solid ${theme.bar}20`,
      }}>
        <div style={{
          width: 48, height: 48,
          borderRadius: "50%",
          background: theme.badge,
          border: `2px solid ${theme.bar}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24,
        }}>
          {label === "AI Generated" ? "🤖" : label === "Real" ? "✅" : "❓"}
        </div>
        <div>
          <div style={{ fontSize: 11, color: "#888", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
            Detection Result — {mediaType}
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: theme.text, fontFamily: "'Syne', sans-serif" }}>
            {label}
          </div>
        </div>
        <div style={{
          marginLeft: "auto",
          background: theme.badge,
          border: `1px solid ${theme.bar}40`,
          borderRadius: 8,
          padding: "8px 16px",
          fontSize: 13,
          color: theme.text,
          fontWeight: 600,
        }}>
          {confPct}% confidence
        </div>
      </div>

      {/* Score bars */}
      <div style={{ padding: "32px 24px 12px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {[
            { label: "AI Generated", value: aiPct,   color: "#f87171" },
            { label: "Real Content",          value: realPct, color: "#4ade80" },
            { label: "Accuracy",    value: confPct, color: "#a78bfa" },
          ].map(({ label: l, value, color }) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <CircleProgress value={value} color={color} size={95} />
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 700, color,
                  fontFamily: "'Syne', sans-serif",
                }}>
                  {value}%
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#aaa", marginTop: 8, fontWeight: 500 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Extra fields */}
      {(() => {
        const extra = [];
        if (result.word_count   != null) extra.push(["Words",    result.word_count]);
        if (result.width        != null) extra.push(["Size",     `${result.width}×${result.height}`]);
        if (result.duration_seconds != null) extra.push(["Duration",  `${result.duration_seconds}s`]);
        if (result.analyzed_frames  != null) extra.push(["Frames",    `${result.analyzed_frames} / ${result.total_frames}`]);
        if (result.model_used       != null) extra.push(["Model",     result.model_used]);
        if (!extra.length) return null;
        return (
          <div style={{
            margin: "24px 24px 0",
            padding: "20px 0",
            borderTop: "1px solid #1a1a1a",
            display: "flex", flexWrap: "wrap", gap: "16px 32px",
          }}>
            {extra.map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{k}</div>
                <div style={{ fontSize: 14, color: "#ccc", fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>
        );
      })()}

      {/* Gradient Bottom Progress Bar */}
      <div style={{ height: 6, background: "#111", margin: "24px 0 0" }}>
        <div style={{
          height: "100%", width: `${aiPct}%`,
          background: `linear-gradient(90deg, ${theme.bar}, #f43f5e)`,
          transition: "width 1.2s cubic-bezier(.4,0,.2,1)",
        }} />
      </div>
    </div>
  );
}

function Home() {
  const [activeTab, setActiveTab]   = useState("text");
  const [text, setText]             = useState("");
  const [file, setFile]             = useState(null);
  const [dragging, setDragging]     = useState(false);
  const [loading, setLoading]       = useState(false);
  const [result, setResult]         = useState(null);
  const [error, setError]           = useState(null);
  const fileRef = useRef();

  const tab = TABS.find(t => t.id === activeTab);

  const reset = () => { setResult(null); setError(null); };

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    reset();
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }, [activeTab]);

  const onDrag = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  const detect = async () => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      let res;
      if (activeTab === "text") {
        if (!text.trim()) throw new Error("Kuch text likhein.");
        res = await fetch(`${API_BASE}/detect/text`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
      } else {
        if (!file) throw new Error("File select karo.");
        const fd = new FormData();
        fd.append("file", file);
        res = await fetch(`${API_BASE}${tab.endpoint}`, { method: "POST", body: fd });
      }
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `Server error: ${res.status}`);
      }
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-cover bg-center">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap');
        body { background: #030303; color: #f3f4f6; font-family: 'Inter', sans-serif; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
        textarea { outline: none; resize: vertical; font-family: 'Inter', sans-serif; }
        textarea:focus { border-color: #3b82f6 !important; box-shadow: 0 0 0 1px #3b82f6; }
        button { cursor: pointer; font-family: inherit; }
        .tab-btn:hover { color: #fff !important; background: #141414 !important; }
        .detect-btn:hover:not(:disabled) { background: #e5e7eb !important; transform: translateY(-1px); }
        .detect-btn:active:not(:disabled) { transform: translateY(1px); }
        .upload-box:hover { border-color: #3b82f6 !important; background: #07070a !important; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 3px; }
      `}</style>

      {/* Navbar section at top */}
      <Navbar />

      {/* Main Content Dashboard Wrapper */}
      <div style={{ maxWidth: 760, width: "100%", margin: "0 auto", padding: "40px 24px" }}>

        {/* Brand / Title Header */}
        <div style={{ marginBottom: 40, animation: "fadeUp .5s ease both", textAlign: "center" }}>
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 12, letterSpacing: "0.3em",
            textTransform: "uppercase", color: "#6b7280",
            marginBottom: 12,
            fontWeight: 700
          }}>
            🛡️ DeepFake & AI Engine
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(36px, 8vw, 56px)",
            fontWeight: 800, lineHeight: 1.1,
            background: "linear-gradient(to bottom, #ffffff 40%, #9ca3af 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em"
          }}>
            Real ya AI?<br />
            <span style={{ opacity: 0.4 }}>Pata karo abhi.</span>
          </h1>
        </div>

        {/* Navigation Tabs */}
        <div style={{
          display: "flex", gap: 6,
          background: "#090909",
          border: "1px solid #1c1c1c",
          borderRadius: 14,
          padding: 6,
          marginBottom: 20,
          animation: "fadeUp .5s .1s ease both",
        }}>
          {TABS.map(t => (
            <button key={t.id} className="tab-btn"
              onClick={() => { setActiveTab(t.id); setFile(null); reset(); }}
              style={{
                flex: 1, padding: "12px 0",
                background: activeTab === t.id ? "#161616" : "transparent",
                border: activeTab === t.id ? "1px solid #262626" : "1px solid transparent",
                borderRadius: 10,
                color: activeTab === t.id ? "#fff" : "#6b7280",
                fontSize: 14, fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "all .2s cubic-bezier(0.4, 0, 0.2, 1)",
              }}>
              <span style={{ fontSize: 16 }}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Dynamic Input Component Workspace */}
        <div style={{ animation: "fadeUp .5s .15s ease both" }}>
          {activeTab === "text" ? (
            <textarea
              value={text}
              onChange={e => { setText(e.target.value); reset(); }}
              placeholder="Yahan apna sandehit text paste karein jise check karna hai (e.g. Articles, Emails, Blogs)..."
              rows={9}
              style={{
                width: "100%",
                background: "#090909",
                border: "1px solid #1c1c1c",
                borderRadius: 16,
                padding: "20px",
                color: "#e5e7eb",
                fontSize: 15,
                lineHeight: 1.6,
                transition: "all 0.2s"
              }}
            />
          ) : (
            <div className="upload-box"
              onDrop={onDrop}
              onDragOver={onDrag}
              onDragLeave={onDragLeave}
              onClick={() => fileRef.current?.click()}
              style={{
                background: dragging ? "#050714" : "#090909",
                border: `2px dashed ${dragging ? "#3b82f6" : file ? "#262626" : "#1c1c1c"}`,
                borderRadius: 16,
                padding: "56px 24px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all .2s ease-in-out",
              }}>
              <input ref={fileRef} type="file" accept={tab.accept} style={{ display: "none" }}
                onChange={e => handleFile(e.target.files[0])} />
              {file ? (
                <div>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>
                    {activeTab === "image" ? "🖼️" : "🎬"}
                  </div>
                  <div style={{ fontSize: 16, color: "#fff", fontWeight: 600, maxWidth: "90%", margin: "0 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {file.name}
                  </div>
                  <div style={{ fontSize: 13, color: "#6b7280", marginTop: 6, fontWeight: 500 }}>
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                  <div style={{ display: "inline-block", fontSize: 12, color: "#3b82f6", marginTop: 14, background: "rgba(59,130,246,0.1)", padding: "4px 12px", borderRadius: 20, fontWeight: 500 }}>
                    Change File
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: 40, marginBottom: 16, opacity: .6 }}>
                    {activeTab === "image" ? "📥" : "📤"}
                  </div>
                  <div style={{ fontSize: 16, color: "#d1d5db", fontWeight: 500 }}>
                    Bhejiye apni {activeTab === "image" ? "Image" : "Video"} ya tap karke browse karein
                  </div>
                  <div style={{ fontSize: 13, color: "#4b5563", marginTop: 8, fontWeight: 400 }}>
                    Supported formats: {activeTab === "image" ? "JPEG, PNG, WebP" : "MP4, WebM, MOV"} • Max 100MB
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Trigger Button */}
        <button className="detect-btn"
          onClick={detect}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: 16,
            padding: "18px",
            background: loading ? "#111" : "#fff",
            color: loading ? "#4b5563" : "#000",
            border: loading ? "1px solid #222" : "none",
            borderRadius: 16,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.05em",
            fontFamily: "'Syne', sans-serif",
            transition: "all .2s ease",
            animation: "fadeUp .5s .2s ease both",
            boxShadow: loading ? "none" : "0 8px 24px rgba(255,255,255,0.05)"
          }}>
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ animation: "pulse 1s infinite" }}>🔍 ANALYZING ENGINE...</span>
            </span>
          ) : "START DETECTION"}
        </button>

        {/* Status Reporting / Errors */}
        {error && (
          <div style={{
            marginTop: 20,
            padding: "16px 20px",
            background: "#1a0606",
            border: "1px solid #7f1d1d",
            borderRadius: 12,
            color: "#f87171",
            fontSize: 14,
            fontWeight: 500,
            animation: "fadeUp .3s ease both",
            display: "flex", alignItems: "center", gap: 10
          }}>
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Dashboard Visualization Results Section */}
        {result && (
          <div style={{ marginTop: 32 }}>
            <ResultCard
              result={result}
              mediaType={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            />
          </div>
        )}

        {/* Technical Engine Info */}
        <div style={{
          marginTop: 48,
          textAlign: "center",
          fontSize: 11,
          color: "#4b5563",
          fontFamily: "'IBM Plex Mono', monospace"
        }}>
          Gateway :3000 ⇄ FastAPI :8000
        </div>

      </div>

      {/* About component placeholder logic if required later */}
      {/* <About /> */}

      {/* Footer section at bottom */}
      <Footer />
    </div>
  );
}

export default Home;