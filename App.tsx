import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Calendar, Mail, ArrowDown } from 'lucide-react';
import { SectionData } from './types';

// --- Constants & Assets ---
const VIDEO_SRC = ""; 
const SFX_GATE_OPEN = "https://maroon-advanced-tarsier-395.mypinata.cloud/ipfs/bafkreibc6wgcep2augfakcws6tsnmemq4liqx6vi44nserqnn6zfonecsa"; 

const SECTIONS: SectionData[] = [
  {
    id: 'mission',
    title: 'Die Mission',
    subtitle: 'Frankfurter Buchmesse 2026',
    content: 'Audible Main Stand. Nicht einfach ein Stand, sondern eine Welt. Wir suchen keine Architekten, wir suchen Weltenbauer.',
    highlight: 'Halle 3.1'
  },
  {
    id: 'challenge',
    title: 'Die Herausforderung',
    subtitle: 'The Theatre of Mind',
    content: 'Erschaffen Sie eine Welt, die man hören kann, bevor man sie sieht. Wie bleiben wir die Premium-Wahl in einem übersättigten Markt?',
    highlight: 'Immersion First'
  },
  {
    id: 'fee',
    title: 'Das Honorar',
    subtitle: 'Wertschätzung für Exzellenz',
    content: "Dies ist ein bezahlter Pitch. Wir wissen, was Ihre Zeit wert ist. Basierend auf den Semblatschen Vorgaben.",
    highlight: '15.000 €'
  },
  {
    id: 'date',
    title: 'Der Termin',
    subtitle: 'Der Tag der Entscheidung',
    content: 'Bereiten Sie sich vor. Wir erwarten Sie zur Präsentation Ihrer Vision.',
    highlight: '18. März 2026'
  }
];

const generateICS = () => {
  const event = {
    title: 'Audible Pitch: The Fellowship',
    description: 'Pitch Präsentation für den Audible Messestand 2026. Ort: Audible Hauptquartier.',
    start: '20260318T100000Z',
    end: '20260318T120000Z',
    location: 'Berlin, Germany',
  };
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.description}
DTSTART:${event.start}
DTEND:${event.end}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'audible-pitch.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const SectionCard: React.FC<{ data: SectionData; index: number }> = ({ data, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="fire-card animate-fire-pulse p-8 rounded-xl mb-16 relative overflow-hidden group"
    >
      <div className="relative z-10 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
          <span className="font-fantasy tracking-[0.2em] text-sm uppercase text-audible-orange opacity-80">{data.title}</span>
          <div className="h-[1px] w-12 bg-audible-orange/50"></div>
        </div>
        <h3 className="text-3xl md:text-4xl font-bold mb-6 font-fantasy fire-text">
          {data.subtitle}
        </h3>
        <p className="text-gray-300 leading-relaxed font-sans text-lg mb-8 max-w-2xl">
          {data.content}
        </p>
        {data.highlight && (
          <div className="inline-block px-6 py-2 border-t border-b border-audible-orange/50 text-audible-orange font-bold font-mono tracking-wider shadow-[0_0_15px_rgba(247,153,28,0.2)]">
            {data.highlight}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Modal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-md p-8 text-center relative border border-audible-orange shadow-[0_0_30px_rgba(247,153,28,0.3)] rounded-lg bg-black"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white"
        >
          ✕
        </button>

        <h2 className="font-fantasy text-3xl text-audible-orange mb-2 fire-text">Die Gefährten</h2>
        <p className="text-gray-300 mb-8">Der erste Schritt ist getan. Sichern Sie den Termin und bestätigen Sie Ihre Teilnahme.</p>

        <div className="space-y-4">
          <button 
            onClick={generateICS}
            className="w-full py-4 bg-transparent border border-gray-600 hover:border-audible-orange hover:text-audible-orange rounded-sm flex items-center justify-center gap-3 transition-all"
          >
            <Calendar size={20} />
            <span>Termin speichern (.ics)</span>
          </button>

          <a 
            href="mailto:ulrich.semblat@example.com?subject=Re: Pitch Teilnahme Audible&body=Hallo Audible Team,%0D%0A%0D%0AWir nehmen die Herausforderung an.%0D%0A%0D%0ABeste Grüße,%0D%0AUlrich"
            className="w-full py-4 bg-audible-orange hover:bg-amber-600 text-black font-bold rounded-sm flex items-center justify-center gap-3 transition-all shadow-[0_0_15px_rgba(247,153,28,0.5)]"
          >
            <Mail size={20} />
            <span>Teilnahme bestätigen</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const sfxAudioRef = useRef<HTMLAudioElement | null>(null);
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  const handleEnter = () => {
    // Play audio on user interaction
    if (sfxAudioRef.current) {
      sfxAudioRef.current.volume = 0.5;
      sfxAudioRef.current.play().catch(e => console.log("Audio playback failed", e));
    }
    // Transition to main content
    setHasEntered(true);
  };

  if (!hasEntered) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-audible-dark relative overflow-hidden">
        <audio ref={sfxAudioRef} src={SFX_GATE_OPEN} preload="auto" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a0b00] via-black to-black opacity-80" />
        <div className="z-10 flex flex-col items-center gap-12 px-4 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8],
              boxShadow: ["0 0 20px rgba(247,153,28,0.2)", "0 0 60px rgba(247,153,28,0.6)", "0 0 20px rgba(247,153,28,0.2)"]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 rounded-full border border-audible-orange/30 flex items-center justify-center relative"
          >
             <div className="w-56 h-56 rounded-full border border-audible-orange/10 absolute animate-spin [animation-duration:20s]" />
             <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(247,153,28,0.4)]" />
             <svg viewBox="0 0 24 24" fill="#F7991C" className="w-16 h-16 opacity-90 drop-shadow-[0_0_15px_rgba(247,153,28,1)]">
               <path d="M11.999 3.998c-4.417 0-7.998 3.582-7.998 8s3.581 8 7.998 8c4.418 0 7.998-3.582 7.998-8s-3.58-8-7.998-8zm0 14.4c-3.535 0-6.4-2.865-6.4-6.4s2.865-6.4 6.4-6.4 6.4 2.865 6.4 6.4-2.865 6.4-6.4 6.4z"/>
               <path d="M10.499 8.498l4.5 3.5-4.5 3.5v-7z"/>
             </svg>
          </motion.div>

          <div className="h-24 relative flex items-center justify-center w-full">
            <motion.h1
               initial={{ opacity: 1, filter: "blur(0px)" }}
               animate={{ opacity: 0, filter: "blur(10px)" }}
               transition={{ duration: 2, delay: 1 }}
               className="font-fantasy text-4xl md:text-6xl text-audible-orange absolute italic fire-text"
            >
              Ash nazg durbatulûk
            </motion.h1>
            <motion.h1
               initial={{ opacity: 0, filter: "blur(10px)" }}
               animate={{ opacity: 1, filter: "blur(0px)" }}
               transition={{ duration: 2, delay: 2.5 }}
               className="font-fantasy text-3xl md:text-5xl text-white absolute leading-tight"
            >
              Ein Pitch, sie zu finden.
            </motion.h1>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEnter}
            className="group relative px-10 py-4 bg-transparent overflow-hidden rounded-sm border border-audible-orange/50 text-audible-orange font-sans tracking-widest uppercase text-sm"
          >
            <span className="relative z-10 flex items-center gap-2 font-bold shadow-[0_0_10px_rgba(0,0,0,0.5)]">
              Eintreten <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-audible-orange/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            <div className="absolute inset-0 shadow-[0_0_15px_rgba(247,153,28,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-audible-dark font-sans selection:bg-audible-orange selection:text-black">
      <motion.header 
        style={{ opacity: headerOpacity }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-black/80 backdrop-blur border-b border-audible-orange/20 flex justify-between items-center"
      >
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-audible-orange rounded-full flex items-center justify-center shadow-[0_0_10px_#F7991C]">
             <span className="font-fantasy text-black font-bold text-lg">a</span>
           </div>
           <span className="font-bold tracking-tight text-white hidden sm:block">audible</span>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="text-sm text-audible-orange hover:text-white transition-colors"
        >
          Teilnehmen
        </button>
      </motion.header>

      <section className="min-h-screen relative flex flex-col items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-black via-[#1a0b00] to-black">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 2, delay: 1 }}
          className="text-center mt-12 mb-20 z-10"
        >
          <h1 className="font-fantasy text-4xl md:text-6xl text-white mb-2 leading-tight drop-shadow-lg">
            Frankfurt <span className="text-audible-orange fire-text">ruft.</span>
          </h1>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }} 
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 text-audible-orange"
        >
          <ArrowDown size={32} />
        </motion.div>
      </section>

      <section className="relative px-4 py-20 md:py-32 max-w-4xl mx-auto">
        <div className="relative z-10">
          {SECTIONS.map((section, index) => (
            <SectionCard key={section.id} data={section} index={index} />
          ))}
        </div>
      </section>

      <section className="h-[60vh] flex flex-col items-center justify-center px-4 pb-20 text-center relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-audible-orange/10 blur-[100px] rounded-full pointer-events-none" />
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative z-10"
        >
          <h2 className="font-fantasy text-4xl md:text-5xl text-white mb-12 fire-text">
            Sind Sie bereit für das <br/>Abenteuer?
          </h2>
          <button 
            onClick={() => setShowModal(true)}
            className="group relative bg-transparent text-audible-orange font-bold text-lg px-12 py-5 border border-audible-orange/50 overflow-hidden transition-all hover:border-audible-orange"
          >
             <div className="absolute inset-0 bg-audible-orange/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
             <span className="relative z-10 tracking-widest uppercase">Herausforderung annehmen</span>
             <div className="absolute inset-0 shadow-[0_0_20px_rgba(247,153,28,0.4)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </motion.div>
      </section>

      <footer className="py-12 text-center text-gray-600 text-xs border-t border-gray-900 bg-black relative z-10">
        <p className="font-mono tracking-widest text-audible-orange/40 mb-2">2025 MARKETING EVENTS</p>
        <p className="font-bold text-gray-500">FSV24 Karim Hager</p>
      </footer>

      <AnimatePresence>
        {showModal && <Modal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default App;
