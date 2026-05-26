/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Play, 
  Info, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  ShoppingBag, 
  Star,
  Leaf,
  DollarSign,
  Palette,
  Smartphone,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import PromptsTab from './components/PromptsTab';

// --- Types ---
interface Lesson {
  id: string;
  title: string;
  duration: string;
  module: number;
  progress?: number;
  thumbnailColor: string;
  youtubeId?: string;
  startTime?: number;
}

interface Module {
  title: string;
  lessons: Lesson[];
}

// --- Data ---
const ALL_LESSONS: Lesson[] = [
  { id: '1-1', title: 'Bolsa de Luxo Passo a Passo (Aula Inaugural)', duration: '25 min', module: 1, thumbnailColor: 'https://img.youtube.com/vi/6U-nEx1JJfU/hqdefault.jpg', youtubeId: '6U-nEx1JJfU' },
  { id: '1-2', title: 'Materiais e Preparação da Caixa', duration: '18 min', module: 1, thumbnailColor: 'https://img.youtube.com/vi/VOLAq-eS8Lc/hqdefault.jpg', youtubeId: 'VOLAq-eS8Lc', startTime: 64 },
  { id: '1-3', title: 'Técnicas de Corte e Estrutura', duration: '22 min', module: 1, thumbnailColor: 'https://img.youtube.com/vi/5O4okd3t6PY/hqdefault.jpg', youtubeId: '5O4okd3t6PY' },
  { id: '1-4', title: 'Base e Laterais Perfeitas', duration: '30 min', module: 1, thumbnailColor: 'https://img.youtube.com/vi/ScAy3WV28HM/hqdefault.jpg', youtubeId: 'ScAy3WV28HM', startTime: 26 },
  { id: '2-1', title: 'Bolsa Carteira Elegante', duration: '35 min', module: 2, thumbnailColor: 'https://img.youtube.com/vi/oskv3QLTGSA/hqdefault.jpg', youtubeId: 'oskv3QLTGSA', startTime: 4 },
  { id: '2-2', title: 'Necessaire Versátil do Zero', duration: '28 min', module: 2, thumbnailColor: 'https://img.youtube.com/vi/3iyHp59guFI/hqdefault.jpg', youtubeId: '3iyHp59guFI' },
  { id: '2-3', title: 'Montagem Completa e Dobras de Precisão', duration: '26 min', module: 2, thumbnailColor: 'https://img.youtube.com/vi/G_2wg6g0sK0/hqdefault.jpg', youtubeId: 'G_2wg6g0sK0', startTime: 188 },
  { id: '2-4', title: 'Técnica de Revestimento Térmico', duration: '45 min', module: 2, thumbnailColor: 'https://img.youtube.com/vi/opm07z7Q-u0/hqdefault.jpg', youtubeId: 'opm07z7Q-u0' },
  { id: '3-1', title: 'Aplicação de Fechos e Alças', duration: '32 min', module: 3, thumbnailColor: 'https://img.youtube.com/vi/7HXHceN5IVw/hqdefault.jpg', youtubeId: '7HXHceN5IVw' },
  { id: '3-2', title: 'Finalização e Verniz de Proteção', duration: '27 min', module: 3, thumbnailColor: 'https://img.youtube.com/vi/9paMXbXKNRU/hqdefault.jpg', youtubeId: '9paMXbXKNRU' },
  { id: '3-3', title: 'Acabamento Interno e Forração Luxo', duration: '22 min', module: 3, thumbnailColor: 'https://img.youtube.com/vi/U1QefdE6boM/hqdefault.jpg', youtubeId: 'U1QefdE6boM' },
];

const CONTINUE_WATCHING: Lesson[] = [
  { id: '1-1', title: 'Bolsa de Luxo Passo a Passo (Aula Inaugural)', duration: '25 min', module: 1, progress: 85, thumbnailColor: 'https://img.youtube.com/vi/6U-nEx1JJfU/hqdefault.jpg', youtubeId: '6U-nEx1JJfU' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between ${isScrolled ? 'bg-primary/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="flex items-center gap-2 text-accent-gold">
        <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
        <h1 className="text-sm font-display font-medium uppercase tracking-[0.3em] text-beige/90">
          Arte em Caixas
        </h1>
      </div>
      <button className="text-[10px] font-bold uppercase tracking-widest text-beige/40 hover:text-accent-gold transition-colors">
        Acessar Curso
      </button>
    </nav>
  );
};

const Hero = ({ onPlay }: { onPlay: () => void }) => {
  return (
    <section className="relative h-[65vh] md:h-[75vh] w-full flex items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-primary/60 to-primary z-10" />
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center grayscale-[0.2] opacity-25" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-20 max-w-2xl"
      >
        <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.5em] mb-6 block opacity-40">Workshop de Luxo Sustentável</span>
        <h2 className="text-5xl md:text-8xl font-display font-light mb-10 leading-[1.1] tracking-tight text-beige/95">
          Sua Arte <br/>
          <span className="italic font-normal serif">Começa Aqui.</span>
        </h2>
        
        <button 
          onClick={onPlay}
          className="group relative inline-flex items-center gap-6 bg-white text-primary px-14 py-6 rounded-full text-sm font-bold uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/20"
        >
          <Play className="w-5 h-5 fill-current" />
          Começar Agora
        </button>
      </motion.div>
    </section>
  );
};

const LessonCard = ({ lesson, onClick }: { lesson: Lesson, onClick: () => void }) => {
  return (
    <motion.div 
      onClick={onClick}
      className="relative flex-shrink-0 cursor-pointer group rounded-3xl overflow-hidden aspect-[16/10] bg-white/[0.02] border border-white/5 transition-all hover:border-accent-gold/20"
    >
      <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105 opacity-60 group-hover:opacity-100 relative">
         <img 
           src={lesson.thumbnailColor} 
           alt={lesson.title} 
           className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:border-accent-gold/50 transition-colors">
               <Play className="w-4 h-4 text-white group-hover:text-accent-gold transition-colors ml-0.5" />
            </div>
         </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-primary via-primary/40 to-transparent">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] text-accent-gold font-medium uppercase tracking-[0.2em] bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-full">{lesson.duration}</span>
        </div>
        <h4 className="text-base font-display font-medium text-beige/90 group-hover:text-white transition-colors line-clamp-1">{lesson.title}</h4>
      </div>
    </motion.div>
  );
};

const VideoModal = ({ lesson, onClose, lessons, onSelectLesson }: { lesson: Lesson | null, onClose: () => void, lessons: Lesson[], onSelectLesson: (l: Lesson) => void }) => {
  if (!lesson) return null;

  const currentIdx = lessons.findIndex(l => l.id === lesson.id);
  const nextLesson = currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex flex-col md:flex-row bg-black overflow-hidden"
      >
        {/* Backdrop for Desktop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-xl hidden md:block" onClick={onClose} />
        
        {/* Main Content Area (Video) */}
        <div className="relative z-10 w-full md:flex-1 flex flex-col bg-black">
          {/* Top Bar */}
          <div className="p-3 md:p-4 flex items-center justify-between border-b border-white/5 bg-black/50">
            <div className="flex items-center gap-2">
              <button 
                onClick={onClose} 
                className="p-1.5 hover:bg-white/10 rounded-full text-white transition-colors"
                aria-label="Voltar"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h2 className="text-xs md:text-lg font-display font-bold truncate max-w-[180px] md:max-w-md text-beige">
                  {lesson.title}
                </h2>
                <div className="flex items-center gap-2">
                   <div className="w-1 h-1 rounded-full bg-accent-gold" />
                   <p className="text-[8px] md:text-[10px] text-accent-gold uppercase tracking-widest font-black">Aula Ativa</p>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 text-white/30 hover:text-white transition-colors"><X className="w-4 h-4"/></button>
          </div>

          {/* Player Container */}
          <div className="relative w-full aspect-video bg-black group/player">
            {lesson.youtubeId ? (
              <div className="w-full h-full relative">
                {/* Sticker de Incentivo como Máscara do Logo (Canto Inferior Direito) */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-2 right-2 z-40 pointer-events-none"
                >
                  <div className="bg-black text-accent-gold text-[8px] md:text-[10px] font-black px-4 py-2 border border-white/10 shadow-2xl flex items-center gap-2 whitespace-nowrap">
                    VOCÊ CONSEGUE! 💛
                  </div>
                </motion.div>

                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${lesson.youtubeId}?autoplay=1&modestbranding=1&rel=0&iv_load_policy=3&showinfo=0&color=white&disablekb=1&controls=1&start=${lesson.startTime || 20}`}
                  title={lesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
               <div className="w-full h-full bg-stone-900 flex flex-col items-center justify-center text-beige/20">
                  <Play className="w-10 h-10 mb-2 opacity-10" />
                  <p className="text-xs italic">Aguardando vídeo...</p>
               </div>
            )}
          </div>

          {/* Info Area (Next Lesson) - Desktop Only */}
          <div className="hidden md:flex p-6 border-t border-white/5 items-center justify-between">
             <div className="flex-1 pr-8 text-left">
                <h3 className="text-xs font-black uppercase text-accent-pink tracking-widest mb-1">Dica do Especialista</h3>
                <p className="text-sm text-beige/60 italic leading-relaxed">"O luxo está na calma e na precisão de cada dobra."</p>
             </div>
             {nextLesson && (
                <button 
                  onClick={() => onSelectLesson(nextLesson)}
                  className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-2xl border border-white/10 transition-all text-left"
                >
                  <div className="w-16 h-10 rounded-lg overflow-hidden bg-stone-800 flex-shrink-0">
                    <img src={nextLesson.thumbnailColor} className="w-full h-full object-cover opacity-50" />
                  </div>
                  <div>
                    <span className="text-[8px] uppercase font-black text-accent-gold block tracking-widest">Próxima Aula</span>
                    <span className="text-[10px] font-bold text-beige line-clamp-1 w-[120px]">{nextLesson.title}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-beige/30" />
                </button>
             )}
          </div>
        </div>

        {/* Sidebar (List of Lessons) */}
        <div className="relative z-20 w-full md:w-[350px] lg:w-[400px] flex-1 md:flex-none flex flex-col bg-black md:bg-stone-950/40 md:backdrop-blur-sm border-t md:border-t-0 md:border-l border-white/5 overflow-hidden">
           <div className="p-4 md:p-6 flex items-center justify-between border-b border-white/5 bg-black/50 backdrop-blur-md">
              <h3 className="text-sm md:text-xl font-display font-black text-beige italic tracking-wider">Aulas do Módulo</h3>
              <ShoppingBag className="w-4 h-4 text-accent-pink/30" />
           </div>
           
           <div className="flex-1 overflow-y-auto p-4 space-y-4 md:space-y-3 thin-scrollbar">
              {lessons.map((l, i) => (
                <motion.div 
                  key={l.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectLesson(l)}
                  className={`flex gap-4 p-2 md:p-3 rounded-2xl cursor-pointer transition-all border group relative ${lesson.id === l.id ? 'bg-accent-wine/30 border-accent-pink/40' : 'hover:bg-white/5 border-transparent'}`}
                >
                  <div className="w-32 h-18 md:w-32 md:h-20 rounded-xl relative overflow-hidden flex-shrink-0 shadow-lg border border-white/5">
                    <img src={l.thumbnailColor} alt="" className={`w-full h-full object-cover transition-all duration-500 ${lesson.id === l.id ? 'opacity-100' : 'opacity-40 group-hover:opacity-70'}`} />
                    {lesson.id === l.id ? (
                      <div className="absolute inset-0 bg-accent-pink/20 flex items-center justify-center">
                         <Play className="w-4 h-4 text-white fill-current" />
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-4 h-4 text-white fill-current" />
                      </div>
                    )}
                    <span className="absolute bottom-1 right-1 text-[8px] bg-black/80 px-1 rounded text-white font-mono">{l.duration}</span>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-center min-w-0">
                    <p className={`text-xs md:text-sm font-bold leading-tight line-clamp-2 text-left ${lesson.id === l.id ? 'text-accent-pink' : 'text-beige/80 group-hover:text-beige transition-colors'}`}>
                      {l.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[10px] font-black text-accent-gold/40">{String(i + 1).padStart(2, '0')}</span>
                      <div className={`h-[1px] flex-1 bg-accent-gold/10 ${lesson.id === l.id ? 'bg-accent-pink/30' : ''}`} />
                    </div>
                  </div>
                </motion.div>
              ))}
           </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [activeSection, setActiveSection] = useState<'lessons' | 'materials'>('lessons');

  useEffect(() => {
    const handleScroll = () => {
      const materialsElement = document.getElementById('materials-section');
      const lessonsElement = document.getElementById('lessons-grid');
      
      if (materialsElement && lessonsElement) {
        const scrollPosition = window.scrollY + 300;
        const materialsTop = materialsElement.offsetTop;
        
        if (scrollPosition >= materialsTop) {
          setActiveSection('materials');
        } else {
          setActiveSection('lessons');
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: 'materials' | 'lessons') => {
    setActiveSection(id);
    const elementId = id === 'materials' ? 'materials-section' : 'lessons-grid';
    const element = document.getElementById(elementId);
    if (element) {
      const yOffset = -100; // offset for nicer padding
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-primary pb-20 selection:bg-accent-pink selection:text-white">
      <Navbar />
      
      <Hero onPlay={() => {
        handleScrollTo('lessons');
      }} />

      <main className="relative z-30 -mt-12 md:-mt-20 px-6 md:px-16 max-w-7xl mx-auto">
        {/* Navigation Tabs Selector */}
        <div className="flex justify-center mb-16 relative z-45 sticky top-24">
          <div className="inline-flex rounded-full bg-[#2a1d17]/95 backdrop-blur-md p-1 border border-white/10 shadow-2xl">
            <button
              onClick={() => handleScrollTo('lessons')}
              className={`rounded-full px-6 py-3 text-xs md:text-sm font-bold uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer ${
                activeSection === 'lessons'
                  ? 'bg-white text-primary shadow-lg'
                  : 'text-beige/60 hover:text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Aulas Virtuais
            </button>
            <button
              onClick={() => handleScrollTo('materials')}
              className={`rounded-full px-6 py-3 text-xs md:text-sm font-bold uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer ${
                activeSection === 'materials'
                  ? 'bg-accent-gold text-primary shadow-lg'
                  : 'text-beige/60 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Links de Materiais
            </button>
          </div>
        </div>

        {/* Section 1: Aulas Virtuais */}
        <section id="lessons-grid" className="mb-24 scroll-mt-36">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <span className="text-accent-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4 block opacity-40">Programa Exclusivo</span>
            <h2 className="text-4xl md:text-6xl font-display font-light text-beige/90 tracking-tight">Aulas <span className="italic">Virtuais</span></h2>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16">
            {ALL_LESSONS.map((lesson, idx) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 1 }}
              >
                <LessonCard 
                  lesson={lesson} 
                  onClick={() => setSelectedLesson(lesson)} 
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 2: Links de Materiais */}
        <section id="materials-section" className="mb-32 scroll-mt-36">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <PromptsTab />
          </motion.div>
        </section>

        {/* Minimal Quote Section */}
        <section className="mb-32">
          <div className="max-w-3xl mx-auto text-center px-6">
             <div className="w-12 h-[1px] bg-accent-gold/20 mx-auto mb-12" />
             <p className="text-lg md:text-2xl text-beige/40 font-display italic font-light leading-relaxed">
               "A beleza está no processo de transformar o simples em extraordinário, honrando cada detalhe do feito à mão."
             </p>
             <div className="w-12 h-[1px] bg-accent-gold/20 mx-auto mt-12" />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-24 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-display text-[10px] tracking-[0.8em] text-beige/20 uppercase mb-16">Arte em Caixas</h3>
          <div className="flex flex-wrap justify-center gap-x-16 gap-y-8 text-[10px] font-bold text-beige/30 uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-accent-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Suporte</a>
            <a href="#" className="hover:text-accent-gold transition-colors">Privacidade</a>
          </div>
          <p className="mt-20 text-[9px] text-beige/10 uppercase tracking-[0.4em]">© 2026 Atelier de Luxo Sustentável</p>
        </div>
      </footer>

      <VideoModal 
        lesson={selectedLesson} 
        onClose={() => setSelectedLesson(null)} 
        lessons={ALL_LESSONS}
        onSelectLesson={setSelectedLesson}
      />
    </div>
  );
}
