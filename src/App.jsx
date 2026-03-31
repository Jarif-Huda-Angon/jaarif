import React, { useState, useEffect, useRef } from 'react';
import {
  Rocket, BrainCircuit, Briefcase, Code, Music,
  ChevronDown, ExternalLink, Activity, Target, Zap,
  TerminalSquare, BookOpen, Mic2, ArrowRight
} from 'lucide-react';

// --- CUSTOM CSS FOR NEON & ANIMATIONS ---
const customStyles = `
  :root {
    --cyan: #00f3ff;
    --neon-blue: #0088ff;
    --purple: #bc13fe;
    --dark: #050505;
  }
  
  body {
    background-color: var(--dark);
    color: white;
    overflow-x: hidden;
    scroll-behavior: smooth;
  }

  /* Futuristic Grid Background */
  .cyber-grid {
    background-size: 50px 50px;
    background-image: 
      linear-gradient(to right, rgba(0, 243, 255, 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(0, 243, 255, 0.05) 1px, transparent 1px);
    mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%);
    -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%);
  }

  /* Neon Borders & Glows */
  .neon-border {
    border: 1px solid rgba(0, 243, 255, 0.3);
    box-shadow: 0 0 10px rgba(0, 243, 255, 0.1), inset 0 0 10px rgba(0, 243, 255, 0.05);
    transition: all 0.3s ease;
  }
  .neon-border:hover {
    border-color: rgba(0, 243, 255, 0.8);
    box-shadow: 0 0 20px rgba(0, 243, 255, 0.4), inset 0 0 15px rgba(0, 243, 255, 0.2);
  }
  
  .neon-border-blue {
    border: 1px solid rgba(0, 136, 255, 0.3);
    box-shadow: 0 0 10px rgba(0, 136, 255, 0.1), inset 0 0 10px rgba(0, 136, 255, 0.05);
    transition: all 0.3s ease;
  }
  .neon-border-blue:hover {
    border-color: rgba(0, 136, 255, 0.8);
    box-shadow: 0 0 20px rgba(0, 136, 255, 0.4), inset 0 0 15px rgba(0, 136, 255, 0.2);
  }

  .text-glow {
    text-shadow: 0 0 10px rgba(0, 243, 255, 0.8), 0 0 20px rgba(0, 243, 255, 0.4);
  }
  .text-glow-blue {
    text-shadow: 0 0 10px rgba(0, 136, 255, 0.8), 0 0 20px rgba(0, 136, 255, 0.4);
  }
  .text-glow-purple {
    text-shadow: 0 0 10px rgba(188, 19, 254, 0.8), 0 0 20px rgba(188, 19, 254, 0.4);
  }

  /* Animations */
  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
    100% { transform: translateY(0px); }
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  @keyframes pulse-glow {
    0% { filter: drop-shadow(0 0 15px var(--cyan)); }
    50% { filter: drop-shadow(0 0 35px var(--neon-blue)); }
    100% { filter: drop-shadow(0 0 15px var(--cyan)); }
  }
  .hero-image-glow {
    animation: pulse-glow 4s infinite alternate;
  }

  /* Audio Visualizer Bars */
  @keyframes soundBar {
    0% { height: 10%; }
    100% { height: 100%; }
  }
  .bar {
    width: 6px;
    background: var(--cyan);
    border-radius: 4px;
    animation: soundBar 0.5s infinite alternate ease-in-out;
  }
  .bar:nth-child(1) { animation-duration: 0.4s; }
  .bar:nth-child(2) { animation-duration: 0.7s; }
  .bar:nth-child(3) { animation-duration: 0.5s; }
  .bar:nth-child(4) { animation-duration: 0.8s; }
  .bar:nth-child(5) { animation-duration: 0.3s; }

  /* Custom Scrollbar */
  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: var(--dark); }
  ::-webkit-scrollbar-thumb { background: rgba(0, 243, 255, 0.5); border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(0, 243, 255, 0.9); }
`;

// --- 3D TILT CARD COMPONENT ---
const TiltCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 20;
    const y = (e.clientY - top - height / 2) / -20;
    setStyle({
      transform: `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`,
      transition: 'transform 0.5s ease-out'
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative rounded-xl bg-black/40 backdrop-blur-md p-6 ${className}`}
    >
      {children}
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Custom Cursor Tracker
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black relative">
      <style>{customStyles}</style>

      {/* Glowing Cursor Follower */}
      <div
        className="fixed top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none z-0 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {/* Grid Background */}
      <div className="fixed inset-0 cyber-grid z-0 pointer-events-none opacity-40"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-cyan-500/20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter text-glow flex items-center gap-2">
            <Activity className="text-cyan-400" /> JASS_OS.
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
            <a href="#business" className="hover:text-cyan-400 transition-colors">Business</a>
            <a href="#research" className="hover:text-blue-400 transition-colors">Research</a>
            <a href="#casestudies" className="hover:text-cyan-400 transition-colors">Case Studies</a>
            <a href="#music" className="hover:text-purple-400 transition-colors">Music</a>
          </div>
        </div>
      </nav>

      {/* CONTENT WRAPPER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-40">

        {/* --- HERO SECTION --- */}
        <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between gap-12 relative">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-4 py-1 neon-border rounded-full text-xs uppercase tracking-widest text-cyan-400 font-bold mb-4">
              System Online // Welcome
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter uppercase">
              I'M JARIF <br />
              AN A.I. ARTIST
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold text-glow-blue text-cyan-400 uppercase tracking-wide">
              Who solves real world problems.
            </h2>
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed mt-4">
              I am an entrepreneur, researcher, and creator. Architecting intelligent systems. I like to think simple and create unique things.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#business" className="px-8 py-4 bg-cyan-500/10 text-cyan-400 font-bold rounded-lg neon-border hover:bg-cyan-500/20 flex items-center gap-2">
                <Target size={20} /> Initialize Protocol
              </a>
            </div>
          </div>

          <div className="flex-1 relative flex justify-center items-center h-[500px]">
            {/* Dynamic "Iron Man" style floating video */}
            <div className="relative w-full max-w-md animate-float hero-image-glow">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="rounded-2xl object-cover w-full h-[400px] border border-cyan-500/50 shadow-[0_0_50px_rgba(0,243,255,0.3)] mix-blend-screen"
              >
                {/* URL encoded spaces/parentheses so browser parses it correctly */}
                <source src="mainvideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* HUD Elements over video */}
              <div className="absolute top-4 left-4 border-l-2 border-t-2 border-cyan-400 w-8 h-8 pointer-events-none"></div>
              <div className="absolute bottom-4 right-4 border-r-2 border-b-2 border-cyan-400 w-8 h-8 pointer-events-none"></div>
              <div className="absolute -right-12 top-1/2 -translate-y-1/2 bg-black/80 neon-border p-3 rounded-lg backdrop-blur-sm hidden md:block">
                <div className="text-xs text-cyan-400">SYS_STATUS</div>
                <div className="font-bold">OPTIMAL</div>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 1: BUSINESS --- */}
        <section id="business" className="relative scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <Briefcase className="text-cyan-400 w-10 h-10" />
            <h2 className="text-4xl md:text-5xl font-black uppercase text-glow">Core Operations</h2>
          </div>
          <p className="text-gray-400 max-w-2xl mb-12 text-lg">
            The business matrix I am actively architecting right now. Merging AI, analytics, and operational efficiency.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "TIM", name: "The IT Mechanics", desc: "One Man Agency sister concern of all 5 in a mission of building 1 man first million dollar agency.", icon: <Target className="w-8 h-8 text-cyan-400" />, glow: "text-glow" },
              { title: "AIM", name: "AI Mechanics", desc: "AI Pen testing and Vibe coding hub.", icon: <BrainCircuit className="w-8 h-8 text-blue-400" />, glow: "text-glow-blue" },
              { title: "D-Raw", name: "Data Infrastructure", desc: "Data Infrastructure & Raw Analysing Wing.", icon: <Activity className="w-8 h-8 text-purple-400" />, glow: "text-glow-purple" },
              { title: "DRAW", name: "Drone Research", desc: "Drone Research And Analysis Wing.", icon: <Rocket className="w-8 h-8 text-cyan-400" />, glow: "text-glow" },
              { title: "TRAW", name: "TIM Research", desc: "TIM Research And Analysing Wing.", icon: <BookOpen className="w-8 h-8 text-blue-400" />, glow: "text-glow-blue" },
              { title: "Project BaBa", name: "Content Engine", desc: "Digital Content Engine.", icon: <Zap className="w-8 h-8 text-yellow-400" />, glow: "text-glow" }
            ].map((biz, idx) => (
              <TiltCard key={idx} className="neon-border group cursor-pointer overflow-hidden flex flex-col h-full">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  <TerminalSquare className="w-24 h-24" />
                </div>
                <div className="relative z-10 flex-1 flex flex-col">
                  {biz.icon}
                  <h3 className={`text-2xl font-bold mt-4 tracking-widest ${biz.glow}`}>
                    {biz.title}
                  </h3>
                  <div className="text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">{biz.name}</div>
                  <p className="text-gray-400 group-hover:text-gray-200 transition-colors flex-1">{biz.desc}</p>
                  <div className="mt-6 flex items-center text-sm font-bold text-cyan-400 uppercase tracking-widest gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    Access System <ExternalLink size={14} />
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* --- SECTION 2: RESEARCH --- */}
        <section id="research" className="relative scroll-mt-24">
          <div className="absolute -inset-x-6 inset-y-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent -z-10"></div>
          <div className="flex items-center gap-4 mb-8">
            <BookOpen className="text-blue-400 w-10 h-10" />
            <h2 className="text-4xl md:text-5xl font-black uppercase text-glow-blue">Research Log</h2>
          </div>

          {/* Core Philosophy Quote */}
          <div className="mb-12 p-6 border-l-4 border-blue-500 bg-blue-500/5 rounded-r-xl backdrop-blur-sm relative overflow-hidden">
            <div className="absolute -right-10 -top-10 opacity-10 text-blue-500"><BookOpen className="w-40 h-40" /></div>
            <p className="text-xl md:text-2xl font-black tracking-wide leading-relaxed text-white relative z-10 text-glow-blue">
              "I don't count any paper which I have been second and third authors and count my citation after 100."
            </p>
          </div>

          <h3 className="text-2xl font-bold mb-8 text-cyan-400 border-b border-cyan-500/20 pb-4 inline-block text-glow">Current Active Protocols (Ongoing Papers)</h3>

          <div className="space-y-6">
            {/* Paper 1 */}
            <TiltCard className="neon-border-blue">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-400">
                  <span className="font-bold text-cyan-400">01</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2 text-glow-blue">AOL: An Agentic Orchestration Layer for Reducing LLM Tool Fragmentation and Integration Complexity in SMEs</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    Collaborative paper building a smart AI layer (AOL). Solves the business problem of AI tool overwhelm in SMEs. Uses real projects (TIM for real estate + Project BaBa for restaurants) as case studies with actual data from Cyprus websites.
                  </p>
                  <div className="flex gap-3 text-xs font-bold text-blue-400 uppercase tracking-widest">
                    <span>ETA: ~8 Weeks</span> • <span>Target: arXiv / AAMAS / NeurIPS</span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Paper 2 */}
            <TiltCard className="neon-border-blue">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-400">
                  <span className="font-bold text-purple-400">02</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2 text-glow-blue">Survival-Driven Entrepreneurship in Bangladesh: A Theoretical Framework of Resilience Under Extreme Uncertainty</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    Personal theory-focused paper on entrepreneurial resilience, rooted in real-life experience building businesses in Bangladesh under tough conditions. Offers strong theoretical contributions regarding "survival-driven" entrepreneurship.
                  </p>
                  <div className="flex gap-3 text-xs font-bold text-purple-400 uppercase tracking-widest">
                    <span>Target: JEEE / JOE</span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Paper 3 */}
            <TiltCard className="neon-border-blue">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-400">
                  <span className="font-bold text-cyan-400">03</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2 text-glow-blue">AI-Augmented Personal Operating System: Enhancing Productivity, Discipline, and High Achievement Through 20 Weeks of Self-Tracking Data</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    Demonstrates how AI transforms daily tracking data into a "personal operating system". Incorporates Notion workspace data (second-brain tracking) to boost productivity and big results within personal informatics/applied AI.
                  </p>
                  <div className="flex gap-3 text-xs font-bold text-cyan-400 uppercase tracking-widest">
                    <span>Target: AOM / Babson</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* --- SECTION 3: CASE STUDIES --- */}
        <section id="casestudies" className="relative scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <Code className="text-cyan-400 w-10 h-10" />
            <h2 className="text-4xl md:text-5xl font-black uppercase text-glow">Deployed Systems</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Case 1: Nelaza Cyprus (Large Main Card) */}
            <div className="lg:col-span-2 rounded-2xl bg-[#080d12] border border-cyan-400 shadow-[0_0_20px_rgba(0,243,255,0.15)] flex flex-col justify-end min-h-[450px] p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none"></div>

              <div className="relative z-20 flex flex-col h-full justify-end">
                <h3 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-wide text-glow">
                  NELAZA CYPRUS
                </h3>
                <p className="text-gray-300 text-sm md:text-base mb-8 max-w-md leading-relaxed">
                  Fully custom Real Estate architecture built for high-scale property management in Cyprus.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button className="px-6 py-2 bg-[#1cd496] hover:bg-[#15b07a] text-black text-xs font-black uppercase tracking-widest rounded transition-colors">
                    Live System
                  </button>
                  <button className="px-6 py-2 bg-transparent border border-white/40 hover:border-white text-white text-xs font-black uppercase tracking-widest rounded transition-colors">
                    Case Study
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column (Stacked Cards) */}
            <div className="flex flex-col gap-6">

              {/* Case 2: Liotatis */}
              <div className="rounded-2xl bg-[#141414] border border-white/5 p-8 flex flex-col h-full hover:border-white/20 transition-colors relative group">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">Liotatis</h3>
                <p className="text-gray-400 text-sm italic leading-relaxed mb-auto">
                  Restaurant E-commerce infrastructure. Optimized for high-throughput ordering.
                </p>
                <div className="mt-8 flex justify-end">
                  <ArrowRight className="text-[#1cd496] w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              {/* Case 3: Outreach Professor */}
              <div className="rounded-2xl bg-[#091512] border border-[#1cd496]/20 p-8 flex flex-col h-full hover:border-[#1cd496]/40 transition-colors">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">Outreach Professor</h3>
                <p className="text-gray-400 text-sm italic leading-relaxed mb-auto">
                  Automated academic outreach. Scaling to assist thousands of global students.
                </p>
                <div className="mt-8 flex items-center gap-2">
                  <span className="text-[#1cd496] text-xs font-bold uppercase tracking-widest">Deployment Phase</span>
                  <Zap className="text-[#1cd496] w-4 h-4" />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- SECTION 4: MUSIC --- */}
        <section id="music" className="relative scroll-mt-24 pb-20">
          <div className="flex items-center gap-4 mb-12">
            <Mic2 className="text-purple-400 w-10 h-10" />
            <h2 className="text-4xl md:text-5xl font-black uppercase text-glow-purple">Sonic Frequency</h2>
          </div>

          <div className="bg-black/40 backdrop-blur-md rounded-2xl neon-border border-purple-500/30 overflow-hidden flex flex-col md:flex-row items-center">
            <div className="p-8 md:p-12 flex-1 relative">
              <h3 className="text-3xl font-bold mb-4 text-glow-purple">Playing since 2013</h3>
              <p className="text-gray-300 text-lg mb-8 max-w-lg">
                Music isn't just a hobby; it's a parallel processing system. From executing several live concerts to recording numerous covers, rhythm is coded into my DNA.
              </p>

              {/* Audio Visualizer Animation */}
              <div className="flex items-end gap-2 h-16 mt-8">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="bar" style={{ backgroundColor: 'var(--purple)', animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            </div>

            <div className="w-full md:w-1/2 h-[300px] md:h-[400px] relative">
              <div className="absolute inset-0 bg-purple-900/20 mix-blend-multiply z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1598387181032-a3103ea27146?q=80&w=1000&auto=format&fit=crop"
                alt="Concert Vibes"
                className="w-full h-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 bg-black/80 py-8 text-center text-gray-500 text-sm">
        <p className="tracking-widest uppercase">© 2026 JASS_OS. System Fully Operational.</p>
      </footer>
    </div>
  );
}