import { useState, useEffect, FormEvent, useRef } from 'react';
import { Lock, Unlock, SquareTerminal, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STATIONS = [
  {
    id: 1,
    number: "01",
    title: "FOUNDATIONAL",
    tools: "Gemini / Canva / NotebookLM",
    pedagogy: "Dual Coding Theory (Paivio)",
    hostIntro: "The host introduces the pedagogical 'why' — Paivio's dual coding theory and how pairing visuals with verbal explanations reduces cognitive load. Teachers then work with the host to explore Canva's AI features, Gemini image generation, or NotebookLM's Audio Overviews that pair verbal and visual channels.",
    possibleExample: "\"Bring a wordy slide or dense paragraph from your teaching, and we'll turn it into a visual that mirrors the verbal content — or drop it into NotebookLM and generate an Audio Overview that presents it through both channels at once.\"",
    evidence: "Teacher produces a visual artefact alongside the host and can articulate (in their own words) how the visual reinforces — rather than decorates — the concept.",
    code: "PAIVIO",
  },
  {
    id: 2,
    number: "02",
    title: "CURRICULAR",
    tools: "NotebookLM / Wayground",
    pedagogy: "Retrieval Practice & Elaborative Interrogation",
    hostIntro: "The host explains how Wayground automates low-stakes testing to strengthen memory, and how NotebookLM enables 'Why?' and 'How?' questioning of texts to force deeper processing. Teachers work with the host to experiment with one or both tools.",
    possibleExample: "\"Upload one of your curriculum documents to NotebookLM and generate some deeper 'why' questions — or build a quick 3-question retrieval quiz in Wayground.\"",
    evidence: "Teacher produces something usable (a set of elaborative questions, a live quiz link, or similar) and can explain the retrieval practice principle behind it.",
    code: "RETRIEVE",
  },
  {
    id: 3,
    number: "03",
    title: "TECHNICAL",
    tools: "Vibe Coding",
    pedagogy: "Constructionism (Papert)",
    hostIntro: "The host introduces the idea of learning-by-making and 'objects to think with' — custom interactives that target misconceptions. Vibe coding lowers the barrier to building so teachers can create specific interactive objects (like a custom physics sim). Teachers explore a vibe coding tool with the host's guidance.",
    possibleExample: "\"Think of a misconception your students often hold, and we'll prototype a small interactive that lets them test it themselves.\"",
    evidence: "Teacher produces a working (even rough) prototype and can articulate the misconception or concept it targets.",
    code: "PAPERT",
  },
  {
    id: 4,
    number: "04",
    title: "LEADERSHIP",
    tools: "Google AI Studio",
    pedagogy: "Metacognition & Scaffolding (Vygotsky)",
    hostIntro: "The host explains the 'More Knowledgeable Other' concept and how system instructions can scaffold student thinking without removing the 'desirable difficulty' of the task. Teachers work with the host inside AI Studio to craft a system prompt.",
    possibleExample: "\"Let's build a Socratic tutor for a topic you teach — one that only asks questions and never gives the answer away.\"",
    evidence: "Teacher has a working system prompt in AI Studio, the host role-plays a student, and the tutor successfully holds the 'desirable difficulty.' Teacher can articulate the scaffolding principle.",
    code: "VYGOTSKY",
  },
  {
    id: 5,
    number: "05",
    title: "PRODUCTIVITY",
    tools: "Workspace Studio/Gems",
    pedagogy: "Cognitive Load Theory (Sweller)",
    hostIntro: "The host introduces extraneous cognitive load and how automating admin frees working memory for Adaptive Teaching and real-time student interaction. Teachers explore Workspace Studio with the host to build something useful to them.",
    possibleExample: "\"Pick a recurring admin task — report comments, parent emails, rubrics — and we'll build a Gem or automation to handle it.\"",
    evidence: "Teacher demonstrates a working automation using Workspace Studio or Gem and can articulate why reducing extraneous load matters for teaching quality.",
    code: "SWELLER",
  }
];

const TerminalText = ({ text, delay = 0, speed = 15, className = "", onComplete }: { text: string, delay?: number, speed?: number, className?: string, onComplete?: () => void }) => {
  const [content, setContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;
    setContent('');
    setIsTyping(false);

    timeout = setTimeout(() => {
      setIsTyping(true);
      let i = 0;
      interval = setInterval(() => {
        setContent(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          setIsTyping(false);
          if (onComplete) onComplete();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, speed]);

  return (
    <span className={className}>
      {content}
      {isTyping && <span className="inline-block w-[0.6em] bg-current h-[1em] ml-1 align-middle animate-pulse"></span>}
    </span>
  );
};

const VictoryScreen = ({ onReset }: { onReset: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'shattering' | 'text'>('shattering');

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    let w = cvs.width = window.innerWidth;
    let h = cvs.height = window.innerHeight;

    const particles: any[] = [];
    const centerX = w / 2;
    const centerY = h / 2;

    for (let i = 0; i < 3000; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const dx = x - centerX;
        const dy = y - centerY;
        const dist = Math.sqrt(dx*dx + dy*dy) || 1;
        
        particles.push({
           x,
           y,
           w: Math.random() * 8 + 2,
           h: Math.random() * 8 + 2,
           vx: (dx / dist) * (Math.random() * 30 + 5) + (Math.random() - 0.5) * 10,
           vy: (dy / dist) * (Math.random() * 30 + 5) + (Math.random() - 0.5) * 10,
           life: 1.0,
           decay: Math.random() * 0.015 + 0.005,
        });
    }

    let id: number;
    let frame = 0;
    const draw = () => {
      frame++;
      ctx.fillStyle = 'black';
      ctx.fillRect(0,0,w,h);
      let alive = 0;
      particles.forEach(p => {
         if (p.life > 0) {
           alive++;
           p.x += p.vx;
           p.y += p.vy;
           p.vy += 0.8; // Gravity
           p.vx *= 0.95; // Friction
           p.vy *= 0.95;
           p.life -= p.decay;
           ctx.fillStyle = `rgba(74, 222, 128, ${Math.max(0, p.life)})`;
           ctx.fillRect(p.x, p.y, p.w, p.h);
         }
      });
      
      if(alive > 0 && frame < 200) {
        id = requestAnimationFrame(draw);
      } else {
        setPhase('text');
      }
    };
    id = requestAnimationFrame(draw);

    const handleResize = () => {
      w = cvs.width = window.innerWidth;
      h = cvs.height = window.innerHeight;
    }
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center overflow-hidden">
      {phase === 'shattering' && <canvas ref={canvasRef} className="absolute inset-0" />}
      {phase === 'text' && (
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1 }}
           className="text-[#38bdf8] text-2xl sm:text-4xl md:text-5xl font-bold tracking-widest uppercase text-center px-4 leading-relaxed"
        >
          Congratulations<br/>you have escaped!
          <button 
            onClick={onReset} 
            className="block mx-auto mt-16 text-[#4ade80] text-[10px] sm:text-xs opacity-50 hover:opacity-100 tracking-widest underline decoration-[#4ade80]/50 underline-offset-4 cursor-pointer"
          >
            Reset_Terminal
          </button>
        </motion.div>
      )}
    </div>
  );
}

export default function App() {
  const [unlockedStations, setUnlockedStations] = useState<number[]>([]);
  const [view, setView] = useState<'home' | number>('home');
  const [inputCode, setInputCode] = useState('');
  const [isError, setIsError] = useState(false);
  const [unlockingStation, setUnlockingStation] = useState<number | null>(null);
  
  // Flash animation state
  const [flashState, setFlashState] = useState<'locked' | 'flash' | 'unlocked'>('locked');

  useEffect(() => {
    const saved = localStorage.getItem('escapeRoomProgress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setUnlockedStations(parsed);
        }
      } catch (e) {
        console.error("Could not parse saved progress.", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('escapeRoomProgress', JSON.stringify(unlockedStations));
  }, [unlockedStations]);

  const attemptUnlock = (e: FormEvent, id: number, correctCode: string) => {
    e.preventDefault();
    const guess = inputCode.trim().toUpperCase();
    if (guess === correctCode.toUpperCase()) {
      setUnlockingStation(id);
      setFlashState('locked');
      setInputCode('');
      
      // Sequence: display locked, screen flashes green, changes to unlocked, then back to home
      setTimeout(() => setFlashState('flash'), 600);
      setTimeout(() => setFlashState('unlocked'), 800);
      setTimeout(() => {
        setUnlockedStations(prev => [...new Set([...prev, id])]);
        setUnlockingStation(null);
        setView('home');
      }, 2500);

    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 800);
    }
  };

  const handleReset = () => {
    setUnlockedStations([]);
    localStorage.removeItem('escapeRoomProgress');
    setView('home');
  };

  // Render station detail view
  const renderStation = (stationId: number) => {
    const station = STATIONS.find(s => s.id === stationId);
    if (!station) return null;
    
    const isUnlocked = unlockedStations.includes(station.id);

    return (
      <div className="flex flex-col h-full max-w-3xl mx-auto w-full p-4 sm:p-6 pb-24">
        <button 
          onClick={() => { setView('home'); setInputCode(''); setIsError(false); }}
          className="self-start flex items-center text-[#4ade80] hover:text-white hover:bg-[#4ade80]/20 px-2 py-1 -ml-2 mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          <span>CD .. / ROOT</span>
        </button>

        <div className="space-y-6">
          <div>
            <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-1">STATION_{station.number}</div>
            <TerminalText text={`[ ${station.title} ]`} speed={20} className="text-2xl sm:text-3xl font-bold tracking-widest break-words" />
          </div>

          <div className="border-t border-[#4ade80]/30 pt-4 space-y-4">
            <div>
              <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-1">&gt; ANALYZING_TOOLS</div>
              <TerminalText text={station.tools} delay={500} className="text-sm" />
            </div>

            <div>
              <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-1">&gt; PEDAGOGICAL_FOCUS</div>
              <TerminalText text={station.pedagogy} delay={1000} className="text-sm" />
            </div>
            
            <div className="pt-2">
              <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-1">&gt; HOST_DIRECTIVE</div>
              <TerminalText text={station.hostIntro} delay={1500} speed={10} className="text-sm leading-relaxed block" />
            </div>
            
            <div className="pt-2">
              <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-1">&gt; EXAMPLE_QUERY</div>
              <div className="border border-[#4ade80]/20 bg-[#4ade80]/5 p-3 text-white/80">
                <TerminalText text={station.possibleExample} delay={3000} speed={10} className="text-sm italic" />
              </div>
            </div>
            
            <div className="pt-2">
              <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-1">&gt; EVIDENCE_REQUIRED</div>
              <TerminalText text={station.evidence} delay={4500} speed={10} className="text-sm leading-relaxed block" />
            </div>
          </div>

          <div className="border-t border-[#4ade80]/30 pt-8 pb-10">
            {isUnlocked ? (
              <div className="p-4 border-2 border-[#4ade80] bg-[#4ade80]/10 flex flex-col items-center">
                <Unlock className="w-8 h-8 mb-2 animate-pulse" />
                <div className="text-xs tracking-[3px] uppercase mb-1">System Unlocked</div>
                <div className="text-2xl font-bold tracking-[5px] text-white">[{station.code}]</div>
              </div>
            ) : (
              <form onSubmit={(e) => attemptUnlock(e, station.id, station.code)} className="relative">
                <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-2">&gt; INPUT_SECURITY_CODE:</div>
                <div className="flex items-center">
                  <span className="text-xl mr-3">&gt;</span>
                  <input 
                    type="text" 
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    autoComplete="off"
                    spellCheck="false"
                    className={`bg-transparent border-b-2 flex-1 outline-none text-xl sm:text-2xl font-bold tracking-widest uppercase transition-colors uppercase py-2
                      ${isError ? 'border-red-500 text-red-500 placeholder-red-500/30' : 'border-[#4ade80] text-[#4ade80] hover:bg-[#4ade80]/5 focus:border-white focus:bg-[#4ade80]/10'}
                    `}
                    placeholder="WAITING FOR ORIGIN..."
                  />
                  {!inputCode && !isError && <span className="w-[0.5em] h-[1.2em] bg-[#4ade80] ml-2 animate-pulse absolute left-5"></span>}
                </div>
                {isError && (
                  <div className="text-red-500 text-xs tracking-widest uppercase mt-3 flex items-center">
                    <span className="mr-2">!</span> ACCESS DENIED. INVALD KEY.
                  </div>
                )}
                <button type="submit" className="hidden">Submit</button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (unlockedStations.length === 5 && unlockingStation === null && view === 'home') {
    return <VictoryScreen onReset={handleReset} />;
  }

  return (
    <div className="min-h-screen bg-black text-[#4ade80] font-mono selection:bg-[#4ade80] selection:text-black">
      
      {/* Full screen Flash Unlock Overlay */}
      <AnimatePresence>
        {unlockingStation !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          >
            {/* The Flash / Blink */}
            {flashState === 'flash' && (
              <div className="absolute inset-0 bg-[#4ade80] mix-blend-screen" />
            )}

            <div className="relative z-10 flex flex-col items-center">
              {flashState === 'locked' && (
                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                  <Lock className="w-32 h-32 text-[#4ade80]" />
                </motion.div>
              )}
              {flashState === 'unlocked' && (
                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 4, opacity: 0 }} transition={{ duration: 1.2, ease: "easeInOut" }}>
                  <Unlock className="w-32 h-32 text-[#4ade80]" />
                </motion.div>
              )}
              <div className="mt-8 text-2xl tracking-[5px] uppercase">
                {flashState === 'unlocked' ? 'ACCESS GRANTED' : 'DECRYPTING...'}
              </div>
            </div>
            
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto flex flex-col min-h-screen">
        
        {view === 'home' && (
          <div className="p-4 sm:p-8 flex flex-col w-full pb-20">
            {/* Header/OS initialization text */}
            <div className="mb-8 border-b border-[#4ade80]/30 pb-6 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <SquareTerminal className="w-6 h-6" />
                  <h1 className="text-xl sm:text-2xl tracking-widest font-bold flex flex-wrap whitespace-pre-wrap">
                    <TerminalText text="NEXUS" speed={30} className="text-[#38bdf8]" />
                    <TerminalText text=" EDTECH ESCAPE" delay={250} speed={30} />
                  </h1>
                </div>
                <div className="text-sm opacity-80 mt-4 space-y-1">
                  <div>&gt; KNOWLEDGE BASE ACTIVE</div>
                  <div>&gt; TOTAL SECTORS: 5</div>
                  <div>&gt; SECURED SECTORS: {unlockedStations.length} / 5</div>
                </div>
              </div>
            </div>

            {/* Station List Menu */}
            <div>
              <div className="text-[#4ade80]/60 uppercase text-[10px] tracking-[2px] mb-4">&gt; SELECT_STATION_DIRECTIVE:</div>
              <div className="space-y-4">
                {STATIONS.map((station) => {
                  const isUnlocked = unlockedStations.includes(station.id);
                  return (
                    <button
                      key={station.id}
                      onClick={() => setView(station.id)}
                      className="w-full relative group text-left p-4 border border-[#4ade80]/30 hover:border-[#4ade80] hover:bg-[#4ade80]/10 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 outline-none focus:ring-2 focus:ring-[#4ade80]/50"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="text-white/50 text-sm tracking-widest shrink-0">[{station.number}]</div>
                        <div className={`text-base sm:text-lg tracking-wider font-bold truncate ${isUnlocked ? 'text-[#4ade80]' : 'text-[#4ade80]/80'}`}>
                          {station.title}
                        </div>
                      </div>
                      
                      <div className="sm:ml-auto flex items-center justify-end w-full sm:w-auto shrink-0 mt-2 sm:mt-0">
                        {isUnlocked ? (
                          <div className="text-sm tracking-widest text-[#4ade80] border border-[#4ade80] px-2 py-1 flex items-center gap-2">
                            <Unlock className="w-3 h-3" /> UNLOCKED
                          </div>
                        ) : (
                          <div className="text-sm tracking-widest text-[#4ade80]/40 border border-[#4ade80]/30 px-2 py-1 flex items-center gap-2">
                            <Lock className="w-3 h-3" /> LOCKED
                          </div>
                        )}
                      </div>
                      <div className="absolute left-0 w-1 inset-y-0 bg-[#4ade80] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset / Footer */}
            <div className="mt-16 pt-6 border-t border-[#4ade80]/30 flex justify-between items-center text-xs opacity-60 hover:opacity-100 transition-opacity">
              <span>SYS.TIME: {new Date().toLocaleTimeString()}</span>
              <button 
                onClick={handleReset}
                className="hover:text-white underline decoration-[#4ade80]/50 underline-offset-4 uppercase tracking-widest"
              >
                Reset_Terminal
              </button>
            </div>
            
          </div>
        )}

        {typeof view === 'number' && renderStation(view)}

      </div>
    </div>
  );
}
