import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  MessageSquare, 
  Database, 
  Gavel, 
  Cpu, 
  Search, 
  Bell, 
  ShieldCheck, 
  Maximize, 
  Eye, 
  Layers, 
  Terminal,
  ChevronRight,
  Send,
  Loader2,
  RefreshCw,
  MoreVertical,
  Activity,
  Box,
  CornerDownRight,
  Zap
} from 'lucide-react';

// --- Constants & Assets ---
const COLORS = {
  primary: '#0a2342',
  accent: '#c8a96b',
  bg: '#f5f7fa',
  card: '#ffffff',
  text: '#1a1a1a',
  glow: 'rgba(200, 169, 107, 0.4)',
};

const IMAGES = {
  logo: "/src/assets/images/logo_jpeg_1779018459002.png",
  slogan: "/src/assets/images/slogan_jpeg_1779018476179.png",
  court: "/src/assets/images/court_jpg_1779018492168.png",
};

// --- Particle System Component ---
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const count = 100;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: Math.random() * 1 - 0.5,
          speedY: Math.random() * 1 - 0.5,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 169, 107, ${p.opacity})`;
        ctx.fill();
        
        // Connect nearby particles
        particles.forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(200, 169, 107, ${(100 - dist) / 1000})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
      requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    animate();

    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" />;
};

// --- VR Viewport Component ---
const VRSpatialView = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="fixed inset-0 z-[100] bg-black grid grid-cols-2 gap-4 p-8 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen bg-cover bg-center" style={{ backgroundImage: `url(${IMAGES.court})` }} />
      
      {/* Stereoscopic Left */}
      <div className="relative border-4 border-yellow-500/30 rounded-full overflow-hidden flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80" />
        <div className="text-yellow-500 font-mono text-center space-y-4">
          <div className="text-6xl font-black">VR L-EYE</div>
          <div className="animate-pulse flex flex-col items-center">
            <Layers className="w-24 h-24 mb-4" />
            <div className="text-xl">TELEMETRY: ACTIVE</div>
            <div className="text-sm opacity-60">Sovereign Node #829</div>
          </div>
        </div>
      </div>

      {/* Stereoscopic Right */}
      <div className="relative border-4 border-yellow-500/30 rounded-full overflow-hidden flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80" />
        <div className="text-yellow-500 font-mono text-center space-y-4">
          <div className="text-6xl font-black">VR R-EYE</div>
          <div className="animate-pulse flex flex-col items-center">
            <Cpu className="w-24 h-24 mb-4" />
            <div className="text-xl">JUDGE AI: ONLINE</div>
            <div className="text-sm opacity-60">ALGIERS DISTRICT 01</div>
          </div>
        </div>
      </div>

      <button 
        onClick={onClose}
        className="absolute top-10 left-10 p-4 border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all font-mono uppercase tracking-widest z-[110]"
      >
        خروج من المحاكاة [ESC]
      </button>

      {/* VR HUD Overlays */}
      <div className="absolute bottom-10 inset-x-0 flex justify-center pointer-events-none">
        <div className="w-1/2 h-40 border-t-2 border-yellow-500/20 rounded-t-[100px] flex items-center justify-around px-20">
          <div className="text-yellow-500 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            <span className="text-xs font-mono">LAT: 12ms</span>
          </div>
          <div className="text-yellow-500 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-mono">ENCRYPTION: QUANTUM</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- App Component ---
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isVrActive, setIsVrActive] = useState(false);
  const [isArActive, setIsArActive] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'ai', text: string }>>([
    { role: 'ai', text: 'مرحباً بك في سند، مساعدك القانوني الذكي. كيف يمكنني خدمتك اليوم؟' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [gazetteLogs, setGazetteLogs] = useState<any[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  const bgImages = useMemo(() => [IMAGES.court, IMAGES.slogan, IMAGES.logo], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [bgImages]);

  const handleSendMessage = async (e?: React.FormEvent, preset?: string) => {
    e?.preventDefault();
    const message = preset || inputValue;
    if (!message || isChatLoading) return;

    const newMessages = [...messages, { role: 'user' as const, text: message }];
    setMessages(newMessages);
    setInputValue('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      setMessages([...newMessages, { role: 'ai', text: data.text }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'ai', text: 'عذراً، حدث خطأ أثناء الاتصال بالنظام.' }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const syncGazette = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/gazette/sync');
      const data = await res.json();
      setGazetteLogs(data);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    syncGazette();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-['Cairo',_sans-serif] selection:bg-yellow-500/30 overflow-hidden" dir="rtl">
      {/* Background Layer with Slider */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={bgIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="fixed inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImages[bgIndex]})` }}
        />
      </AnimatePresence>
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-[#0a2342] via-transparent to-black/80" />
      
      <ParticleBackground />

      <AnimatePresence>
        {isVrActive && <VRSpatialView onClose={() => setIsVrActive(false)} />}
      </AnimatePresence>

      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <aside className="w-80 bg-black/40 backdrop-blur-md border-l border-white/10 p-6 flex flex-col gap-8 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-700 p-0.5 shadow-lg shadow-yellow-500/20">
              <img src={IMAGES.logo} alt="SANAD" className="w-full h-full object-cover rounded-xl" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              سند <span className="text-yellow-500 underline decoration-yellow-500/50 underline-offset-8">| SANAD</span>
            </h1>
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { id: 'dashboard', label: 'الرئيسية', icon: Scale },
              { id: 'court', label: 'المحكمة الافتراضية', icon: Gavel },
              { id: 'chat', label: 'المساعد الذكي', icon: MessageSquare },
              { id: 'archive', label: 'أرشيف القوانين', icon: Database },
              { id: 'settings', label: 'إعدادات النظام', icon: Cpu },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group ${
                  activeTab === item.id 
                    ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-semibold tracking-wide">{item.label}</span>
                {activeTab === item.id && (
                  <motion.div layoutId="nav-indicator" className="mr-auto w-1.5 h-1.5 rounded-full bg-black" />
                )}
              </button>
            ))}
          </nav>

          <div className="p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-2xl relative overflow-hidden group">
             <div className="absolute inset-0 bg-yellow-500 opacity-0 group-hover:opacity-5 transition-opacity" />
             <div className="flex items-center gap-2 mb-2">
               <ShieldCheck className="w-4 h-4 text-yellow-500" />
               <span className="text-xs font-bold text-yellow-500 uppercase tracking-widest">مصادقة السيادة</span>
             </div>
             <p className="text-[10px] text-slate-400 font-mono">USER: SANAD_ROOT_2026</p>
             <p className="text-[10px] text-slate-400 font-mono">NODE: DZ_ALGIERS_01</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto relative p-8">
          <header className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black text-white mb-2 leading-tight">مركز القيادة القانوني</h2>
              <div className="flex items-center gap-4 text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs uppercase tracking-tighter">النظام نشط</span>
                </div>
                <div className="w-px h-4 bg-white/10" />
                <span className="text-xs font-mono">{new Date().toLocaleTimeString()}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setIsVrActive(true)}
                className="flex items-center gap-3 px-6 py-3 bg-black/40 border border-yellow-500/30 text-yellow-500 rounded-full hover:bg-yellow-500 hover:text-black transition-all group"
              >
                <Maximize className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                <span className="font-bold">تفعيل VR</span>
              </button>
              <button 
                onClick={() => setIsArActive(!isArActive)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all ${
                  isArActive 
                    ? 'bg-yellow-500 border-yellow-500 text-black shadow-lg shadow-yellow-500/40' 
                    : 'bg-black/40 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Layers className="w-5 h-5" />
                <span className="font-bold">Metadata AR</span>
              </button>
            </div>
          </header>

          {/* Dynamic Content Views */}
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-12 gap-6"
              >
                {/* Hero Feature */}
                <div className="col-span-8 h-96 relative rounded-3xl overflow-hidden border border-white/10 group">
                  <img src={IMAGES.slogan} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Core" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a2342] to-transparent p-10 flex flex-col justify-end">
                    <h3 className="text-5xl font-black text-white mb-4 leading-tight">العدالة المعززة بالذكاء</h3>
                    <p className="text-lg text-slate-300 max-w-xl leading-relaxed">تكامل السيادة القانونية مع التكنولوجيا السيادية لبناء مستقبل القضاء الجزائري.</p>
                  </div>
                  <div className="absolute top-8 right-8 flex gap-2">
                    <div className="px-3 py-1 bg-yellow-500 text-black text-[10px] font-bold rounded-full uppercase tracking-widest">Sovereign AI</div>
                  </div>
                </div>

                {/* Gazette Stream */}
                <div className="col-span-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-yellow-500" />
                        <h4 className="font-bold text-lg">الجريدة الرسمية</h4>
                    </div>
                    <button 
                      onClick={syncGazette}
                      disabled={isSyncing}
                      className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-yellow-500 transition-colors"
                    >
                      <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                  <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                    {gazetteLogs.map((log) => (
                      <div key={log.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-yellow-500/30 transition-all cursor-crosshair">
                        <div className="text-[10px] text-yellow-500 font-mono mb-1 uppercase tracking-widest">{log.type}</div>
                        <div className="text-sm font-bold text-white mb-2 leading-relaxed">{log.title}</div>
                        <div className="text-[10px] text-slate-500">{log.date}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modules Grid */}
                {[
                  { title: 'القانون الجنائي الجزائري', desc: 'تحليل العقوبات والإجراءات الجزائية المحدثة.', icon: ShieldCheck, color: 'text-red-400' },
                  { title: 'الصفقات العمومية', desc: 'مراجعة أتمتة دفاتر الشروط والمنازعات الإدارية.', icon: Database, color: 'text-blue-400' },
                  { title: 'القانون التجاري', desc: 'إطار الشركات الناشئة والابتكار التكنولوجي.', icon: Zap, color: 'text-yellow-400' },
                  { title: 'قانون العقار', desc: 'إدارة الأملاك الوطنية والرقمنة العقارية.', icon: Box, color: 'text-green-400' },
                ].map((mod, i) => (
                  <div key={i} className="col-span-3 bg-white/5 border border-white/5 p-6 rounded-3xl hover:bg-white/10 hover:border-yellow-500/30 transition-all group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 opacity-0 group-hover:opacity-[0.03] rounded-bl-full transition-opacity" />
                    <mod.icon className={`w-10 h-10 mb-6 ${mod.color}`} />
                    <h5 className="font-bold text-xl mb-3 text-white group-hover:text-yellow-500 transition-colors">{mod.title}</h5>
                    <p className="text-sm text-slate-400 leading-relaxed">{mod.desc}</p>
                    <div className="mt-6 flex items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-yellow-500">
                      <span>دخول الوحدة</span>
                      <ChevronRight className="w-3 h-3 mr-1" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'chat' && (
              <motion.div 
                key="chat"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="h-[calc(100vh-200px)] bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden flex"
              >
                {/* Chat Main */}
                <div className="flex-1 flex flex-col">
                  <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/20">
                         <Cpu className="text-black w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white tracking-wide">الذكاء القانوني Систем</h4>
                        <span className="text-[10px] text-green-500 font-mono tracking-widest">ENCRYPTED END-TO-END</span>
                      </div>
                    </div>
                    <MoreVertical className="text-slate-500 cursor-pointer" />
                  </div>

                  <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                    {messages.map((msg, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: msg.role === 'user' ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={i} 
                        className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                      >
                        <div className={`max-w-2xl p-5 rounded-3xl relative ${
                          msg.role === 'user' 
                            ? 'bg-white/10 text-white rounded-tr-sm border border-white/5' 
                            : 'bg-yellow-500 text-black font-bold rounded-tl-sm shadow-xl'
                        }`}>
                          <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</div>
                          <div className={`text-[8px] mt-2 opacity-50 font-mono ${msg.role === 'user' ? 'text-slate-400' : 'text-black'}`}>
                            {new Date().toLocaleTimeString()}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    {isChatLoading && (
                      <div className="flex justify-end">
                        <div className="bg-yellow-500/20 border border-yellow-500/30 p-5 rounded-3xl rounded-tl-sm flex items-center gap-3">
                           <Loader2 className="w-4 h-4 animate-spin text-yellow-500" />
                           <span className="text-sm font-bold text-yellow-500 tracking-widest">تجري المعالجة القانونية...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-8 pt-0">
                    <div className="flex gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
                      {[
                        "مراجعة ثغرات قانون العقوبات",
                        "تحليل دفاتر شروط الصفقات العمومية",
                        "وضعيات الشركات الناشئة",
                        "النزاعات الإدارية 2026"
                      ].map((tag, i) => (
                        <button 
                          key={i}
                          onClick={() => handleSendMessage(undefined, tag)}
                          className="px-4 py-2 bg-white/5 border border-white/5 rounded-full text-xs text-slate-400 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition-all whitespace-nowrap"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handleSendMessage} className="relative">
                      <input 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="اطرح استفسارك القانوني هنا..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 pr-20 focus:outline-none focus:border-yellow-500 focus:bg-white/10 transition-all text-white placeholder:text-slate-600 shadow-inner"
                      />
                      <button 
                        type="submit"
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-yellow-500 text-black rounded-xl shadow-lg shadow-yellow-500/20 hover:scale-105 transition-transform"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </form>
                  </div>
                </div>

                {/* Chat Sidebar Info */}
                <div className="w-80 border-r border-white/10 p-6 flex flex-col gap-6 bg-black/60">
                   <div className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-4">معايير التحليل الذكي</div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">الدقة القانونية</span>
                        <span className="text-yellow-500 font-mono">99.8%</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <div className="bg-yellow-500 h-full w-[99.8%]" />
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">سرعة الاستجابة</span>
                        <span className="text-yellow-500 font-mono">0.4s</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <div className="bg-yellow-500 h-full w-[85%]" />
                      </div>
                   </div>
                   <div className="mt-auto p-4 bg-yellow-500/5 border border-yellow-500/10 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-4 h-4 text-yellow-500" />
                        <span className="text-[10px] font-bold text-white uppercase tracking-widest">تشفير سيادي</span>
                      </div>
                      <p className="text-[9px] text-slate-400 leading-relaxed font-mono">تم التحقق من الوثائق عبر عقد الربط الحكومي الجزائري DZ-GOV-LINK-2026</p>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* AR Metadata Overlays */}
      <AnimatePresence>
        {isArActive && (
          <div className="fixed inset-0 pointer-events-none z-50">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 20 }}
               style={{ top: '30%', left: '15%' }}
               className="absolute p-3 bg-yellow-500 text-black font-bold text-[10px] rounded-lg shadow-2xl flex items-center gap-2 border border-black/10"
             >
                <Database className="w-3 h-3" />
                <span>RISK_LATENCY: 0.002%</span>
                <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               style={{ bottom: '25%', right: '40%' }}
               className="absolute p-3 bg-blue-500 text-white font-bold text-[10px] rounded-lg shadow-2xl flex items-center gap-2 border border-white/10"
             >
                <Cpu className="w-3 h-3" />
                <span>AI_PROC_LOAD: MINIMAL</span>
             </motion.div>
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.8 }}
               style={{ top: '60%', right: '10%' }}
               className="absolute p-3 bg-black/80 text-yellow-500 font-bold text-[10px] rounded-lg shadow-2xl flex items-center gap-2 border border-yellow-500/30"
             >
                <Eye className="w-3 h-3" />
                <span>VIEWER_ID: ROOT_GOV_ACCESS</span>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(200, 169, 107, 0.4);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(200, 169, 107, 0.8);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .bg-radial-gradient {
            background-image: radial-gradient(var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  );
}
